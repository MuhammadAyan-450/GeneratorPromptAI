"use client";

import { useState, memo, useEffect } from "react";

import Link from "next/link";
import {
  Search,
  Sparkles,
  ArrowRight,
  Zap,
  TrendingUp,
  Clock,
  Star,
  ChevronDown,
  Shield,
  Globe,
  Code,
  Image,
  FileText,
  Calculator,
  Palette,
  Terminal,
  ArrowUpRight,
  CheckCircle2,
  Users,
  Tool,
  Layout,
  Lock,
  Wifi,
  Type,
  Hash,
  BarChart3,
  DollarSign,
  Eye,
  Timer,
  Copy,
  Smile,
  Scissors,
  FileCode2,
  ShieldCheck,
  Mail,
  Globe2,
  RotateCcw,
  BookOpen,
  Cpu,
  Smartphone,
  Lightbulb,
  Target,
  Award,
  Heart,
  MessageSquare,
  Share2,
} from "lucide-react";
import Script from "next/script";
import tools, { toolCategories } from "../app/data/tools";

// ─── TOOLS DATA ───────────────────────────────────────────────────────────────
const toolsData = [
  {
    slug: "ad-revenue-calculator",
    name: "Ad Revenue Calculator",
    desc: "Estimate website ad income from pageviews, RPM, and CPM.",
    cat: "Calculators",
    emoji: "💰",
  },
  {
    slug: "adsense-revenue-calculator",
    name: "AdSense Revenue Calculator",
    desc: "Calculate Google AdSense earnings based on impressions, CTR, and CPC.",
    cat: "Calculators",
    emoji: "💵",
  },
  {
    slug: "age-calculator",
    name: "Age Calculator",
    desc: "Calculate exact age in years, months, and days from your date of birth.",
    cat: "Calculators",
    emoji: "🎂",
  },
  {
    slug: "ai-agent",
    name: "ChatGPT Prompt Generator",
    desc: "Build powerful AI prompts for ChatGPT with custom tone and role.",
    cat: "AI Tools",
    emoji: "🤖",
  },
  {
    slug: "base64-encode",
    name: "Base64 Encode & Decode",
    desc: "Encode text to Base64 or decode Base64 strings instantly.",
    cat: "Developer",
    emoji: "🔐",
  },
  {
    slug: "case-converter",
    name: "Case Converter",
    desc: "Convert text to uppercase, lowercase, title case, and sentence case.",
    cat: "Text Tools",
    emoji: "🔤",
  },
  {
    slug: "chatgpt-prompt-generator",
    name: "ChatGPT Prompt Builder",
    desc: "Create structured, high-quality prompts for ChatGPT.",
    cat: "AI Tools",
    emoji: "✨",
  },
  {
    slug: "claude-prompt-generator",
    name: "Claude Prompt Generator",
    desc: "Generate optimized prompts specifically tuned for Claude AI.",
    cat: "AI Tools",
    emoji: "🧠",
  },
  {
    slug: "cpc-calculator",
    name: "CPC Calculator",
    desc: "Calculate Cost Per Click from total ad spend and clicks.",
    cat: "Calculators",
    emoji: "🖱️",
  },
  {
    slug: "cpm-calculator",
    name: "CPM Calculator",
    desc: "Calculate Cost Per Mille (thousand impressions) for ads.",
    cat: "Calculators",
    emoji: "📊",
  },
  {
    slug: "currency-converter",
    name: "Currency Converter",
    desc: "Convert between 50+ world currencies with live exchange rates.",
    cat: "Calculators",
    emoji: "💱",
  },
  {
    slug: "ebay-charges-calculator",
    name: "eBay Charges Calculator",
    desc: "Calculate eBay final value fees and net profit.",
    cat: "Calculators",
    emoji: "🛒",
  },
  {
    slug: "email-validator",
    name: "Email Validator",
    desc: "Verify if an email address is valid and detect disposable emails.",
    cat: "SEO & Web",
    emoji: "📧",
  },
  {
    slug: "emoji-picker",
    name: "Emoji Picker",
    desc: "Browse and copy 3000+ emojis for social media and messages.",
    cat: "Text Tools",
    emoji: "😀",
  },
  {
    slug: "excel-formula-beautifier",
    name: "Excel Formula Beautifier",
    desc: "Format messy Excel formulas into readable code.",
    cat: "Developer",
    emoji: "📈",
  },
  {
    slug: "fake-data-generator",
    name: "Fake Data Generator",
    desc: "Generate realistic names, emails, and addresses for testing.",
    cat: "Developer",
    emoji: "🧪",
  },
  {
    slug: "hashtag-generator",
    name: "Hashtag Generator",
    desc: "Generate trending hashtags for Instagram, TikTok, and Twitter.",
    cat: "Text Tools",
    emoji: "#️⃣",
  },
  {
    slug: "image-compressor",
    name: "Image Compressor",
    desc: "Compress PNG, JPG, WebP images without losing quality.",
    cat: "Image Tools",
    emoji: "🖼️",
  },
  {
    slug: "image-converter",
    name: "Image Converter",
    desc: "Convert images between PNG, JPG, WebP, GIF formats instantly.",
    cat: "Image Tools",
    emoji: "🔄",
  },
  {
    slug: "image-cropper",
    name: "Image Cropper",
    desc: "Crop images to custom dimensions and aspect ratios.",
    cat: "Image Tools",
    emoji: "✂️",
  },
  {
    slug: "image-resizer",
    name: "Image Resizer",
    desc: "Resize images to exact pixel dimensions for web and social.",
    cat: "Image Tools",
    emoji: "📐",
  },
  {
    slug: "image-to-text",
    name: "Image to Text (OCR)",
    desc: "Extract text from images using OCR technology.",
    cat: "Image Tools",
    emoji: "📝",
  },
  {
    slug: "json-formatter",
    name: "JSON Formatter & Validator",
    desc: "Format, validate, minify, and beautify JSON data.",
    cat: "Developer",
    emoji: "📋",
  },
  {
    slug: "json-validator",
    name: "JSON Validator",
    desc: "Validate JSON syntax and find errors with line numbers.",
    cat: "Developer",
    emoji: "✅",
  },
  {
    slug: "lorem-ipsum-generator",
    name: "Lorem Ipsum Generator",
    desc: "Generate placeholder text in paragraphs or words.",
    cat: "Text Tools",
    emoji: "📄",
  },
  {
    slug: "midjourney-prompt-generator",
    name: "Midjourney Prompt Builder",
    desc: "Build detailed Midjourney prompts with style parameters.",
    cat: "AI Tools",
    emoji: "🎨",
  },
  {
    slug: "password-generator",
    name: "Password Generator",
    desc: "Generate strong, secure passwords with custom options.",
    cat: "Security",
    emoji: "🔒",
  },
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    desc: "Calculate percentage change, increase, and decrease easily.",
    cat: "Calculators",
    emoji: "%",
  },
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    desc: "Create QR codes for URLs, text, WiFi, and contacts.",
    cat: "Image Tools",
    emoji: "📱",
  },
  {
    slug: "remove-duplicate-lines",
    name: "Remove Duplicate Lines",
    desc: "Remove duplicate lines from text lists instantly.",
    cat: "Text Tools",
    emoji: "🧹",
  },
  {
    slug: "sitemap-generator",
    name: "XML Sitemap Generator",
    desc: "Generate XML sitemaps for Google Search Console.",
    cat: "SEO & Web",
    emoji: "🗺️",
  },
  {
    slug: "time-zone-converter",
    name: "Time Zone Converter",
    desc: "Convert time between 100+ time zones worldwide.",
    cat: "Utilities",
    emoji: "🌍",
  },
  {
    slug: "unix-timestamp",
    name: "Unix Timestamp Converter",
    desc: "Convert Unix timestamps to human-readable dates.",
    cat: "Developer",
    emoji: "⏱️",
  },
  {
    slug: "uppercase-to-lowercase",
    name: "Uppercase to Lowercase",
    desc: "Quickly convert UPPERCASE text to lowercase.",
    cat: "Text Tools",
    emoji: "🔠",
  },
  {
    slug: "url-encoder",
    name: "URL Encoder & Decoder",
    desc: "Encode or decode URLs with special characters.",
    cat: "Developer",
    emoji: "🔗",
  },
  {
    slug: "uuid-generator",
    name: "UUID Generator",
    desc: "Generate random UUID v4 identifiers for databases.",
    cat: "Developer",
    emoji: "🆔",
  },
  {
    slug: "word-counter",
    name: "Word Counter",
    desc: "Count words, characters, sentences, and reading time.",
    cat: "Text Tools",
    emoji: "📝",
  },
  {
    slug: "youtube-ad-revenue-calculator",
    name: "YouTube Ad Revenue Calculator",
    desc: "Estimate YouTube earnings from views and CPM.",
    cat: "Calculators",
    emoji: "▶️",
  },
  {
    slug: "youtube-script-prompt-generator",
    name: "YouTube Script Prompt Generator",
    desc: "Generate engaging YouTube video script prompts.",
    cat: "AI Tools",
    emoji: "🎬",
  },
  {
    slug: "markdown-to-html",
    name: "Markdown to HTML",
    desc: "Convert Markdown syntax to clean HTML code.",
    cat: "Developer",
    emoji: "📝",
  },
  {
    slug: "serp-snippet-preview",
    name: "SERP Snippet Preview",
    desc: "Preview how your page looks in Google search results.",
    cat: "SEO & Web",
    emoji: "🔍",
  },
];

