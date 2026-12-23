import { ARTICLES, SITE_URL } from "./journalData";
import { CONCEPTS } from "../data/concepts";

const BRAND = "The Vibe Curator";
const AUTHOR = "Virginia Cesarini";
const PERSON_ID = `${SITE_URL}/#virginia-cesarini`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const HOME_DESCRIPTION = "I design experiences people come back for. Virginia Cesarini is an independent Sensory Experience Designer for UK theatre, culture and physical spaces.";

const conceptDescriptions = {
  "the-bards-banquet": "An independent speculative concept exploring how a post-show sensory experience could extend the audience journey at a heritage theatre.",
  "wool-and-whispers": "An independent speculative concept exploring touch, atmosphere and the customer journey for a luxury knitwear experience.",
};
const conceptTopics = {
  "the-bards-banquet": "Post-show Theatre Experience Concept",
  "wool-and-whispers": "Sensory Retail Experience Concept",
};
const articleTopics = {
  "ready-to-listen": "The Lives of Others",
  "a-rather-miserable-afternoon-in-london": "Burberry at the V&A",
  "i-stayed-for-an-encore": "Freddie Mercury at the V&A",
};

const pages = [
  { path: "/", title: `Sensory Experience Design by ${AUTHOR} | ${BRAND}`, description: HOME_DESCRIPTION },
  { path: "/journal", title: `The Journal — Theatre, Culture & Sensory Experience | ${BRAND}`, description: "Virginia Cesarini’s observations on theatre, exhibitions, fashion and what it feels like to be an audience member or visitor." },
  { path: "/privacy-policy", title: `Privacy Policy | ${BRAND}`, description: "How The Vibe Curator handles enquiries, website data and privacy rights." },
  { path: "/cookie-policy", title: `Cookie Policy | ${BRAND}`, description: "Cookie and browser storage information for The Vibe Curator, including how external resources are loaded." },
  ...CONCEPTS.map((concept) => ({
    path: `/concepts/${concept.slug}`,
    title: conceptTopics[concept.slug] ? `${concept.title} — ${conceptTopics[concept.slug]} | ${BRAND}` : `${concept.title} | ${BRAND}`,
    description: conceptDescriptions[concept.slug] || concept.subtitle,
    concept,
  })),
  ...ARTICLES.map((article) => ({
    path: article.url,
    title: articleTopics[article.slug] ? `${article.title} — ${articleTopics[article.slug]} | The Journal` : article.seoTitle || `${article.title} | The Journal`,
    description: article.seoDescription || article.excerpt,
    article,
  })),
];

const pagesByPath = new Map(pages.map((page) => [page.path, page]));
export const publishedPaths = pages.map(({ path }) => path);

function routePath(pathname) {
  return pathname.replace(/\/+$/, "") || "/";
}

export function isPublishedPath(pathname) {
  return pagesByPath.has(routePath(pathname));
}

function structuredData(page, url) {
  const graph = [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: AUTHOR,
      jobTitle: "Sensory Experience Designer",
      url: `${SITE_URL}/#the-person`,
      sameAs: ["https://www.linkedin.com/in/thevibecurator"],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: BRAND,
      url: `${SITE_URL}/`,
      inLanguage: "en-GB",
      publisher: { "@id": PERSON_ID },
    },
  ];

  if (page.path === "/") {
    for (const name of ["The Vibe Audit", "The Vibe Blueprint", "Experience Design"]) {
      graph.push({
        "@type": "Service",
        name,
        url: `${SITE_URL}/#how-i-work`,
        provider: { "@id": PERSON_ID },
        areaServed: "United Kingdom",
      });
    }
  }
  if (page.article) {
    graph.push({
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      mainEntityOfPage: url,
      url,
      headline: page.article.title,
      description: page.description,
      author: page.article.author === AUTHOR ? { "@id": PERSON_ID } : { "@type": "Person", name: page.article.author },
      isPartOf: { "@id": WEBSITE_ID },
      inLanguage: "en-GB",
    }, {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "The Journal", item: `${SITE_URL}/journal` },
        { "@type": "ListItem", position: 2, name: page.article.title, item: url },
      ],
    });
  }
  if (page.concept) {
    graph.push({
      "@type": "CreativeWork",
      "@id": `${url}#concept`,
      name: page.concept.title,
      url,
      description: page.description,
      creativeWorkStatus: "Speculative concept",
      creator: { "@id": PERSON_ID },
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export function getPageMeta(pathname) {
  const page = pagesByPath.get(routePath(pathname));
  if (!page) {
    return { title: `Page not found | ${BRAND}`, robots: "noindex" };
  }
  const canonical = `${SITE_URL}${page.path}`;
  return {
    title: page.title,
    description: page.description,
    canonical,
    robots: "index, follow, max-image-preview:large, max-snippet:-1",
    ogType: page.article ? "article" : "website",
    ogImage: `${SITE_URL}/og-image.jpg`,
    schema: structuredData(page, canonical),
  };
}

export function metadataTags(meta) {
  return [
    ["name", "description", meta.description],
    ["name", "robots", meta.robots],
    ["property", "og:type", meta.ogType],
    ["property", "og:title", meta.canonical && meta.title],
    ["property", "og:description", meta.description],
    ["property", "og:url", meta.canonical],
    ["property", "og:image", meta.ogImage],
    ["name", "twitter:card", meta.canonical && "summary_large_image"],
    ["name", "twitter:title", meta.canonical && meta.title],
    ["name", "twitter:description", meta.description],
    ["name", "twitter:image", meta.ogImage],
  ];
}
