import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
}

export function SEO({ title, description, path = "/", ogImage = "/og-image.png" }: SEOProps) {
  const baseUrl = "https://dgm.cd";
  const fullTitle = title === "Accueil" 
    ? "Direction Générale de Migration - RDC | Site Officiel" 
    : `${title} | DGM - Direction Générale de Migration`;
  const fullUrl = `${baseUrl}${path}`;

  useEffect(() => {
    document.title = fullTitle;

    const updateMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? "property" : "name";
      let meta = document.querySelector(`meta[${attr}="${name}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attr, name);
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", content);
    };

    updateMeta("description", description);

    updateMeta("og:title", fullTitle, true);
    updateMeta("og:description", description, true);
    updateMeta("og:url", fullUrl, true);
    updateMeta("og:image", ogImage, true);

    updateMeta("twitter:title", fullTitle);
    updateMeta("twitter:description", description);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = fullUrl;
  }, [fullTitle, description, fullUrl, ogImage]);

  return null;
}
