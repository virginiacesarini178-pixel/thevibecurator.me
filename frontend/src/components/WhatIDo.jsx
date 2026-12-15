import { Reveal, Eyebrow } from "./Reveal";

const DIMENSIONS = [
  { name: "ANTICIPATION", desc: "What people discover before their visit, what they’re told and what they’re left curious about." },
  { name: "SPACE", desc: "How people find their way around, where they pause and whether they feel comfortable staying a little longer." },
  { name: "SENSES", desc: "The contribution of sound, scent, light, texture, colour and taste to someone’s experience of a place." },
  { name: "ATMOSPHERE", desc: "The character of a room, the pace of an encounter and the feeling that tells you where you are before you’ve seen the logo." },
  { name: "INTERACTION", desc: "The welcome, the conversation, the opportunity to participate and the freedom to decline." },
  { name: "MEMORY", desc: "What people remember, what they take home and the associations they carry into their next encounter with you." },
];

export const WhatIDo = () => (
  <section
    id="what-i-do"
    data-testid="what-i-do-section"
    className="relative bg-burgundy py-28 sm:py-40 overflow-hidden"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-10">
      <Reveal>
        <Eyebrow>What I actually do</Eyebrow>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-8 font-display uppercase text-cream text-3xl sm:text-5xl lg:text-6xl leading-tight tracking-wide max-w-5xl">
          I design the experience around the{" "}
          <span className="text-gold">experience</span>.
        </h2>
      </Reveal>
      <Reveal delay={0.18}>
        <div className="mt-10 max-w-2xl space-y-5 font-sans font-light text-cream/65 text-lg sm:text-xl leading-relaxed">
          <p>
            A theatre production has a director. A perfume has a perfumer. An
            exhibition has a curator.
          </p>
          <p>I’m interested in what happens around their work.</p>
          <p>
            The weeks between booking a ticket and taking your seat. The
            conversation that leads you to discover a fragrance you’d
            otherwise have walked straight past. The part of an exhibition you
            find yourself describing to somebody three months later.
          </p>
          <p>
            I study these encounters and develop creative concepts around the
            people involved, the character of the brand and what the
            organisation wants to achieve.
          </p>
        </div>
      </Reveal>

      <div className="mt-24 relative">
        <div className="relative z-10">
          {DIMENSIONS.map((d, i) => (
            <Reveal key={d.name} delay={0.05 * i}>
              <div
                data-testid={`dimension-${d.name.toLowerCase()}`}
                data-cursor
                className="group border-t border-goldlight/15 py-8 sm:py-10"
              >
                <div className="flex items-baseline gap-5 sm:gap-8">
                  <span className="font-sans text-xs tracking-[0.25em] text-gold/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream group-hover:text-gold group-hover:translate-x-2 transition-all duration-700">
                    {d.name}
                  </h3>
                </div>
                <p className="mt-3 ml-10 sm:ml-16 max-w-lg font-sans font-light text-cream/55 group-hover:text-cream/85 transition-colors duration-700 text-base sm:text-lg">
                  {d.desc}
                </p>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <div
              data-testid="dimension-return"
              className="border-t border-goldlight/15 pt-12 mt-4"
            >
              <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-gold/70">
                Return
              </p>
              <p className="mt-4 font-serif italic text-2xl sm:text-4xl text-goldlight max-w-2xl leading-snug">
                “What would make them choose you again?”
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);
