interface QualitySliderProps {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
}

export function QualitySlider({ value, onChange, disabled }: QualitySliderProps) {
  return (
    <div>
      <div className="mb-2.5 flex items-baseline justify-between">
        <label htmlFor="quality" className="text-sm font-medium text-bone-muted">
          Quality
        </label>
        <span className="font-mono text-sm text-safelight-soft">{Math.round(value * 100)}%</span>
      </div>
      <input
        id="quality"
        type="range"
        min={1}
        max={100}
        value={Math.round(value * 100)}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value) / 100)}
        className="meter-slider disabled:cursor-not-allowed disabled:opacity-40"
        style={{ ["--fill" as string]: `${value * 100}%` }}
      />
      <div className="mt-1.5 flex justify-between font-mono text-[10px] uppercase tracking-wider text-bone-faint">
        <span>smaller file</span>
        <span>higher fidelity</span>
      </div>
    </div>
  );
}
