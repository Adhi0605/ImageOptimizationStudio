import { useCallback, useRef, useState } from "react";

interface DropzoneProps {
  onFile: (file: File) => void;
}

const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/bmp"];

export function Dropzone({ onFile }: DropzoneProps) {
  const [isOver, setIsOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files || files.length === 0) return;
      const file = files[0];
      if (!ACCEPTED.includes(file.type)) {
        setError("That file type isn't supported. Try a JPEG, PNG, WebP, GIF, or BMP.");
        return;
      }
      setError(null);
      onFile(file);
    },
    [onFile]
  );

  return (
    <div className="w-full">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsOver(true);
        }}
        onDragLeave={() => setIsOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
        }}
        className={`group relative flex min-h-[420px] w-full cursor-pointer flex-col items-center justify-center gap-5 rounded-lg border transition-colors duration-200 ${
          isOver
            ? "border-safelight bg-safelight-dim/10"
            : "border-hairline-strong border-dashed bg-surface/40 hover:border-bone-faint"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED.join(",")}
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />

        <div
          className={`flex h-16 w-16 items-center justify-center rounded-full border transition-colors duration-200 ${
            isOver ? "border-safelight text-safelight" : "border-hairline-strong text-bone-faint group-hover:text-bone-muted"
          }`}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 16V4M12 4l-4 4M12 4l4 4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div className="text-center">
          <p className="font-display text-xl text-bone">
            {isOver ? "Release to load" : "Drop an image here"}
          </p>
          <p className="mt-1.5 text-sm text-bone-faint">
            or click to browse — JPEG, PNG, WebP, GIF, BMP
          </p>
        </div>

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-[11px] tracking-wide text-bone-faint">
          processed entirely on your device — nothing leaves the browser
        </div>
      </div>
      {error && <p className="mt-3 text-sm text-warn-soft">{error}</p>}
    </div>
  );
}
