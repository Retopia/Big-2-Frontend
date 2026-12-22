// Runs after `vite build`. Writes one HTML file per page with its own title, description
// and canonical link, plus the sitemap. nginx serves /rules from rules.html.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { canonicalUrl, PAGES } from "../src/seo.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const { render } = await import(pathToFileURL(join(root, "dist-ssr/prerender.js")));
const template = readFileSync(join(dist, "index.html"), "utf8");

// index.html is also what nginx serves for app-only URLs such as /room/x. Without this
// the home page would flash up there before the app starts.
const CLEAR_UNLESS_HOME =
  '<script>if (location.pathname !== "/") document.getElementById("root").textContent = ""</script>';

const escapeHtml = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function replaceOnce(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`index.html is missing ${pattern}`);
  return html.replace(pattern, () => replacement);
}

for (const [path, { title, description }] of Object.entries(PAGES)) {
  const t = escapeHtml(title);
  const d = escapeHtml(description);
  const url = canonicalUrl(path);
  let html = template;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${t}</title>`);
  html = replaceOnce(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${d}" />`);
  html = replaceOnce(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  html = replaceOnce(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  html = replaceOnce(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${t}" />`);
  html = replaceOnce(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${d}" />`);
  html = replaceOnce(html, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${t}" />`);
  html = replaceOnce(html, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${d}" />`);
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${render(path)}</div>${path === "/" ? CLEAR_UNLESS_HOME : ""}`);

  const file = join(dist, path === "/" ? "index.html" : `${path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

const urls = Object.entries(PAGES)
  .map(([path, { priority }]) => `  <url>\n    <loc>${canonicalUrl(path)}</loc>\n    <priority>${priority}</priority>\n  </url>`)
  .join("\n");
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
rmSync(join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`Prerendered ${Object.keys(PAGES).length} pages and the sitemap.`);
