import { useCallback, useRef, useState } from "react";

interface ComparisonSliderProps {
  beforeUrl: string;
  afterUrl: string;
  beforeLabel: string;
  afterLabel: string;
}

export function ComparisonSlider({
  beforeUrl,
  afterUrl,
  beforeLabel,
  afterLabel,
}: ComparisonSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as Element).setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    updateFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <div className="w-full select-none">
      <div className="sprockets h-2 w-full rounded-t-sm" />
      <div
        ref={containerRef}
        className="relative aspect-[4/3] w-full overflow-hidden bg-ink-900"
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        {/* after image, full width, base layer */}
        <img
          src={afterUrl}
          alt="Optimized result"
          className="absolute inset-0 h-full w-full select-none object-contain"
          draggable={false}
        />

        {/* before image, clipped to the left of the handle */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeUrl}
            alt="Original"
            className="absolute inset-0 h-full w-full select-none object-contain"
            draggable={false}
          />
        </div>

        {/* labels */}
        <div className="pointer-events-none absolute left-3 top-3 rounded-sm bg-ink-950/70 px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-bone-muted backdrop-blur-sm">
          {beforeLabel}
        </div>
        <div className="pointer-events-none absolute right-3 top-3 rounded-sm bg-ink-950/70 px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-safelight-soft backdrop-blur-sm">
          {afterLabel}
        </div>

        {/* divider line */}
        <div
          className="pointer-events-none absolute inset-y-0 w-px bg-safelight/70"
          style={{ left: `${position}%` }}
        />

        {/* loupe handle — the signature element: a light-meter style dial */}
        <div
          className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-ink-900"
          style={{ left: `${position}%` }}
          onPointerDown={onPointerDown}
        >
          <div className="loupe-handle absolute inset-0 rounded-full" />
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-safelight">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
            <path d="M9 12H4M9 12l2-2M9 12l2 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15 12h5M15 12l-2-2M15 12l-2 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div className="sprockets h-2 w-full rounded-b-sm" />
    </div>
  );
}
