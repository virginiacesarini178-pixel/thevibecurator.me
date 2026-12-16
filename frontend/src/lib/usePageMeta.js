import { useEffect } from "react";

const SITE_URL = "https://thevibecurator.me";
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

function upsert(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

// Sets document title + meta/OG/canonical for client-side (preview) renders.
// In production the prerendered HTML already carries these; this keeps the
// SPA correct when navigating client-side between routes.
export function usePageMeta({ title, description, canonical, ogType = "website" }) {
  useEffect(() => {
    const prevTitle = document.title;
    if (title) document.title = title;
    if (description) upsert("name", "description", description);
    if (canonical) {
      let link = document.head.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
      }
      link.setAttribute("href", canonical);
    }
    const og = [
      ["og:title", title],
      ["og:description", description],
      ["og:url", canonical],
      ["og:image", OG_IMAGE],
      ["og:type", ogType],
      ["twitter:card", "summary_large_image"],
      ["twitter:title", title],
      ["twitter:description", description],
      ["twitter:image", OG_IMAGE],
    ];
    og.forEach(([k, v]) => v && upsert(k.startsWith("og:") ? "property" : "name", k, v));
    return () => {
      document.title = prevTitle;
    };
  }, [title, description, canonical, ogType]);
}
