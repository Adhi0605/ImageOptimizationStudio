import type { ResizeSettings } from "../types";

interface ResizeControlsProps {
  settings: ResizeSettings;
  originalWidth: number;
  originalHeight: number;
  onChange: (settings: ResizeSettings) => void;
}

export function ResizeControls({
  settings,
  originalWidth,
  originalHeight,
  onChange,
}: ResizeControlsProps) {
  const ratio = originalWidth / originalHeight;

  const setWidth = (w: number) => {
    const width = Math.max(1, Math.round(w));
    const height = settings.lockAspect ? Math.max(1, Math.round(width / ratio)) : settings.height;
    onChange({ ...settings, width, height });
  };

  const setHeight = (h: number) => {
    const height = Math.max(1, Math.round(h));
    const width = settings.lockAspect ? Math.max(1, Math.round(height * ratio)) : settings.width;
    onChange({ ...settings, width, height });
  };

  const presets = [0.25, 0.5, 0.75, 1];

  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between">
        <span className="text-sm font-medium text-bone-muted">Resize</span>
        <button
          type="button"
          onClick={() => onChange({ ...settings, enabled: !settings.enabled })}
          className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
            settings.enabled
              ? "bg-meter-dim text-meter-soft"
              : "bg-surface-raised text-bone-faint"
          }`}
        >
          {settings.enabled ? "Custom" : "Original"}
        </button>
      </div>

      <div className={settings.enabled ? "" : "pointer-events-none opacity-40"}>
        <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
          <label className="block">
            <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-bone-faint">
              Width
            </span>
            <input
              type="number"
              min={1}
              value={settings.width}
              onChange={(e) => setWidth(Number(e.target.value) || 1)}
              className="w-full rounded-sm border border-hairline bg-surface-raised px-2.5 py-1.5 font-mono text-sm text-bone outline-none focus:border-safelight"
            />
          </label>

          <button
            type="button"
            aria-pressed={settings.lockAspect}
            aria-label={settings.lockAspect ? "Unlock aspect ratio" : "Lock aspect ratio"}
            onClick={() => onChange({ ...settings, lockAspect: !settings.lockAspect })}
            className={`mb-1.5 flex h-8 w-8 items-center justify-center rounded-sm border transition-colors ${
              settings.lockAspect
                ? "border-safelight/60 text-safelight"
                : "border-hairline text-bone-faint hover:text-bone-muted"
            }`}
            title={settings.lockAspect ? "Aspect ratio locked" : "Aspect ratio unlocked"}
          >
            {settings.lockAspect ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="5" y="11" width="14" height="9" rx="1.5" />
                <path d="M8 11V7a4 4 0 018 0v4" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="5" y="11" width="14" height="9" rx="1.5" />
                <path d="M8 11V7a4 4 0 017.8-1.2" strokeLinecap="round" />
              </svg>
            )}
          </button>

          <label className="block">
            <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-bone-faint">
              Height
            </span>
            <input
              type="number"
              min={1}
              value={settings.height}
              onChange={(e) => setHeight(Number(e.target.value) || 1)}
              className="w-full rounded-sm border border-hairline bg-surface-raised px-2.5 py-1.5 font-mono text-sm text-bone outline-none focus:border-safelight"
            />
          </label>
        </div>

        <div className="mt-2.5 flex gap-1.5">
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() =>
                onChange({
                  ...settings,
                  width: Math.max(1, Math.round(originalWidth * p)),
                  height: Math.max(1, Math.round(originalHeight * p)),
                })
              }
              className="flex-1 rounded-sm border border-hairline py-1 font-mono text-[11px] text-bone-faint transition-colors hover:border-bone-faint hover:text-bone-muted"
            >
              {p === 1 ? "100%" : `${p * 100}%`}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
