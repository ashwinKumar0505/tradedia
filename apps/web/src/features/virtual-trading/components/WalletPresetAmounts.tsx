import React from 'react';

interface WalletPresetAmountsProps {
  standardPresets: Array<{ label: string; value: number; sub: string }>;
  maxAllowedToAdd: number;
  selectedAddPreset: number;
  setSelectedAddPreset: (amount: number) => void;
  isCustom: boolean;
  setIsCustom: (isCustom: boolean) => void;
  tierLabel: string;
}

export const WalletPresetAmounts: React.FC<WalletPresetAmountsProps> = ({
  standardPresets,
  maxAllowedToAdd,
  selectedAddPreset,
  setSelectedAddPreset,
  isCustom,
  setIsCustom,
  tierLabel,
}) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
      {standardPresets.map((preset) => {
        const exceedsLimit = preset.value > maxAllowedToAdd;
        const isSelected = !isCustom && selectedAddPreset === preset.value;
        return (
          <button
            key={preset.value}
            type="button"
            disabled={exceedsLimit}
            onClick={() => {
              setSelectedAddPreset(preset.value);
              setIsCustom(false);
            }}
            className={`p-3.5 rounded-xl border text-left transition-all ${
              exceedsLimit
                ? 'opacity-40 cursor-not-allowed bg-[#F7FAF8] dark:bg-[#111B16]/50 border-emerald-950/10 dark:border-[#1E2E27]'
                : isSelected
                  ? 'border-[#00B386] dark:border-[#00D09C] bg-[#00B386]/8 dark:bg-[#00D09C]/10 cursor-pointer'
                  : 'border-emerald-950/10 dark:border-[#1E2E27] hover:border-emerald-950/25 dark:hover:border-[#2C463B] bg-white dark:bg-[#111B16] cursor-pointer'
            }`}
          >
            <div className="font-mono tabular-nums font-semibold text-sm text-[#15241D] dark:text-white">
              {preset.label}
            </div>
            <div className="text-[11px] text-[#52695E] dark:text-[#8FA59A] mt-0.5">
              {exceedsLimit ? `Over ${tierLabel} limit` : preset.sub}
            </div>
          </button>
        );
      })}

      {maxAllowedToAdd > 0 && (
        <button
          type="button"
          onClick={() => {
            setSelectedAddPreset(maxAllowedToAdd);
            setIsCustom(false);
          }}
          className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
            !isCustom && selectedAddPreset === maxAllowedToAdd
              ? 'border-[#00B386] dark:border-[#00D09C] bg-[#00B386]/10 dark:bg-[#00D09C]/12'
              : 'border-[#00B386]/35 dark:border-[#00D09C]/35 bg-white dark:bg-[#111B16] hover:border-[#00B386] dark:hover:border-[#00D09C]'
          }`}
        >
          <div className="font-mono tabular-nums font-semibold text-sm text-[#008F6B] dark:text-[#00D09C]">
            +₹{maxAllowedToAdd.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-[#52695E] dark:text-[#8FA59A] mt-0.5">
            Max allowed
          </div>
        </button>
      )}
    </div>
  );
};
