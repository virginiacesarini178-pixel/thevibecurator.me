import { Link } from "react-router-dom";
import { Reveal, Eyebrow } from "./Reveal";
import { Specimen } from "./deco";
import { CONCEPTS } from "../data/concepts";

const LAYOUTS = [
  { span: "lg:col-span-7", imgH: "h-[300px] sm:h-[400px]", offset: "" },
  { span: "lg:col-span-5", imgH: "h-[340px] sm:h-[480px]", offset: "lg:mt-28" },
];

export const VibeStudies = () => (
  <section
    id="vibe-studies"
    data-testid="vibe-studies-section"
    className="relative bg-cream text-ink py-28 sm:py-40"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-10">
      <Reveal>
        <Eyebrow dark>Vibe Studies</Eyebrow>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-8 font-display uppercase text-4xl sm:text-6xl tracking-wide">
          Vibe Studies
        </h2>
      </Reveal>
      <Reveal delay={0.18}>
        <p className="mt-8 max-w-2xl font-serif font-light text-ink/65 text-lg leading-relaxed">
          Independent concepts exploring how physical experiences can be
          designed. Speculative studies, not client work.
        </p>
      </Reveal>

      <div className="mt-20 grid lg:grid-cols-12 gap-10 items-start">
        {CONCEPTS.map((c, i) => (
          <Reveal key={c.slug} delay={0.1 * i} x={i === 0 ? -36 : 36} className={`${LAYOUTS[i].span} ${LAYOUTS[i].offset} h-full`}>
            <Link
              data-testid={`concept-card-${c.slug}`}
              to={`/concepts/${c.slug}`}
              data-cursor
              className="group ticket-notch relative flex flex-col h-full border border-ink/15 bg-creammute overflow-hidden shadow-[0_25px_60px_rgba(36,7,10,0.12)] hover:shadow-[0_35px_80px_rgba(36,7,10,0.22)] hover:-rotate-[0.6deg] transition-all duration-700"
            >
              <div className="overflow-hidden">
                <img
                  src={c.cardImage}
                  alt={c.title}
                  className={`w-full ${LAYOUTS[i].imgH} object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105`}
                />
              </div>
              <div className="border-t border-dashed border-ink/25 mx-6" />
              <div className="p-8 sm:p-12 flex flex-col flex-1">
                <div className="flex items-center gap-4 flex-wrap">
                  <span className="font-serif text-3xl text-wine/30">{c.number}</span>
                  <Specimen dark>{c.label}</Specimen>
                </div>
                <h3 className="mt-6 font-display uppercase text-2xl sm:text-4xl tracking-wide text-ink group-hover:text-wine transition-colors duration-700">
                  {c.title}
                </h3>
                <p className="mt-3 font-serif text-lg sm:text-xl text-wine/80">
                  {c.subtitle}
                </p>
                <p className="mt-5 font-serif font-light text-ink/65 leading-relaxed flex-1">
                  {c.cardText}
                </p>
                <span className="mt-8 inline-block font-mono text-xs font-semibold uppercase tracking-[0.25em] text-wine group-hover:translate-x-2 transition-transform duration-700">
                  Explore concept →
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
