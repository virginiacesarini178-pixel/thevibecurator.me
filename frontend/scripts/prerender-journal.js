/* Build-time static prerender for the Journal.
 *
 * Renders the Journal archive and every published article to real HTML and
 * injects it into <div id="root"> of the matching build output page, with
 * route-correct <title>, meta description, canonical and Open Graph tags.
 * The client React app hydrates over this static HTML (see src/index.js).
 *
 * Runs automatically after `craco build` via the package.json postbuild hook.
 * No-op (and never fatal) outside a production build.
 */
const fs = require("fs");
const path = require("path");

if (process.env.NODE_ENV !== "production") {
  console.log("[prerender] skipped (not a production build)");
  process.exit(0);
}

const babelRegister = require("@babel/register").default || require("@babel/register");
babelRegister({
  presets: [
    [require.resolve("@babel/preset-env"), { targets: { node: "current" } }],
    [require.resolve("@babel/preset-react"), { runtime: "automatic" }],
  ],
  extensions: [".js", ".jsx"],
  ignore: [/node_modules/],
  cache: false,
});

const React = require("react");
const { renderToString } = require("react-dom/server");
const { loadArticles, SITE_URL } = require("../src/lib/journalData.node.js");
const {
  renderJournalArchiveBody,
  renderArticleBody,
  esc,
} = require("../src/lib/ssrJournalBody.jsx");

const BUILD_DIR = path.join(__dirname, "..", "build");
const SOURCE_HTML = path.join(BUILD_DIR, "index.html");

if (!fs.existsSync(SOURCE_HTML)) {
  console.warn("[prerender] build/index.html not found — nothing to do");
  process.exit(0);
}

const sourceHtml = fs.readFileSync(SOURCE_HTML, "utf8");

const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const ARCHIVE_DESCRIPTION =
  "Personal observations on theatre, exhibitions, fashion, sensory design and the experience of being an audience member, visitor or customer. Written by Virginia Cesarini.";

function setTag(html, pattern, replacement) {
  return pattern.test(html) ? html.replace(pattern, replacement) : html;
}

function buildHead(html, { title, description, canonical }) {
  let out = html;
  out = setTag(out, /<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  out = setTag(
    out,
    /<meta name="description"[^>]*>/,
    `<meta name="description" content="${esc(description)}" />`
  );
  out = setTag(
    out,
    /<link rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${esc(canonical)}" />`
  );
  const og = [
    ["og:title", title],
    ["og:description", description],
    ["og:url", canonical],
    ["og:image", OG_IMAGE],
    ["og:type", "article"],
    ["twitter:card", "summary_large_image"],
    ["twitter:title", title],
    ["twitter:description", description],
    ["twitter:image", OG_IMAGE],
  ];
  og.forEach(([prop, value]) => {
    const isOg = prop.startsWith("og:");
    const attr = isOg ? "property" : "name";
    const pattern = new RegExp(`<meta ${attr}="${prop}"[^>]*>`);
    out = setTag(
      out,
      pattern,
      `<meta ${attr}="${prop}" content="${esc(value)}" />`
    );
  });
  return out;
}

function injectBody(html, bodyHtml) {
  return html.replace(
    /<div id="root">[\s\S]*?<\/div>/,
    `<div id="root">${bodyHtml}</div>`
  );
}

function writePage(routePath, headArgs, bodyHtml) {
  const head = buildHead(sourceHtml, headArgs);
  const page = injectBody(head, bodyHtml);
  const dir = path.join(BUILD_DIR, routePath.replace(/^\//, ""));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), page, "utf8");
  console.log(`[prerender] wrote ${routePath || "/"}`);
}

try {
  const articles = loadArticles();

  writePage(
    "/journal",
    {
      title: "The Journal | The Vibe Curator",
      description: ARCHIVE_DESCRIPTION,
      canonical: `${SITE_URL}/journal`,
    },
    renderToString(renderJournalArchiveBody(articles))
  );

  articles.forEach((article) => {
    writePage(
      `/journal/${article.slug}`,
      {
        title: article.seoTitle || `${article.title} | The Journal | The Vibe Curator`,
        description: article.seoDescription || article.excerpt,
        canonical: article.canonical,
      },
      renderToString(renderArticleBody(article))
    );
  });

  console.log(`[prerender] done — ${articles.length} article(s) + archive`);
} catch (err) {
  console.error("[prerender] FAILED:", err);
  process.exit(0); // never fail the production build
}
