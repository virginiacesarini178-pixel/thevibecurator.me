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

          <div className="relative max-w-4xl mx-auto space-y-10 sm:space-y-14">
            <div
              className="hidden sm:block absolute left-1/2 top-2 bottom-2 w-px bg-wine/15 -translate-x-1/2"
              aria-hidden="true"
            />
            {QUESTIONS.map((q, i) => {
              const left = i % 2 === 0;
              const numeralCell = (
                <div
                  className={`sm:flex-1 max-sm:-order-1 ${
                    left ? "sm:text-left" : "sm:text-right"
                  }`}
                >
                  <span className="font-serif font-light text-3xl sm:text-6xl leading-none text-wine/25 group-hover:text-wine/50 transition-colors duration-700 select-none">
                    {NUMERALS[i]}
                  </span>
                </div>
              );
              const textCell = (
                <div className={`sm:flex-1 ${left ? "sm:text-right" : "sm:text-left"}`}>
                  <p className="font-serif font-light text-2xl sm:text-3xl lg:text-4xl leading-tight text-ink/85 group-hover:text-wine transition-colors duration-700">
                    {q}
                  </p>
                </div>
              );
              return (
                <Reveal key={q} delay={0.05 * i}>
                  <div
                    data-testid={`question-${i + 1}`}
                    data-cursor
                    className="group relative grid sm:grid-cols-2 items-start sm:items-center gap-2 sm:gap-10"
                  >
                    {left ? (
                      <>
                        {textCell}
                        {numeralCell}
                      </>
                    ) : (
                      <>
                        {numeralCell}
                        {textCell}
                      </>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-14 sm:mt-16 flex items-center justify-center gap-4" aria-hidden="true">
            <span className="w-16 h-px bg-wine/30" />
            <span className="w-[7px] h-[7px] rotate-45 border border-wine/50" />
            <span className="w-16 h-px bg-wine/30" />
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
