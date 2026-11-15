import { LogoMark } from "./LogoMark";
import { Sunburst } from "./deco";

export const Footer = () => (
  <footer
    data-testid="footer"
    className="bg-espresso py-14"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-10">
      <div className="flex flex-col items-center gap-5">
        <Sunburst className="w-16 text-gold/60" />
        <div className="flex items-center gap-3">
          <LogoMark className="w-6 h-6" />
          <span className="font-display text-xs tracking-[0.2em] text-cream/70">
            THE VIBE CURATOR
          </span>
        </div>
        <div className="w-full max-w-md">
          <div className="h-px bg-gold/20" />
          <div className="h-[2px] mt-[3px] bg-gold/25" />
        </div>
      </div>
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-cream/35">
          Sensory Experience Design · London · UK &amp; International
        </p>
        <p className="font-sans text-[11px] text-cream/30 border border-goldlight/15 px-4 py-2">
          © {new Date().getFullYear()} Virginia Cesarini
        </p>
      </div>
    </div>
  </footer>
);
