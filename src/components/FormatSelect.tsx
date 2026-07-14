import type { OutputFormat } from "../types";
import { FORMAT_LABELS } from "../types";

interface FormatSelectProps {
  value: OutputFormat;
  onChange: (format: OutputFormat) => void;
}

const FORMATS: OutputFormat[] = ["image/jpeg", "image/webp", "image/png"];

export function FormatSelect({ value, onChange }: FormatSelectProps) {
  return (
    <div>
      <span className="mb-2.5 block text-sm font-medium text-bone-muted">Output format</span>
      <div className="grid grid-cols-3 gap-1.5">
        {FORMATS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => onChange(f)}
            aria-pressed={value === f}
            className={`rounded-sm border py-2 font-mono text-xs tracking-wide transition-colors ${
              value === f
                ? "border-safelight/70 bg-safelight-dim/20 text-safelight-soft"
                : "border-hairline text-bone-faint hover:border-bone-faint hover:text-bone-muted"
            }`}
          >
            {FORMAT_LABELS[f]}
          </button>
        ))}
      </div>
      {value === "image/png" && (
        <p className="mt-2 font-mono text-[10px] text-bone-faint">
          PNG is lossless — the quality slider won't change its size, only resizing will.
        </p>
      )}
    </div>
  );
}
