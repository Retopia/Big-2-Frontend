import { useEffect } from "react";
import { canonicalUrl, PAGES } from "../seo";

function setAttribute(selector, attribute, value) {
  document.head.querySelector(selector)?.setAttribute(attribute, value);
}

/** Keep the head in step with client-side navigation. */
export function useSeo(pathname, titleOverride) {
  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    const page = PAGES[path];
    const title = titleOverride || page?.title || "Big 2 Live";
    const { description } = page || PAGES["/"];
    const url = canonicalUrl(path);

    document.title = title;
    setAttribute('meta[name="description"]', "content", description);
    setAttribute('meta[name="robots"]', "content", page ? "index, follow" : "noindex");
    setAttribute('link[rel="canonical"]', "href", url);
    setAttribute('meta[property="og:url"]', "content", url);
    for (const prefix of ['property="og:', 'name="twitter:']) {
      setAttribute(`meta[${prefix}title"]`, "content", title);
      setAttribute(`meta[${prefix}description"]`, "content", description);
    }
  }, [pathname, titleOverride]);
}
