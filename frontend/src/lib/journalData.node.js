const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");
const { marked } = require("marked");

const CONTENT_DIR = path.join(__dirname, "..", "content", "journal");

const SITE_URL = "https://thevibecurator.me";

marked.setOptions({ gfm: true, breaks: false });

function parseArticleFile(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const html = marked.parse(content.trim());
  return { meta: data, html };
}

function loadArticles() {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort();
  return files
    .map((file) => {
      const { meta, html } = parseArticleFile(path.join(CONTENT_DIR, file));
      return {
        ...meta,
        html,
        url: `/journal/${meta.slug}`,
        canonical: `${SITE_URL}/journal/${meta.slug}`,
        sortId: parseInt(meta.id, 10) || 0,
      };
    })
    .filter((a) => a.status === "published")
    .sort((a, b) => a.sortId - b.sortId);
}

module.exports = { loadArticles, SITE_URL };
