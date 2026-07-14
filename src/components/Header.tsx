export function Header() {
  return (
    <header className="border-b border-hairline">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-safelight/50 text-safelight">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="12" cy="12" r="3.2" />
              <path d="M3 8l1.5-2.5h15L21 8M3 8v10a1.5 1.5 0 001.5 1.5h15A1.5 1.5 0 0021 18V8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h1 className="font-display text-lg leading-none tracking-tight text-bone">
              Image Optimization Studio
            </h1>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-bone-faint">
              client-side compression &amp; resizing
            </p>
          </div>
        </div>
        <a
          href="https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API"
          target="_blank"
          rel="noreferrer"
          className="hidden font-mono text-[11px] text-bone-faint transition-colors hover:text-bone-muted sm:block"
        >
          Canvas API + Pica
        </a>
      </div>
    </header>
  );
}
