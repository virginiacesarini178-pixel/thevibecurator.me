import { Link, useParams, Navigate } from "react-router-dom";
import { ARTICLES, getArticleBySlug } from "@/lib/journalData";
import { usePageMeta } from "@/lib/usePageMeta";
import { LogoMark } from "@/components/LogoMark";

const ArticlePage = () => {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);

  usePageMeta(
    article
      ? {
          title: article.seoTitle || `${article.title} | The Journal | The Vibe Curator`,
          description: article.seoDescription || article.excerpt,
          canonical: article.canonical,
          ogType: "article",
        }
      : {}
  );

  if (!article) return <Navigate to="/journal" replace />;

  const index = ARTICLES.findIndex((a) => a.slug === slug);
  const prev = index > 0 ? ARTICLES[index - 1] : null;
  const next = index < ARTICLES.length - 1 ? ARTICLES[index + 1] : null;

  return (
    <main
      data-testid="article-page"
      className="bg-cream text-ink min-h-screen pt-32 sm:pt-40 pb-28"
    >
      <div className="max-w-2xl mx-auto px-6 sm:px-8">
        <Link
          to="/journal"
          data-testid="article-back-link"
          className="inline-block font-sans text-[11px] uppercase tracking-[0.25em] text-ink/50 hover:text-burgundy transition-colors duration-500"
        >
          ← The Journal
        </Link>

        <header className="mt-12 mb-12">
          <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-gold">
            {article.editorialNumber} · {article.category}
          </p>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.4rem] text-ink leading-[1.06] tracking-wide">
            {article.title}
          </h1>
          <p className="mt-6 font-serif italic text-xl sm:text-2xl text-burgundy">
            {article.subject}
          </p>
          <p className="mt-3 font-sans text-sm uppercase tracking-[0.16em] text-ink/50">
            {article.venue} · {article.location} · {article.experienceDate}
          </p>
          <p className="mt-6 font-sans text-[11px] uppercase tracking-[0.25em] text-ink/45">
            By {article.author}
          </p>
        </header>

        <div
          data-testid="article-body"
          className="journal-prose"
          dangerouslySetInnerHTML={{ __html: article.html }}
        />

        <footer className="mt-16 pt-10 border-t border-gold/30">
          <p className="font-serif italic text-2xl sm:text-3xl text-burgundy">
            {article.author}
          </p>
          <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.22em] text-ink/50">
            Sensory Experience Designer &amp; Vibe Curator
          </p>
          <Link
            to="/#vibe-studies"
            data-testid="article-explore-work"
            className="mt-8 inline-flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.25em] text-burgundy hover:text-wine transition-colors duration-500"
          >
            <LogoMark className="w-5 h-5" />
            Explore my work →
          </Link>
        </footer>

        <nav
          data-testid="article-prevnext"
          className="mt-16 pt-10 border-t border-gold/30 flex items-start justify-between gap-6"
        >
          {prev ? (
            <Link
              to={prev.url}
              data-testid="article-prev"
              className="group max-w-[46%] text-left"
            >
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-ink/40">
                ← Previous
              </span>
              <span className="mt-2 block font-serif text-lg text-burgundy group-hover:text-wine transition-colors duration-500 leading-snug">
                {prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to={next.url}
              data-testid="article-next"
              className="group max-w-[46%] text-right ml-auto"
            >
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-ink/40">
                Next →
              </span>
              <span className="mt-2 block font-serif text-lg text-burgundy group-hover:text-wine transition-colors duration-500 leading-snug">
                {next.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </main>
  );
};

export default ArticlePage;
