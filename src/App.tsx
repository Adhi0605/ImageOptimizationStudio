import { useCallback, useEffect, useRef, useState } from "react";
import { Header } from "./components/Header";
import { Dropzone } from "./components/Dropzone";
import { ComparisonSlider } from "./components/ComparisonSlider";
import { QualitySlider } from "./components/QualitySlider";
import { ResizeControls } from "./components/ResizeControls";
import { FormatSelect } from "./components/FormatSelect";
import { StatsPanel } from "./components/StatsPanel";
import { downloadBlob, loadImage, processImage } from "./lib/imageProcessing";
import type { OutputFormat, OutputResult, ResizeSettings, SourceImage } from "./types";
import { FORMAT_EXTENSIONS } from "./types";

function App() {
  const [source, setSource] = useState<SourceImage | null>(null);
  const [quality, setQuality] = useState(0.8);
  const [format, setFormat] = useState<OutputFormat>("image/jpeg");
  const [resize, setResize] = useState<ResizeSettings>({
    width: 0,
    height: 0,
    lockAspect: true,
    enabled: false,
  });
  const [result, setResult] = useState<OutputResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const imgElRef = useRef<HTMLImageElement | null>(null);
  const debounceRef = useRef<number | null>(null);
  const prevResultUrl = useRef<string | null>(null);

  const handleFile = useCallback(async (file: File) => {
    setError(null);
    try {
      const img = await loadImage(file);
      imgElRef.current = img;
      const url = URL.createObjectURL(file);
      const src: SourceImage = {
        file,
        url,
        width: img.naturalWidth,
        height: img.naturalHeight,
        size: file.size,
      };
      setSource(src);
      setResize({
        width: img.naturalWidth,
        height: img.naturalHeight,
        lockAspect: true,
        enabled: false,
      });
      setResult(null);
      setFormat(
        file.type === "image/png"
          ? "image/png"
          : file.type === "image/webp"
          ? "image/webp"
          : "image/jpeg"
      );
    } catch {
      setError("Something went wrong reading that file. Try a different image.");
    }
  }, []);

  const reset = useCallback(() => {
    if (source) URL.revokeObjectURL(source.url);
    if (result) URL.revokeObjectURL(result.url);
    imgElRef.current = null;
    setSource(null);
    setResult(null);
    setError(null);
    setQuality(0.8);
    setFormat("image/jpeg");
  }, [source, result]);

  // debounced processing whenever inputs change
  useEffect(() => {
    if (!source || !imgElRef.current) return;

    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    setIsProcessing(true);

    debounceRef.current = window.setTimeout(async () => {
      try {
        const targetWidth = resize.enabled ? resize.width : source.width;
        const targetHeight = resize.enabled ? resize.height : source.height;
        const next = await processImage(imgElRef.current!, targetWidth, targetHeight, format, quality);
        if (prevResultUrl.current) URL.revokeObjectURL(prevResultUrl.current);
        prevResultUrl.current = next.url;
        setResult(next);
        setError(null);
      } catch {
        setError("Couldn't process this image with the current settings.");
      } finally {
        setIsProcessing(false);
      }
    }, 180);

    return () => {
      if (debounceRef.current) window.clearTimeout(debounceRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source, quality, format, resize.enabled, resize.width, resize.height]);

  const handleDownload = () => {
    if (!result || !source) return;
    const base = source.file.name.replace(/\.[^.]+$/, "");
    downloadBlob(result.blob, `${base}-optimized.${FORMAT_EXTENSIONS[result.format]}`);
  };

  return (
    <div className="grain min-h-screen">
      <Header />

      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        {!source ? (
          <div className="mx-auto max-w-2xl">
            <div className="mb-8 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-meter-soft">
                01 — load a frame
              </p>
              <h2 className="mt-3 font-display text-3xl text-bone">
                Compress and resize images without a server in sight
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-bone-faint">
                Everything runs in this tab using the Canvas API and Pica. Your images are
                never uploaded anywhere.
              </p>
            </div>
            <Dropzone onFile={handleFile} />
            {error && <p className="mt-4 text-center text-sm text-warn-soft">{error}</p>}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px]">
            <section className="min-w-0">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-meter-soft">
                    02 — compare
                  </p>
                  <h2 className="mt-1 truncate font-display text-xl text-bone" title={source.file.name}>
                    {source.file.name}
                  </h2>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={reset}
                    className="rounded-sm border border-hairline px-3.5 py-2 text-sm text-bone-muted transition-colors hover:border-hairline-strong hover:text-bone"
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    disabled={!result}
                    onClick={handleDownload}
                    className="rounded-sm border border-safelight/70 bg-safelight-dim/20 px-4 py-2 text-sm font-medium text-safelight-soft transition-colors hover:bg-safelight-dim/35 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Download
                  </button>
                </div>
              </div>

              <div className="overflow-hidden rounded-md border border-hairline bg-surface shadow-panel">
                <ComparisonSlider
                  beforeUrl={source.url}
                  afterUrl={result?.url ?? source.url}
                  beforeLabel="Original"
                  afterLabel="Optimized"
                />
              </div>

              {error && <p className="mt-3 text-sm text-warn-soft">{error}</p>}

              <div className="mt-6">
                <StatsPanel source={source} result={result} isProcessing={isProcessing} />
              </div>
            </section>

            <aside className="space-y-6">
              <div className="rounded-md border border-hairline bg-surface p-5 shadow-panel">
                <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-meter-soft">
                  03 — adjust
                </p>
                <div className="space-y-6">
                  <QualitySlider
                    value={quality}
                    onChange={setQuality}
                    disabled={format === "image/png"}
                  />
                  <div className="h-px w-full bg-hairline" />
                  <FormatSelect value={format} onChange={setFormat} />
                  <div className="h-px w-full bg-hairline" />
                  <ResizeControls
                    settings={resize}
                    originalWidth={source.width}
                    originalHeight={source.height}
                    onChange={setResize}
                  />
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>

      <footer className="mx-auto max-w-7xl px-6 pb-10 lg:px-10">
        <p className="font-mono text-[10px] text-bone-faint">
          Built with React, Vite, TypeScript &amp; Tailwind CSS. Resizing and compression run
          locally via the Canvas API and Pica — no image ever leaves your device.
        </p>
      </footer>
    </div>
  );
}

export default App;
