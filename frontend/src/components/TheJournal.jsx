import { Link } from "react-router-dom";
import { ARTICLES } from "@/lib/journalData";
import { Reveal, Eyebrow } from "./Reveal";

export const TheJournal = () => {
  const latest = ARTICLES.slice(0, 3);
  return (
    <section
      id="the-journal"
      data-testid="the-journal-section"
      className="relative bg-creammute py-28 sm:py-40"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <Reveal>
          <Eyebrow dark>From Virginia's notebook</Eyebrow>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-8 font-display uppercase text-4xl sm:text-6xl lg:text-7xl text-ink tracking-wide">
            The Journal
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mt-6 max-w-2xl font-sans font-light text-ink/65 text-lg leading-relaxed">
            Field notes on theatre, fashion, culture and the curious business
            of designing experiences.
          </p>
          <p className="mt-3 font-sans text-[11px] uppercase tracking-[0.25em] text-ink/45">
            By Virginia Cesarini
          </p>
        </Reveal>

        <div className="mt-20 grid gap-14 md:grid-cols-3 md:gap-10">
          {latest.map((a, i) => (
            <Reveal key={a.slug} delay={0.05 + i * 0.08}>
              <Link
                to={a.url}
                data-testid={`journal-preview-${a.slug}`}
                className="group flex h-full flex-col border-t border-gold/40 pt-7"
              >
                <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-gold">
                  {a.editorialNumber}
                </p>
                <p className="mt-3 font-sans text-[10px] uppercase tracking-[0.22em] text-ink/45">
                  {a.category}
                </p>
                <h3 className="mt-4 font-display text-2xl sm:text-[1.7rem] text-ink leading-tight tracking-wide group-hover:text-wine transition-colors duration-500">
                  {a.title}
                </h3>
                <p className="mt-3 font-serif italic text-lg text-burgundy">
                  {a.subject}
                </p>
                <p className="mt-1 font-sans text-xs uppercase tracking-[0.16em] text-ink/50">
                  {a.location} · {a.experienceDate}
                </p>
                <p className="mt-5 font-serif text-base sm:text-lg text-ink/70 leading-relaxed flex-1">
                  {a.excerpt}
                </p>
                <span className="mt-6 inline-block font-sans text-[11px] uppercase tracking-[0.25em] text-burgundy group-hover:text-wine transition-colors duration-500">
                  Read the piece →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-20 text-center">
            <Link
              to="/journal"
              data-testid="journal-explore-button"
              className="inline-block rounded-full bg-ink text-cream font-sans text-xs font-semibold uppercase tracking-[0.22em] px-10 py-5 hover:bg-wine transition-colors duration-500"
            >
              Explore the Journal →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
