import React from "react";

const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const ArticleBody = ({ article }) => (
  <article className="ssr-article-body" data-testid="article-body">
    <header className="mb-14">
      <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-gold mb-4">
        {article.editorialNumber} · {article.category}
      </p>
      <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-ink leading-[1.05] tracking-wide">
        {article.title}
      </h1>
      <p className="mt-6 font-serif italic text-xl sm:text-2xl text-burgundy">
        {article.subject}
      </p>
      <p className="mt-2 font-sans text-sm uppercase tracking-[0.18em] text-ink/50">
        {article.venue} · {article.location} · {article.experienceDate}
      </p>
      <p className="mt-6 font-sans text-[11px] uppercase tracking-[0.25em] text-ink/45">
        By {article.author}
      </p>
    </header>
    <div
      className="journal-prose"
      dangerouslySetInnerHTML={{ __html: article.html }}
    />
    <footer className="mt-16 pt-8 border-t border-gold/30">
      <p className="font-serif italic text-2xl text-burgundy">{article.author}</p>
      <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.22em] text-ink/50">
        Sensory Experience Designer &amp; Vibe Curator
      </p>
    </footer>
  </article>
);

export const renderJournalArchiveBody = (articles) => (
  <div className="ssr-journal-archive">
    {articles.map((a) => (
      <article key={a.slug} className="mb-20">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-gold">
          {a.editorialNumber}
        </p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl text-ink">
          <a href={a.url}>{a.title}</a>
        </h2>
        <p className="mt-2 font-serif italic text-lg text-burgundy">{a.subject}</p>
        <p className="mt-1 font-sans text-xs uppercase tracking-[0.18em] text-ink/50">
          {a.category} · {a.location} · {a.experienceDate}
        </p>
        <p className="mt-4 font-serif text-lg text-ink/80 leading-relaxed max-w-2xl">
          {a.excerpt}
        </p>
        <a
          href={a.url}
          className="mt-4 inline-block font-sans text-[11px] uppercase tracking-[0.25em] text-burgundy"
        >
          Read the piece →
        </a>
      </article>
    ))}
  </div>
);

export const renderArticleBody = (article) => <ArticleBody article={article} />;

export { esc };
