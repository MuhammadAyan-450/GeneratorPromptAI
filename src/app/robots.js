export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // API routes power the AI tools; they are not pages and should not be crawled.
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://www.generatorpromptai.com/sitemap.xml",
  };
}
