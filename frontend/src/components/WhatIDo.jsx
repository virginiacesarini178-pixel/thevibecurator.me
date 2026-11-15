import { Reveal, Eyebrow } from "./Reveal";

const DIMENSIONS = [
  { name: "SPACE", desc: "Where people move, pause, discover and stay." },
  { name: "SENSES", desc: "What they see, hear, touch, smell and experience." },
  { name: "ATMOSPHERE", desc: "The emotional and sensory character of the space." },
  { name: "JOURNEY", desc: "What happens from arrival to departure." },
  { name: "INTERACTION", desc: "What people are invited to do." },
  { name: "MEMORY", desc: "What remains when they leave." },
];

const ReturnQuote = ({ className = "" }) => (
  <div data-testid="dimension-return" className={className}>
    <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-gold/70">
      Return
    </p>
    <p className="mt-4 font-serif italic text-2xl sm:text-4xl text-goldlight leading-snug">
      “The experience people want to come back to.”
    </p>
  </div>
);

export const WhatIDo = () => (
  <section
    id="what-i-do"
    data-testid="what-i-do-section"
    className="relative bg-burgundy py-28 sm:py-40 overflow-hidden"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-10">
      <div className="grid lg:grid-cols-[5fr_7fr] gap-14 lg:gap-20 items-start">
        <div className="lg:sticky lg:top-32">
          <Reveal>
            <Eyebrow>What I actually do</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-8 font-display uppercase text-cream text-3xl sm:text-5xl lg:text-[3.4rem] leading-tight tracking-wide">
              I turn brand worlds into experiences people can{" "}
              <span className="text-gold">enter</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="hidden lg:block mt-16 border-l-2 border-gold/40 pl-8">
              <ReturnQuote />
            </div>
          </Reveal>
        </div>

        <div>
          {DIMENSIONS.map((d, i) => (
            <Reveal key={d.name} delay={0.05 * i}>
              <div
                data-testid={`dimension-${d.name.toLowerCase()}`}
                data-cursor
                className="group border-t border-goldlight/15 py-8 sm:py-10"
              >
                <div className="flex items-baseline gap-5 sm:gap-8">
                  <span className="relative shrink-0 w-2.5 h-2.5 mt-2 rounded-full bg-gold/80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)] group-hover:bg-goldlight transition-colors duration-500" />
                  <h3 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream group-hover:text-gold group-hover:translate-x-2 transition-all duration-700">
                    {d.name}
                  </h3>
                </div>
                <p className="mt-3 ml-[26px] sm:ml-[42px] max-w-lg font-sans font-light text-cream/55 group-hover:text-cream/85 transition-colors duration-700 text-base sm:text-lg">
                  {d.desc}
                </p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <div className="lg:hidden mt-14 border-t border-goldlight/15 pt-12">
              <ReturnQuote />
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);
