import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const SITE_NAME = "PadKingoo";
export const DEFAULT_TITLE = "PadKingoo – Herbal Sanitary Pads & Period Care";
export const DEFAULT_DESCRIPTION =
  "PadKingoo – India's herbal-inspired period care. Neem, aloe vera, lavender, rose & mint flavoured sanitary pads, menstrual cups, panty liners and period underwear. Coming soon.";
export const DEFAULT_IMAGE = "/og-image.jpg";

// Absolute site URL: VITE_SITE_URL in .env, otherwise the current domain
export const siteUrl = () =>
  (import.meta.env.VITE_SITE_URL || (typeof window !== "undefined" ? window.location.origin : "")).replace(/\/$/, "");

export const absoluteUrl = (src = "") => {
  if (!src) return "";
  if (/^https?:\/\//i.test(src)) return src;
  return `${siteUrl()}${src.startsWith("/") ? "" : "/"}${src}`;
};

const upsertMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (content == null || content === "") {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const upsertLink = (rel, href) => {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

/**
 * Per-page SEO: title, description, canonical, Open Graph / Twitter tags,
 * robots and JSON-LD structured data. Renders nothing.
 */
export default function Seo({
  title,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_IMAGE,
  type = "website",
  noindex = false,
  jsonLd,
}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;
    const url = `${siteUrl()}${pathname === "/" ? "/" : pathname.replace(/\/$/, "")}`;
    const img = absoluteUrl(image || DEFAULT_IMAGE);
    const desc = (description || DEFAULT_DESCRIPTION).replace(/\s+/g, " ").trim().slice(0, 300);

    document.title = fullTitle;
    upsertMeta("name", "description", desc);
    upsertMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large");
    upsertLink("canonical", url);

    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", desc);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", img);
    upsertMeta("property", "og:locale", "en_IN");

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", desc);
    upsertMeta("name", "twitter:image", img);

    // Structured data
    document.head.querySelectorAll('script[data-seo="jsonld"]').forEach((s) => s.remove());
    const blocks = (Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : []).filter(Boolean);
    blocks.forEach((data) => {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.dataset.seo = "jsonld";
      s.textContent = JSON.stringify(data);
      document.head.appendChild(s);
    });
  }, [title, description, image, type, noindex, jsonLd, pathname]);

  return null;
}

// ─── Structured-data helpers ────────────────────────────────────────────────
export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: siteUrl() + "/",
  logo: absoluteUrl("/logo-512.png"),
  description: DEFAULT_DESCRIPTION,
  email: "hello@padkingoo.com",
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: siteUrl() + "/",
});

export const breadcrumbLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: absoluteUrl(it.path),
  })),
});
