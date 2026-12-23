import { marked } from "marked";
import { journalSources } from "./journalSources";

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

function parse(source) {
  const { data, content } = parseFrontmatter(source);
  return {
    ...data,
    html: marked.parse(content.trim()),
    url: `/journal/${data.slug}`,
    canonical: `${SITE_URL}/journal/${data.slug}`,
    sortId: parseInt(data.id, 10) || 0,
  };
}

export const ARTICLES = journalSources
  .map(parse)
  .filter((a) => a.status === "published")
  .sort((a, b) => a.sortId - b.sortId);

export const getArticleBySlug = (slug) =>
  ARTICLES.find((a) => a.slug === slug) || null;

export { SITE_URL };
