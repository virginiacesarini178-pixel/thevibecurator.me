export const PlaybillRule = ({ className = "", dark = false }) => (
  <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
    <div className="flex-1">
      <div className={`h-[2px] ${dark ? "bg-wine/40" : "bg-gold/45"}`} />
      <div className={`h-px mt-[3px] ${dark ? "bg-wine/25" : "bg-gold/30"}`} />
    </div>
    <span
      className={`w-[7px] h-[7px] rotate-45 border ${dark ? "border-wine/60" : "border-gold/70"}`}
    />
    <div className="flex-1">
      <div className={`h-[2px] ${dark ? "bg-wine/40" : "bg-gold/45"}`} />
      <div className={`h-px mt-[3px] ${dark ? "bg-wine/25" : "bg-gold/30"}`} />
    </div>
  </div>
);

export const Sunburst = ({ className = "" }) => (
  <svg
    viewBox="0 0 64 26"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
    aria-hidden="true"
  >
    <line x1="32" y1="26" x2="6" y2="18" />
    <line x1="32" y1="26" x2="17" y2="8" />
    <line x1="32" y1="26" x2="32" y2="2" />
    <line x1="32" y1="26" x2="47" y2="8" />
    <line x1="32" y1="26" x2="58" y2="18" />
    <line x1="10" y1="26" x2="54" y2="26" strokeWidth="2" />
  </svg>
);

export const Specimen = ({ children, dark = false, className = "" }) => (
  <span
    className={`relative inline-flex items-center border px-4 pt-3 pb-2.5 font-sans text-[10px] uppercase tracking-[0.25em] font-medium ${
      dark
        ? "border-wine/35 bg-creammute text-ink"
        : "border-gold/35 bg-espresso text-goldlight"
    } ${className}`}
  >
    <span className="absolute -top-[3px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-gold shadow-[inset_0_1px_1px_rgba(255,255,255,0.65)]" />
    {children}
  </span>
);

export const DecoFrame = ({ children, className = "" }) => (
  <div className={`deco-frame ${className}`}>
    <div className="deco-frame-fill">{children}</div>
  </div>
);

export const BrassCorner = ({ className = "" }) => (
  <span
    aria-hidden="true"
    className={`absolute w-4 h-4 border-gold/80 pointer-events-none ${className}`}
  />
);

export const SceneTag = ({ children, className = "" }) => (
  <span
    className={`inline-flex items-center gap-3 font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-wine ${className}`}
  >
    <span className="w-6 h-px bg-wine/50" />
    {children}
    <span className="w-6 h-px bg-wine/50" />
  </span>
);
