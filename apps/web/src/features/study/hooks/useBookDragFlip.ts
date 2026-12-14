import { useCallback, useEffect, useRef, useState } from 'react';
import { playPageFlipSound } from '../utils/pageFlipSound';
import { getAdjacentAnchor, getBookSpreadSlots } from './useStudyReaderState';

export interface ActiveDragFlip {
  readonly id: number;
  readonly fromAnchor: number;
  readonly toAnchor: number;
  readonly direction: 'next' | 'prev';
}

interface UseBookDragFlipOptions {
  currentAnchor: number;
  totalPages: number;
  isDesktopSpread: boolean;
  isFlipping: boolean;
  soundEnabled: boolean;
  onCommitDrag: (toAnchor: number) => void;
  onClickTurn: (direction: 'next' | 'prev') => void;
}

export function useBookDragFlip({
  currentAnchor,
  totalPages,
  isDesktopSpread,
  isFlipping,
  soundEnabled,
  onCommitDrag,
  onClickTurn,
}: UseBookDragFlipOptions) {
  const [dragFlip, setDragFlip] = useState<ActiveDragFlip | null>(null);
  const bookBoxRef = useRef<HTMLDivElement | null>(null);
  const glideRef = useRef<HTMLDivElement | null>(null);
  const leafRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);

  const settleTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const dragSeqRef = useRef<number>(0);

  const clearTimers = useCallback(() => {
    if (settleTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
    if (rafRef.current !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const applyGpuFrame = useCallback(
    (
      direction: 'next' | 'prev',
      progress: number,
      fromShift: number,
      toShift: number,
      transitionMs: number
    ) => {
      const clamped = Math.max(0, Math.min(1, progress));
      const leafTransition =
        transitionMs > 0 ? `transform ${transitionMs}ms cubic-bezier(0.22, 0.85, 0.32, 1)` : 'none';
      const opacityTransition = transitionMs > 0 ? `opacity ${transitionMs}ms ease-out` : 'none';

      if (leafRef.current) {
        const angle = isDesktopSpread
          ? direction === 'next'
            ? -180 * clamped
            : 180 * clamped
          : direction === 'next'
            ? -126 * clamped
            : -120 * (1 - clamped);
        leafRef.current.style.transition = leafTransition;
        leafRef.current.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
      }

      if (shadowRef.current) {
        const opacity = transitionMs > 0 && (clamped === 0 || clamped === 1)
          ? 0
          : Math.sin(clamped * Math.PI) * 0.44;
        shadowRef.current.style.transition = opacityTransition;
        shadowRef.current.style.opacity = opacity.toFixed(3);
      }

      if (glideRef.current && isDesktopSpread && fromShift !== toShift) {
        const shift = fromShift + (toShift - fromShift) * clamped;
        glideRef.current.style.transition = leafTransition;
        glideRef.current.style.transform = `translateX(${shift.toFixed(2)}%)`;
      }
    },
    [isDesktopSpread]
  );

  const startEdgeDrag = useCallback(
    (direction: 'next' | 'prev', event: React.PointerEvent<HTMLElement>) => {
      if (event.button !== 0 || isFlipping || dragFlip) return;
      const toAnchor = getAdjacentAnchor(currentAnchor, direction, isDesktopSpread, totalPages);
      if (toAnchor === currentAnchor) return;

      event.preventDefault();
      const startX = event.clientX;
      const boxWidth = bookBoxRef.current?.getBoundingClientRect().width || 900;
      const dragSpan = Math.max(220, isDesktopSpread ? boxWidth * 0.68 : boxWidth * 0.8);
      const fromShift = getBookSpreadSlots(currentAnchor, isDesktopSpread, totalPages).shiftPercent;
      const toShift = getBookSpreadSlots(toAnchor, isDesktopSpread, totalPages).shiftPercent;

      let activated = false;
      let latestProgress = 0;
      let lastX = startX;
      let lastTime = performance.now();
      let velocity = 0;

      const onPointerMove = (moveEvent: PointerEvent) => {
        const rawDelta =
          direction === 'next' ? startX - moveEvent.clientX : moveEvent.clientX - startX;
        const now = performance.now();
        const dt = Math.max(1, now - lastTime);
        const step = direction === 'next' ? lastX - moveEvent.clientX : moveEvent.clientX - lastX;
        velocity = step / dt;
        lastX = moveEvent.clientX;
        lastTime = now;

        if (!activated) {
          if (Math.abs(moveEvent.clientX - startX) < 7) return;
          if (rawDelta <= 0) return;
          activated = true;
          dragSeqRef.current += 1;
          setDragFlip({
            id: dragSeqRef.current,
            fromAnchor: currentAnchor,
            toAnchor,
            direction,
          });
        }

        latestProgress = Math.max(0.01, Math.min(0.995, rawDelta / dragSpan));
        if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
        rafRef.current = window.requestAnimationFrame(() => {
          rafRef.current = null;
          applyGpuFrame(direction, latestProgress, fromShift, toShift, 0);
        });
      };

      const finishPointer = (cancelled: boolean) => {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerCancel);
        if (rafRef.current !== null) {
          window.cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }

        if (!activated) {
          if (!cancelled) onClickTurn(direction);
          return;
        }

        const shouldCommit = !cancelled && (latestProgress >= 0.32 || velocity > 0.42);
        const remaining = shouldCommit ? 1 - latestProgress : latestProgress;
        const settleMs = Math.max(170, Math.min(440, Math.round(remaining * 480)));

        if (shouldCommit && soundEnabled) {
          playPageFlipSound(direction);
        }

        applyGpuFrame(direction, shouldCommit ? 1 : 0, fromShift, toShift, settleMs);

        settleTimerRef.current = window.setTimeout(() => {
          settleTimerRef.current = null;
          if (glideRef.current) {
            glideRef.current.style.transition = '';
            glideRef.current.style.transform = '';
          }
          setDragFlip(null);
          if (shouldCommit) {
            onCommitDrag(toAnchor);
          }
        }, settleMs + 20);
      };

      const onPointerUp = () => finishPointer(false);
      const onPointerCancel = () => finishPointer(true);

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerCancel);
    },
    [
      applyGpuFrame,
      currentAnchor,
      dragFlip,
      isDesktopSpread,
      isFlipping,
      onClickTurn,
      onCommitDrag,
      soundEnabled,
      totalPages,
    ]
  );

  return {
    dragFlip,
    bookBoxRef,
    glideRef,
    leafRef,
    shadowRef,
    startEdgeDrag,
  };
}