// ─── FAQ DATA (Expanded for Content) ─────────────────────────────────────────
const faqItems = [
  {
    q: "Are these online tools really free to use?",
    a: "Yes, every single tool on our platform is 100% free. We do not charge any subscription fees, hidden costs, or require credit cards. Our goal is to provide accessible utilities for everyone, from students to professional developers.",
  },
  {
    q: "Is my data safe when I use these browser-based tools?",
    a: "Absolutely. Most of our tools (like JSON Formatter, Image Compressor, and Password Generator) run entirely in your web browser using JavaScript. This means your files and data never leave your computer or get uploaded to any server, ensuring maximum privacy and security.",
  },
  {
    q: "Do I need to create an account or sign up?",
    a: "No signup is required. You can open any tool and start using it immediately. We believe in removing friction so you can get your work done quickly without managing another password or email verification.",
  },
  {
    q: "Can I use these tools on mobile devices?",
    a: "Yes, our entire platform is fully responsive and optimized for mobile phones, tablets, and desktops. Whether you are on an iPhone, Android, iPad, or Windows PC, the tools will work perfectly.",
  },
  {
    q: "How often are new tools added to the platform?",
    a: "We regularly update our library with new utilities based on user feedback and trending needs. Recently, we added new calculators, text utilities and SEO helpers. Check our 'New Tools' section to see the latest additions.",
  },
  {
    q: "What kinds of tools can I find here?",
    a: "GeneratorPromptAI is a collection of free utilities in several categories: image tools (compressor, resizer, cropper, converter), text tools (word counter, case converter, duplicate line remover), developer tools (JSON formatter, Base64, UUID, URL encoder), calculators (percentage, age, profit margin, CPM and CPC), SEO helpers, and a few AI prompt builders.",
  },
  {
    q: "Can I use these tools offline?",
    a: "Yes! Since most of our tools run locally in your browser, they continue to work even without an internet connection after the initial page load. This is especially useful for travelers or those with limited connectivity.",
  },
  {
    q: "Are the results from your calculators accurate?",
    a: "Our calculators use industry-standard formulas and are regularly tested for accuracy. However, for financial or legal decisions, we recommend consulting a professional as results may vary based on specific circumstances.",
  },
];

