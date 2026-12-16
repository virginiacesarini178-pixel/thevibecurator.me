import { Link } from "react-router-dom";
import { ARTICLES } from "@/lib/journalData";
import { usePageMeta } from "@/lib/usePageMeta";
import { Reveal, Eyebrow } from "@/components/Reveal";

const ARCHIVE_DESCRIPTION =
  "Personal observations on theatre, exhibitions, fashion, sensory design and the experience of being an audience member, visitor or customer. Written by Virginia Cesarini.";

const JournalPage = () => {
  usePageMeta({
    title: "The Journal | The Vibe Curator",
    description: ARCHIVE_DESCRIPTION,
    canonical: "https://thevibecurator.me/journal",
  });

  return (
    <main
      data-testid="journal-page"
      className="bg-cream text-ink min-h-screen pt-36 sm:pt-44 pb-28"
    >
      <div className="max-w-3xl mx-auto px-6 sm:px-10">
        <Reveal>
          <Eyebrow dark>From Virginia's notebook</Eyebrow>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-6 font-display text-5xl sm:text-7xl text-ink tracking-wide">
            The Journal
          </h1>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mt-6 font-serif text-xl sm:text-2xl text-burgundy leading-relaxed max-w-2xl">
            Field notes on theatre, fashion, culture and the curious business
            of designing experiences.
          </p>
          <p className="mt-4 font-sans text-[11px] uppercase tracking-[0.25em] text-ink/45">
            By Virginia Cesarini
          </p>
        </Reveal>

        <div className="mt-20 space-y-16">
          {ARTICLES.map((a, i) => (
            <Reveal key={a.slug} delay={0.05 + i * 0.06}>
              <Link
                to={a.url}
                data-testid={`journal-entry-${a.slug}`}
                className="group block border-t border-gold/30 pt-8"
              >
                <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-gold">
                  {a.editorialNumber}
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl text-ink tracking-wide group-hover:text-wine transition-colors duration-500">
                  {a.title}
                </h2>
                <p className="mt-2 font-serif italic text-lg sm:text-xl text-burgundy">
                  {a.subject}
                </p>
                <p className="mt-2 font-sans text-xs uppercase tracking-[0.18em] text-ink/50">
                  {a.category} · {a.location} · {a.experienceDate}
                </p>
                <p className="mt-5 font-serif text-lg text-ink/75 leading-relaxed max-w-2xl">
                  {a.excerpt}
                </p>
                <span className="mt-5 inline-block font-sans text-[11px] uppercase tracking-[0.25em] text-burgundy group-hover:text-wine transition-colors duration-500">
                  Read the piece →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
};

export default JournalPage;
