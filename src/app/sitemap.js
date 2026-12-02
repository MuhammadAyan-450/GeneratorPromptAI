import tools from "./data/tools";

const BASE = "https://www.generatorpromptai.com";

// Update this date only when the site content really changes.
// (Using `new Date()` makes every URL look "modified now" on every crawl,
//  and Google learns to ignore the lastmod field.)
const LAST_UPDATED = new Date("2026-12-01");

export default function sitemap() {
  const staticPages = [
    "",
    "/pages/all-tools",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
  ];

  // Built from data/tools.js so the sitemap never drifts from the real tool list.
  // /tools/ai-agent exists as a page but is not listed in tools.js, so add it explicitly.
  const toolPaths = Array.from(
    new Set([...tools.map((t) => t.path), "/tools/ai-agent"])
  );

  return [...staticPages, ...toolPaths].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: LAST_UPDATED,
  }));
}