// ─── COMPONENTS ───────────────────────────────────────────────────────────────
const ToolCard = memo(({ tool, index, variant = "popular" }) => {
  if (variant === "latest") {
    return (
      <Link
        href={`/tools/${tool.slug}`}
        className="group relative bg-white border border-gray-200/80 rounded-2xl p-6 shadow-sm hover:shadow-2xl hover:border-emerald-300 transition-all duration-500 hover:-translate-y-2"
      >
        <div className="absolute top-3 right-3">
          <span className="bg-gradient-to-r from-emerald-500 to-green-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md shadow-emerald-200/60">
            NEW
          </span>
        </div>
        <div className="text-3xl mb-3">{tool.emoji}</div>
        <h3 className="font-semibold text-[15px] text-gray-900 group-hover:text-emerald-700 mb-2 pr-14 transition-colors duration-300 tracking-tight">
          {tool.name}
        </h3>
        <p className="text-gray-500 text-[13px] leading-relaxed line-clamp-2 mb-5">
          {tool.desc}
        </p>
        <div className="text-emerald-600 font-semibold text-[13px] inline-flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
          Try Free <ArrowRight size={14} />
        </div>
      </Link>
    );
  }
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group relative bg-white border border-gray-200/80 rounded-2xl p-6 shadow-sm hover:shadow-2xl hover:border-indigo-300 transition-all duration-500 flex flex-col overflow-hidden hover:-translate-y-2"
    >
      {index < 3 && (
        <div className="absolute top-3 right-3 bg-gradient-to-r from-amber-400 to-orange-400 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-md shadow-orange-200/60">
          #{index + 1}
        </div>
      )}
      <div className="text-3xl mb-3">{tool.emoji}</div>
      <h3 className="font-semibold text-[15px] text-gray-900 group-hover:text-indigo-700 transition-colors duration-300 mb-2 pr-10 tracking-tight">
        {tool.name}
      </h3>
      <p className="text-gray-500 text-[13px] leading-relaxed flex-grow line-clamp-2">
        {tool.desc}
      </p>
      <div className="mt-auto pt-4 text-indigo-600 font-semibold text-[13px] inline-flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
        Use Free <ArrowRight size={14} />
      </div>
    </Link>
  );
});
ToolCard.displayName = "ToolCard";

