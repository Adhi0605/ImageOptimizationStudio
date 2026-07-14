import type { OutputResult, SourceImage } from "../types";
import { bytesToReadable } from "../lib/imageProcessing";

interface StatsPanelProps {
  source: SourceImage;
  result: OutputResult | null;
  isProcessing: boolean;
}

export function StatsPanel({ source, result, isProcessing }: StatsPanelProps) {
  const reduction = result ? 1 - result.size / source.size : 0;
  const reductionPct = Math.max(0, Math.min(100, reduction * 100));
  const grew = result ? result.size > source.size : false;

  return (
    <div className="rounded-md border border-hairline bg-surface p-5 shadow-panel">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-bone-faint">
          Compression readout
        </span>
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isProcessing ? "animate-pulse bg-safelight" : "bg-meter"
          }`}
        />
      </div>

      {/* the meter bar */}
      <div className="mb-1 flex items-baseline gap-2">
        <span
          className={`font-display text-4xl leading-none ${
            grew ? "text-warn-soft" : "text-safelight"
          }`}
        >
          {result ? `${grew ? "+" : "-"}${Math.abs(reductionPct).toFixed(0)}%` : "—"}
        </span>
        <span className="font-mono text-xs text-bone-faint">
          {grew ? "larger" : "smaller"}
        </span>
      </div>
      <div className="mb-5 h-1.5 w-full overflow-hidden rounded-full bg-hairline">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            grew ? "bg-warn-soft" : "bg-safelight"
          }`}
          style={{ width: `${grew ? 100 : reductionPct}%` }}
        />
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 font-mono text-xs">
        <div>
          <dt className="text-bone-faint">Original size</dt>
          <dd className="mt-0.5 text-bone">{bytesToReadable(source.size)}</dd>
        </div>
        <div>
          <dt className="text-bone-faint">Optimized size</dt>
          <dd className="mt-0.5 text-safelight-soft">
            {result ? bytesToReadable(result.size) : "—"}
          </dd>
        </div>
        <div>
          <dt className="text-bone-faint">Original dimensions</dt>
          <dd className="mt-0.5 text-bone">
            {source.width} × {source.height}
          </dd>
        </div>
        <div>
          <dt className="text-bone-faint">Output dimensions</dt>
          <dd className="mt-0.5 text-bone">
            {result ? `${result.width} × ${result.height}` : "—"}
          </dd>
        </div>
        <div>
          <dt className="text-bone-faint">Bytes saved</dt>
          <dd className="mt-0.5 text-bone">
            {result ? bytesToReadable(Math.max(0, source.size - result.size)) : "—"}
          </dd>
        </div>
        <div>
          <dt className="text-bone-faint">Processing time</dt>
          <dd className="mt-0.5 text-bone">
            {result ? `${result.msElapsed.toFixed(0)} ms` : "—"}
          </dd>
        </div>
      </dl>
    </div>
  );
}
