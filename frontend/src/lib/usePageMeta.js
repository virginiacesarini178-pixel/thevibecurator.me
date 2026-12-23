import { useEffect } from "react";
import { getPageMeta, metadataTags } from "./pageMeta";

export function usePageMeta(pathname) {
  useEffect(() => {
    const meta = getPageMeta(pathname);
    document.title = meta.title;

    for (const [attribute, name, content] of metadataTags(meta)) {
      // The preview indexing directive is deploy-wide and must survive navigation.
      let element = document.head.querySelector(`meta[${attribute}="${name}"]`);
      if (name === "robots" && element?.content === "noindex, nofollow") continue;
      if (!content) {
        element?.remove();
        continue;
      }
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.content = content;
    }

    let canonical = document.head.querySelector('link[rel="canonical"]');
    let schema = document.getElementById("page-schema");
    if (!meta.canonical) {
      canonical?.remove();
      schema?.remove();
      return;
    }
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = meta.canonical;
    if (!schema) {
      schema = document.createElement("script");
      schema.type = "application/ld+json";
      schema.id = "page-schema";
      document.head.appendChild(schema);
    }
    schema.textContent = JSON.stringify(meta.schema);
  }, [pathname]);
}