const HeroAnimation = memo(() => (
  <div
    className="relative w-44 h-44 mx-auto mb-8 select-none pointer-events-none"
    aria-hidden="true"
  >
    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 opacity-10 animate-ping" />
    <div
      className="absolute inset-5 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 opacity-20 animate-pulse"
      style={{ animationDuration: "2s" }}
    />
    <div className="absolute inset-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 shadow-2xl flex items-center justify-center">
      <Sparkles size={44} className="text-white drop-shadow-lg" />
    </div>
    <div
      className="absolute inset-0 animate-spin"
      style={{ animationDuration: "8s" }}
    >
      <div className="absolute top-0 left-1/2 w-2.5 h-2.5 bg-indigo-400 rounded-full -translate-x-1/2 shadow-md" />
      <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-purple-400 rounded-full -translate-x-1/2 shadow-md" />
    </div>
    <div
      className="absolute inset-0 animate-spin"
      style={{ animationDuration: "12s", animationDirection: "reverse" }}
    >
      <div className="absolute top-1/2 left-0 w-2 h-2 bg-pink-400 rounded-full -translate-y-1/2 shadow-md" />
      <div className="absolute top-1/2 right-0 w-2.5 h-2.5 bg-cyan-400 rounded-full -translate-y-1/2 shadow-md" />
    </div>
  </div>
));
HeroAnimation.displayName = "HeroAnimation";

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function HomeContent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const filteredTools = searchTerm.trim()
    ? toolsData.filter(
        (tool) =>
          tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tool.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tool.cat.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : [];

  const popularTools = toolsData.slice(0, 8);
  const latestTools = toolsData.slice(-6).reverse();

  return (
    <div className="bg-gray-50/40 min-h-screen flex flex-col">
      {/* ════════════════ HERO ════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50/70 to-purple-50/40 pt-16 pb-20 md:pt-20 md:pb-36">
        <div className="absolute -left-20 top-10 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20 pointer-events-none" />
        <div className="absolute right-10 bottom-20 w-80 h-80 bg-purple-200 rounded-full blur-3xl opacity-20 pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-5 text-center">
          <HeroAnimation />
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/80 backdrop-blur-md border border-indigo-200/50 rounded-full text-[13px] font-medium text-indigo-700 mb-8 shadow-lg shadow-indigo-100/50 tracking-wide">
            <Sparkles size={15} className="text-indigo-500" />
            Free Online Tools — Calculators, Image, Text & Developer Utilities
          </div>
          <h1 className="speakable-hero text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold text-gray-900 tracking-tight leading-[1.08] mb-7">
            Free Online Tools <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              for Everyday Tasks
            </span>
          </h1>
          <p className="speakable-intro text-[clamp(1.05rem,2vw,1.3rem)] text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed font-normal">
            Format JSON, compress images, count words, generate QR codes, run
            quick calculations and more. Every tool is free, needs no signup,
            and works right in your browser.{" "}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <Link
              href="/tools/json-formatter"
              className="group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-9 py-4 rounded-2xl font-semibold text-[15px] shadow-2xl shadow-indigo-300/40 transition-all duration-300 hover:-translate-y-1 tracking-wide"
            >
              <Zap size={19} /> Try JSON Formatter{" "}
              <ArrowRight
                size={17}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </Link>
            <Link
              href="/pages/all-tools"
              className="group inline-flex items-center justify-center gap-3 bg-white/95 border-2 border-gray-200 hover:border-indigo-400 text-gray-800 hover:text-indigo-700 px-9 py-4 rounded-2xl font-semibold text-[15px] shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 tracking-wide"
            >
              Browse All {tools.length} Tools{" "}
              <ArrowRight
                size={17}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3 text-[13px] text-gray-600 tracking-wide">
            {[
              { dot: "bg-emerald-500", label: "100% Free Forever" },
              { dot: "bg-blue-500", label: "No Login Required" },
              { dot: "bg-purple-500", label: "Browser-Based — No Install" },
              {
                dot: "bg-orange-500",
                label: `${tools.length} Tools Available`,
              },
            ].map((b) => (
              <div key={b.label} className="flex items-center gap-2">
                <div className={`w-1.5 h-1.5 ${b.dot} rounded-full`} />
                <span className="font-medium">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ════════════════ SEARCH ════════════════ */}
      <section className="py-16 md:py-20 px-5 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold text-gray-900 mb-3 tracking-tight">
            Search Free Online Tools Instantly
          </h2>
          <p className="text-[15px] text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed tracking-wide">
            Find JSON formatter, image compressor, base64 converter, QR code
            maker, and more
          </p>
          <div className="relative max-w-3xl mx-auto">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Try 'JSON formatter', 'image compressor', 'password generator'..."
              className="w-full px-7 py-5 pl-16 text-[16px] bg-white border-2 border-gray-200 rounded-2xl shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-400 transition-all duration-300 tracking-wide"
              aria-label="Search free online tools"
            />
            <Search
              size={22}
              className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
          </div>
          {!searchTerm.trim() && (
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              {[
                "JSON Formatter",
                "Image Compressor",
                "Word Counter",
                "QR Code",
                "Password Generator",
                "AdSense Calculator",
              ].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSearchTerm(tag)}
                  className="px-4 py-2 bg-gray-100 hover:bg-indigo-100 text-gray-600 hover:text-indigo-700 text-[13px] font-medium rounded-full transition-colors duration-200 tracking-wide"
                >
                  {tag}
                </button>
              ))}
            </div>
          )}
          {searchTerm.trim() && (
            <div className="mt-14">
              <div className="flex items-center justify-center gap-3 mb-8">
                <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                  {filteredTools.length} result
                  {filteredTools.length !== 1 ? "s" : ""}
                </h3>
                <span className="text-gray-400 text-[15px]">for</span>
                <span className="px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full font-semibold text-[13px] tracking-wide">
                  &quot;{searchTerm}&quot;
                </span>
              </div>
              {filteredTools.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredTools.slice(0, 6).map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/tools/${tool.slug}`}
                      className="group bg-white border border-gray-200/80 rounded-2xl p-6 shadow-sm hover:shadow-2xl hover:border-indigo-300 hover:-translate-y-1.5 transition-all duration-500"
                    >
                      <div className="flex items-start gap-4">
                        <span className="text-3xl flex-shrink-0">
                          {tool.emoji}
                        </span>
                        <div className="min-w-0">
                          <h4 className="font-semibold text-gray-900 group-hover:text-indigo-700 transition-colors mb-1 truncate text-[15px] tracking-tight">
                            {tool.name}
                          </h4>
                          <p className="text-gray-500 text-[13px] line-clamp-2 mb-3 leading-relaxed">
                            {tool.desc}
                          </p>
                          <span className="text-indigo-600 font-semibold text-[13px] inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all tracking-wide">
                            Open Free <ArrowRight size={13} />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="bg-gray-50 rounded-2xl p-12 border border-gray-200">
                  <p className="text-gray-500 text-[16px] mb-2 font-medium">
                    No matching tools found
                  </p>
                  <p className="text-gray-400 text-[14px]">
                    Try different keywords or{" "}
                    <button
                      onClick={() => setSearchTerm("")}
                      className="text-indigo-600 hover:underline font-semibold"
                    >
                      browse all {tools.length} tools
                    </button>
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ════════════════ POPULAR TOOLS ════════════════ */}
      <section className="py-16 md:py-20 px-5 bg-gray-50/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 text-orange-700 rounded-full font-medium text-[13px] mb-4 tracking-wide">
              <TrendingUp size={14} /> Popular Tools
            </div>
            <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold text-gray-900 mb-3 tracking-tight">
              Popular Free Online Tools
            </h2>
            <p className="text-[15px] text-gray-500 max-w-2xl mx-auto leading-relaxed tracking-wide">
              Format JSON, compress images, generate QR
              codes, and more
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {popularTools.map((tool, index) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                index={index}
                variant="popular"
              />
            ))}
          </div>
          <div className="text-center mt-14">
            <Link
              href="/pages/all-tools"
              className="group inline-flex items-center gap-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-10 py-4 rounded-2xl font-semibold text-[15px] shadow-2xl hover:shadow-indigo-300/50 transition-all duration-300 hover:-translate-y-1 tracking-wide"
            >
              View All {tools.length} Free Tools{" "}
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1.5 transition-transform"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════ LATEST TOOLS ════════════════ */}
      <section className="py-16 md:py-20 px-5 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full font-medium text-[13px] mb-4 tracking-wide">
              <Clock size={14} /> Recently Added
            </div>
            <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold text-gray-900 mb-3 tracking-tight">
              Newest Browser Based Tools on GeneratorPromptAI
            </h2>
            <p className="text-[15px] text-gray-500 max-w-2xl mx-auto leading-relaxed tracking-wide">
              Fresh additions built from real user requests
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {latestTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} variant="latest" />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ HOW IT WORKS (CONTENT HEAVY) ════════════════ */}
      <section className="py-16 md:py-20 px-5 bg-gray-50/40 border-b border-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold text-gray-900 mb-4 tracking-tight">
              How Our Browser Based Tools Work
            </h2>
            <p className="text-[16px] text-gray-600 leading-relaxed">
              Rather than using standard web services that upload your data to a
              remote server for processing, our collection of tools makes use of
              cutting-edge <strong>client-side technologies</strong>. This means that everything
              is done inside your browser.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: <Shield size={22} className="text-indigo-600" />,
                title: "Everything Runs in Your Browser",
                desc: "Tools like the JSON Formatter, Image Compressor, and Password Generator use JavaScript running locally on your device. Your files and text never get uploaded to a server, which means faster results and stronger privacy by default.",
              },
              {
                icon: <Zap size={22} className="text-amber-500" />,
                title: "No Waiting on Uploads or Queues",
                desc: "Because processing happens on your machine, there's no upload step, no server queue, and no wait time for large files. You paste, drop, or type — and the result appears instantly.",
              },
              {
                icon: <Lock size={22} className="text-emerald-600" />,
                title: "Nothing Is Stored or Logged",
                desc: "Since your data never leaves your device, there's nothing for us to store, log, or accidentally expose. Refresh the page and everything you entered is gone — that's by design, not a limitation.",
              },
              {
                icon: <Wifi size={22} className="text-violet-600" />,
                title: "Most Tools Work Offline Too",
                desc: "After a tool's page has loaded once, many of them keep working even without an internet connection, since the JavaScript doing the work is already sitting in your browser.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="mb-3">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 text-[15px] mb-2 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-[13px] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ FAQ ════════════════ */}
      <section className="py-16 md:py-20 px-5 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold text-gray-900 mb-3 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-[15px] text-gray-500 tracking-wide">
              Everything you need to know before using GeneratorPromptAI
            </p>
          </div>
          <div className="space-y-3">
            {faqItems.map((item, i) => (
              <div
                key={i}
                className="border-2 border-gray-100 rounded-2xl overflow-hidden hover:border-indigo-200 transition-colors duration-300"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                  aria-expanded={openFaq === i}
                >
                  <h3 className="text-[15px] font-semibold text-gray-900 pr-4 tracking-tight">
                    {item.q}
                  </h3>
                  <ChevronDown
                    size={20}
                    className={`text-indigo-500 flex-shrink-0 transition-transform duration-300 ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === i
                      ? "max-h-[500px] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-5 pb-5 text-gray-600 text-[14px] leading-relaxed">
                    {item.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ FINAL CTA ════════════════ */}
      <section className="py-16 md:py-20 px-5 bg-gradient-to-br from-indigo-50 via-purple-50/60 to-pink-50/40">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-[clamp(1.75rem,4vw,2.25rem)] font-extrabold text-gray-900 mb-4 tracking-tight">
            Ready to Try a Free Tool?
          </h2>
          <p className="text-[15px] text-gray-600 mb-8 leading-relaxed">
            No signup, no downloads, no hidden costs — just open a tool and get
            to work.
          </p>
          <Link
            href="/pages/all-tools"
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-9 py-4 rounded-2xl font-semibold text-[15px] shadow-2xl shadow-indigo-300/40 transition-all duration-300 hover:-translate-y-1 tracking-wide"
          >
            Browse All {tools.length} Tools
            <ArrowRight
              size={17}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
