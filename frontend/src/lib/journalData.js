// Browser-safe Markdown loader for Journal articles (no Node polyfills).
// Parses a simple YAML-ish frontmatter block (single-line `key: "value"`
// pairs) plus a Markdown body. This covers the Journal content format; the
// build-time prerender uses gray-matter on the same files.

import { marked } from "marked";

marked.setOptions({ gfm: true, breaks: false });

const SITE_URL = "https://thevibecurator.me";

function parseFrontmatter(raw) {
  const text = typeof raw === "string" ? raw : raw.default || "";
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, content: text };
  const data = {};
  match[1].split(/\r?\n/).forEach((line) => {
    const m = line.match(/^([A-Za-z_][\w]*)\s*:\s*(.*)$/);
    if (!m) return;
    let value = m[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[m[1]] = value;
  });
  return { data, content: match[2] };
}

const context = require.context("../content/journal", false, /\.md$/);

function parse(key) {
  const { data, content } = parseFrontmatter(context(key));
  return {
    ...data,
    html: marked.parse(content.trim()),
    url: `/journal/${data.slug}`,
    canonical: `${SITE_URL}/journal/${data.slug}`,
    sortId: parseInt(data.id, 10) || 0,
  };
}

export const ARTICLES = context
  .keys()
  .sort()
  .map(parse)
  .filter((a) => a.status === "published")
  .sort((a, b) => a.sortId - b.sortId);

export const getArticleBySlug = (slug) =>
  ARTICLES.find((a) => a.slug === slug) || null;

export { SITE_URL };
