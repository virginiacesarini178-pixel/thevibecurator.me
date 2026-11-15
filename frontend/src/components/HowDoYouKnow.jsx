import { Reveal, Eyebrow } from "./Reveal";
import { Sunburst, BrassCorner } from "./deco";

const LAYERS = [
  {
    title: "What people do",
    desc: "Movement, dwell, interaction, participation and return behaviour.",
  },
  {
    title: "What people experience",
    desc: "Observation, feedback, interviews, reviews and staff insight.",
  },
  {
    title: "What the brand intends",
    desc: "Identity, positioning, desired feeling and business objectives.",
  },
  {
    title: "Where they meet",
    desc: "And where they don’t.",
  },
];

const SPANS = [
  "lg:col-span-7",
  "lg:col-span-5 lg:mt-16",
  "lg:col-span-5 lg:-mt-6",
  "lg:col-span-7",
];

export const HowDoYouKnow = () => (
  <section
    id="how-do-you-know"
    data-testid="how-do-you-know-section"
    className="relative bg-espresso py-28 sm:py-40"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-10">
      <Reveal>
        <Eyebrow>How do you know it works?</Eyebrow>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-8 font-serif italic font-light text-4xl sm:text-6xl lg:text-7xl text-cream leading-tight">
          But how do you <span className="text-goldlight">know</span>?
        </h2>
      </Reveal>
      <Reveal delay={0.18}>
        <p className="mt-10 max-w-2xl font-sans font-light text-cream/65 text-lg sm:text-xl leading-relaxed">
          Not everything that matters can be reduced to a single metric. But an
          experience can be observed, investigated and evaluated.
        </p>
      </Reveal>

      <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-12 gap-6">
        {LAYERS.map((l, i) => (
          <Reveal key={l.title} delay={0.08 * i} className={SPANS[i]}>
            <div
              data-testid={`evidence-layer-${i + 1}`}
              data-cursor
              className="group relative h-full bg-ink/50 border border-goldlight/15 p-10 sm:p-12 hover:bg-burgundy/60 transition-colors duration-700"
            >
              <BrassCorner className="top-0 left-0 border-t-2 border-l-2" />
              <BrassCorner className="bottom-0 right-0 border-b-2 border-r-2" />
              <span className="font-sans text-xs tracking-[0.3em] text-gold/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 font-display uppercase text-xl sm:text-2xl tracking-wide text-cream group-hover:text-goldlight transition-colors duration-700">
                {l.title}
              </h3>
              <p className="mt-5 font-sans font-light text-cream/60 group-hover:text-cream/85 transition-colors duration-700 leading-relaxed">
                {l.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.15}>
        <div className="mt-24 max-w-3xl mx-auto">
          <div className="relative bg-creammute text-ink px-8 py-14 sm:px-16 sm:py-20 shadow-[0_30px_70px_rgba(0,0,0,0.4)]">
            <span className="absolute -top-10 left-8 font-display text-[8rem] leading-none text-wine/20 select-none">
              “
            </span>
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-10">
                <div className="flex-1">
                  <div className="h-[2px] bg-wine/35" />
                  <div className="h-px mt-[3px] bg-wine/25" />
                </div>
                <span className="w-[7px] h-[7px] rotate-45 border border-wine/50" />
                <div className="flex-1">
                  <div className="h-[2px] bg-wine/35" />
                  <div className="h-px mt-[3px] bg-wine/25" />
                </div>
              </div>
              <p
                data-testid="evidence-closing"
                className="text-center font-serif italic font-light text-2xl sm:text-3xl lg:text-4xl text-ink/90 leading-relaxed"
              >
                “You don’t measure ‘vibe’. You define what the experience is
                supposed to do, identify the signals that matter, and look for
                evidence that it is doing it.”
              </p>
              <div className="flex justify-center mt-10">
                <Sunburst className="w-14 text-wine/40 rotate-180" />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
