import { ImageResponse } from "next/og";
import tools from "../../data/tools";

// Serves /og/<slug>.png for every page (tools, about, contact, ...).
// This replaces the missing static images in /public/og/.

const SPECIAL = {
  home: { title: "Free Online Tools", sub: "Calculators, image, text & developer utilities" },
  about: { title: "About GeneratorPromptAI", sub: "Free online tools, built in Karachi" },
  contact: { title: "Contact Us", sub: "Support, feedback and tool requests" },
  "privacy-policy": { title: "Privacy Policy", sub: "How we handle your data" },
  "terms-of-service": { title: "Terms of Service", sub: "Rules for using our free tools" },
  "all-tools": { title: "All Free Online Tools", sub: "Browse every tool in one place" },
};

function humanize(slug) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function resolve(slug) {
  if (SPECIAL[slug]) return SPECIAL[slug];
  const tool = tools.find((t) => t.path === `/tools/${slug}`);
  if (tool) return { title: tool.name, sub: "Free online tool · No signup · Runs in your browser" };
  return { title: humanize(slug), sub: "Free online tool · No signup · Runs in your browser" };
}

export async function GET(_request, { params }) {
  const { slug: raw } = await params;
  const slug = decodeURIComponent(raw).replace(/\.(png|jpg|jpeg)$/i, "").slice(0, 80);
  const { title, sub } = resolve(slug);
  const size = title.length > 34 ? 64 : 80;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px",
          color: "white",
          background: "linear-gradient(135deg, #4338ca 0%, #7c3aed 60%, #db2777 100%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700, opacity: 0.95 }}>
          GeneratorPromptAI
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: size, fontWeight: 800, lineHeight: 1.1 }}>
            {title}
          </div>
          <div style={{ display: "flex", fontSize: 32, marginTop: 24, opacity: 0.9 }}>{sub}</div>
        </div>
        <div style={{ display: "flex", fontSize: 28, opacity: 0.85 }}>www.generatorpromptai.com</div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800, immutable" },
    }
  );
}
