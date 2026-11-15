import { Reveal, Eyebrow } from "./Reveal";
import { Sunburst } from "./deco";

const QUESTIONS = [
  "What do people notice?",
  "What do they feel?",
  "What do they do?",
  "What do they remember?",
  "What makes them stay?",
  "Why do they come back?",
];

const NUMERALS = ["I", "II", "III", "IV", "V", "VI"];

const ROW_STYLES = [
  "sm:ml-0",
  "sm:ml-24",
  "sm:ml-48",
  "sm:mr-48 sm:flex-row-reverse sm:text-right",
  "sm:mr-24 sm:flex-row-reverse sm:text-right",
  "sm:mr-0 sm:flex-row-reverse sm:text-right",
];

const FrameDiamond = ({ className }) => (
  <span
    aria-hidden="true"
    className={`absolute w-3 h-3 rotate-45 bg-cream border border-wine/50 ${className}`}
  />
);

export const TheQuestion = () => (
  <section
    id="the-question"
    data-testid="the-question-section"
    className="relative bg-cream text-ink py-28 sm:py-40"
  >
    <div className="max-w-6xl mx-auto px-6 sm:px-10">
      <Reveal className="flex flex-col items-center">
        <Sunburst className="w-16 text-wine/50 mb-6" />
        <Eyebrow dark>The Question</Eyebrow>
      </Reveal>

      <Reveal delay={0.1}>
        <h2 className="mt-10 font-display uppercase text-3xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-wide max-w-4xl">
          What does your brand <span className="text-wine">feel</span> like?
        </h2>
      </Reveal>

      <Reveal delay={0.2}>
        <p className="mt-10 max-w-2xl font-sans font-light text-ink/70 text-lg sm:text-xl leading-relaxed">
          Your brand already tells a story.
          <br />
          But what does it feel like to actually live it?
        </p>
      </Reveal>

      <Reveal delay={0.25}>
        <div className="relative mt-20 border-2 border-wine/25 px-6 py-16 sm:px-16 sm:py-24">
          <div
            className="absolute inset-2 sm:inset-3 border border-gold/45 pointer-events-none"
            aria-hidden="true"
          />
          <FrameDiamond className="-top-[7px] -left-[7px]" />
          <FrameDiamond className="-top-[7px] -right-[7px]" />
          <FrameDiamond className="-bottom-[7px] -left-[7px]" />
          <FrameDiamond className="-bottom-[7px] -right-[7px]" />

          <div className="space-y-14 sm:space-y-20">
            {QUESTIONS.map((q, i) => (
              <Reveal key={q} delay={0.06 * i}>
                <div
                  data-testid={`question-${i + 1}`}
                  data-cursor
                  className={`group relative flex items-center gap-6 sm:gap-10 ${ROW_STYLES[i]}`}
                >
                  <span className="font-serif font-light shrink-0 text-6xl sm:text-8xl leading-none text-wine/20 group-hover:text-wine/45 transition-colors duration-700 select-none">
                    {NUMERALS[i]}
                  </span>
                  <p className="font-serif font-light text-2xl sm:text-4xl lg:text-[2.75rem] leading-tight text-ink/85 group-hover:text-wine transition-colors duration-700">
                    {q}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 sm:mt-20 flex items-center justify-center gap-4" aria-hidden="true">
            <span className="w-16 h-px bg-wine/30" />
            <span className="w-[7px] h-[7px] rotate-45 border border-wine/50" />
            <span className="w-16 h-px bg-wine/30" />
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
