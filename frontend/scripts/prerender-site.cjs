process.env.NODE_ENV = "production";

const fs = require("node:fs");
const path = require("node:path");
const { registerHooks } = require("node:module");
const { pathToFileURL } = require("node:url");

const src = path.resolve(__dirname, "../src");

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "./journalSources" && context.parentURL === pathToFileURL(path.join(src, "lib/journalData.js")).href) {
      return nextResolve(path.join(__dirname, "journalSources.cjs"), context);
    }
    const target = specifier.startsWith("@/") ? path.join(src, specifier.slice(2)) : specifier;
    return nextResolve(target, context);
  },
});

const babel = require("@babel/register");
(babel.default || babel)({
  presets: [
    [require.resolve("@babel/preset-env"), { targets: { node: "current" } }],
    [require.resolve("@babel/preset-react"), { runtime: "automatic" }],
  ],
  extensions: [".js", ".jsx"],
  only: [src],
  cache: false,
});

const React = require("react");
const { renderToString } = require("react-dom/server");
const { StaticRouter } = require("react-router-dom");
const App = require("../src/App").default;
const { SITE_URL } = require("../src/lib/journalData");
const { getPageMeta, metadataTags, publishedPaths } = require("../src/lib/pageMeta");

const output = path.resolve(process.argv[2] || path.join(__dirname, "../build"));
const template = fs.readFileSync(path.join(output, "index.html"), "utf8");
const preview = Boolean(process.env.CONTEXT && process.env.CONTEXT !== "production");

const escape = (value) => String(value).replace(/[&<>"']/g, (character) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]
);

function renderPage(route) {
  const meta = getPageMeta(route);
  if (preview) meta.robots = "noindex, nofollow";

  let html = template.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escape(meta.title)}</title>`);
  html = html.replace(/<link\b[^>]*\brel=["']?canonical(?:["'\s>])[^>]*>/i, "");
  // Match both CRA's minified output and the HTML template used for local validation.
  const managed = new Map(metadataTags(meta).map(([attribute, name, value]) => [`${attribute}:${name}`, value]));
  html = html.replace(/<meta\b[^>]*>/gi, (tag) => {
    const match = tag.match(/\s(name|property)=(?:"([^"]+)"|'([^']+)'|([^\s>]+))/i);
    return match && managed.has(`${match[1]}:${match[2] || match[3] || match[4]}`) ? "" : tag;
  });
  const tags = metadataTags(meta)
    .filter(([, , value]) => value)
    .map(([attribute, name, value]) => `<meta ${attribute}="${name}" content="${escape(value)}">`);
  if (meta.canonical) {
    tags.push(`<link rel="canonical" href="${escape(meta.canonical)}">`);
    const schema = JSON.stringify(meta.schema).replace(/</g, "\\u003c");
    tags.push(`<script type="application/ld+json" id="page-schema">${schema}</script>`);
  }
  if (route !== "/") {
    html = html.replace(/<link\b[^>]*href=["']?\/images\/hero-portrait\.webp["']?[^>]*>/i, "");
  }
  html = html.replace(/<\/head>/i, () => `${tags.join("\n")}\n</head>`);

  const root = /<div id=(?:"root"|'root'|root)>\s*<\/div>/;
  if (!root.test(html)) throw new Error("Missing empty app root in the build template");
  const body = renderToString(React.createElement(StaticRouter, { location: route },
    React.createElement(App)));
  return html.replace(root, () => `<div id="root">${body}</div>`);
}

if (new Set(publishedPaths).size !== publishedPaths.length) {
  throw new Error("Duplicate paths in the published route inventory");
}

for (const route of [...publishedPaths, "/404"]) {
  const file = path.join(output, route === "/" ? "index.html" : `${route.slice(1)}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, renderPage(route));
}

fs.writeFileSync(path.join(output, "sitemap.xml"), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...publishedPaths.map((route) => `  <url><loc>${escape(SITE_URL + route)}</loc></url>`),
  "</urlset>",
  "",
].join("\n"));

const aliases = [
  "/index.html / 301!",
  ...publishedPaths.filter((route) => route !== "/").flatMap((route) => [
    `${route}.html ${route} 301!`,
    `${route}/index.html ${route} 301!`,
  ]),
];
fs.appendFileSync(path.join(output, "_redirects"), `\n${aliases.join("\n")}\n`);

if (preview) {
  fs.appendFileSync(path.join(output, "_headers"), "\n/*\n  X-Robots-Tag: noindex, nofollow\n");
}
console.log(`[prerender] generated ${publishedPaths.length} public pages and a 404 page`);
