import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import { attemptChunkRecoveryReload, isChunkLoadError } from '../../lib/chunkErrorRecovery';
import { ErrorFallbackPage } from './ErrorFallbackPage';

export interface ErrorBoundaryProps {
  children: ReactNode;
  resetKey?: string;
  variant?: 'page' | 'section';
  showBrandHeader?: boolean;
  onError?: (error: Error, info: ErrorInfo) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  isChunkError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    isChunkError: false,
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      isChunkError: isChunkLoadError(error),
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    this.props.onError?.(error, info);
    if (isChunkLoadError(error)) {
      attemptChunkRecoveryReload();
    }
    if (typeof console !== 'undefined' && typeof console.error === 'function') {
      console.error('Tradedia UI ErrorBoundary caught error:', error, info.componentStack);
    }
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, isChunkError: false });
    }
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, isChunkError: false });
  };

  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <ErrorFallbackPage
        isChunkError={this.state.isChunkError}
        variant={this.props.variant}
        showBrandHeader={this.props.showBrandHeader}
        onRetry={this.handleReset}
      />
    );
  }
}
