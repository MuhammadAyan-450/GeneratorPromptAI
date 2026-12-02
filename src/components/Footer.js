"use client";

import Link from "next/link";
import {
  Sparkles,
  Mail,
  ArrowUp,
  ExternalLink,
  Heart,
  Globe,
} from "lucide-react";
import tools, { toolCategories } from "../app/data/tools";

// ── Custom Social Icons ──

const RedditIcon = ({ size = 16, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <circle cx="8.5" cy="10.5" r="1.5" />
    <circle cx="15.5" cy="10.5" r="1.5" />
    <path d="M8 16c1 1.5 2.5 2 4 2s3-.5 4-2" />
    <path d="M16 8c0-1-1-2-2-2s-2 1-2 2" />
    <line x1="18" x2="18.01" y1="3" y2="3" />
  </svg>
);

const LinkedinIcon = ({ size = 16, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const XIcon = ({ size = 16, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const TikTokIcon = ({ size = 16, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const InstagramIcon = ({ size = 16, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <circle cx="12" cy="12" r="5.5" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const YoutubeIcon = ({ size = 16, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

const PinterestIcon = ({ size = 16, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="12" x2="12" y1="17" y2="22" />
    <path d="M5.43 7.93a7.87 7.87 0 0 1 13.07-2.84 7.87 7.87 0 0 1 1.5 8.17 7.87 7.87 0 0 1-6.35 5.07" />
    <path d="M9 12.43a4.5 4.5 0 0 0 3.02 5.4" />
  </svg>
);

// ── Footer Component ──

const Footer = () => {
  const topTools = [
    { path: "/tools/word-counter", name: "Word Counter" },
    { path: "/tools/image-compressor", name: "Image Compressor" },
    { path: "/tools/json-formatter", name: "JSON Formatter & Validator" },
    { path: "/tools/qr-code-generator", name: "QR Code Generator" },
    { path: "/tools/password-generator", name: "Password Generator" },
    { path: "/tools/base64-encode", name: "Base64 Encoder & Decoder" },
    { path: "/tools/uuid-generator", name: "UUID Generator" },
    { path: "/tools/case-converter", name: "Case Converter" },
    { path: "/tools/lorem-ipsum-generator", name: "Lorem Ipsum Generator" },
    { path: "/tools/age-calculator", name: "Age Calculator" },
  ];

  const resourceLinks = [
    { path: "/pages/all-tools", name: "Browse All Free Tools" },
    { path: "/about", name: "About Us" },
    { path: "/contact", name: "Contact Us" },
    { path: "/privacy-policy", name: "Privacy Policy" },
    { path: "/terms-of-service", name: "Terms of Service" },
    {
      path: "/sitemap.xml",
      name: "XML Sitemap",
      external: true,
    },
  ];

  const seoLinks = [
    { path: "/tools/percentage-calculator", name: "Percentage Calculator" },
    { path: "/tools/profit-margin-calculator", name: "Profit Margin Calculator" },
    { path: "/tools/cpm-calculator", name: "CPM Calculator" },
    { path: "/tools/cpc-calculator", name: "CPC Calculator" },
    { path: "/tools/adsense-revenue-calculator", name: "AdSense Revenue Calculator" },
  ];

  const socialLinks = [
    {
      name: "Reddit",
      href: "https://www.reddit.com/user/GeneratorPromptAI/",
      icon: RedditIcon,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/generator-promptai-a4a297412/",
      icon: LinkedinIcon,
    },
    {
      name: "X",
      href: "https://x.com/tool_prompt",
      icon: XIcon,
    },
    {
      name: "TikTok",
      href: "https://www.tiktok.com/@generatorpromptai",
      icon: TikTokIcon,
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/generatorpromptai_offical/",
      icon: InstagramIcon,
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@GeneratorPromptAi",
      icon: YoutubeIcon,
    },
    {
      name: "Pinterest",
      href: "https://www.pinterest.com/generatorpromptai/",
      icon: PinterestIcon,
    },
  ];

  return (
    <footer className="relative mt-auto transition-colors duration-300">
      {/* ── Top Accent Line ── */}
      <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

      {/* ── Subtle Background Pattern ── */}
      <div className="relative bg-gray-50 dark:bg-gray-950 overflow-hidden">
        {/* Decorative blurs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/[0.03] dark:bg-indigo-500/[0.05] rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-purple-500/[0.03] dark:bg-purple-500/[0.05] rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-12 pb-8 md:pt-16 md:pb-10">
          {/* ── Back to Top ── */}
          <div className="flex justify-end mb-8">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800/80 hover:bg-indigo-50 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-full text-xs font-semibold transition-all duration-200 shadow-sm hover:shadow-md hover:shadow-indigo-100 dark:hover:shadow-none border border-gray-200 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-500/30"
            >
              <ArrowUp
                size={13}
                className="group-hover:-translate-y-0.5 transition-transform"
              />
              Back to Top
            </button>
          </div>

          {/* ── Main Footer Grid ── */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-8 lg:gap-6 pb-12 border-b border-gray-200/70 dark:border-gray-800/70">
            {/* ── Brand Column ── */}
            <div className="col-span-2 md:col-span-3 lg:col-span-4 lg:pr-6">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 mb-5 group"
              >
                <div className="relative">
                  <Sparkles
                    size={28}
                    className="text-indigo-500 group-hover:text-purple-500 transition-colors duration-300"
                  />
                  <div className="absolute inset-0 bg-indigo-400/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <span className="text-xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent bg-[length:200%_auto] group-hover:bg-[length:100%_auto] transition-all duration-500">
                  GeneratorPromptAI
                </span>
              </Link>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
                Free online tools for everyday tasks: calculators, image, text
                and developer utilities. No signup required.
              </p>

              {/* Quick Stats */}
              <div className="flex items-center gap-4 mb-6">
                <div className="text-center">
                  <p className="text-lg font-extrabold text-gray-900 dark:text-white">
                    {tools.length}
                  </p>
                  <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wider font-medium">
                    Free Tools
                  </p>
                </div>
                <div className="w-px h-8 bg-gray-200 dark:bg-gray-700" />
                <div className="text-center">
                  <p className="text-lg font-extrabold text-gray-900 dark:text-white">
                    No
                  </p>
                  <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wider font-medium">
                    Signup
                  </p>
                </div>
                <div className="w-px h-8 bg-gray-200 dark:bg-gray-700" />
                <div className="text-center">
                  <p className="text-lg font-extrabold text-gray-900 dark:text-white">
                    100%
                  </p>
                  <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wider font-medium">
                    Free
                  </p>
                </div>
              </div>

              {/* Email Contact */}
              <a
                href="mailto:generatorpromptai@gmail.com"
                className="group/email inline-flex items-center gap-2.5 text-sm text-gray-400 dark:text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 bg-white dark:bg-gray-800/60 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700/50 hover:border-indigo-200 dark:hover:border-indigo-500/30 hover:shadow-sm"
              >
                <Mail
                  size={14}
                  className="group-hover/email:scale-110 transition-transform"
                />
                generatorpromptai@gmail.com
              </a>

              {/* ── Social Media Icons ── */}
              <div className="mt-5">
                <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wider font-medium mb-3">
                  Follow Us
                </p>
                <div className="flex items-center gap-2 flex-wrap">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow us on ${social.name}`}
                      className="group/social relative inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/50 text-gray-400 dark:text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-500/30 hover:shadow-sm hover:shadow-indigo-100 dark:hover:shadow-none transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <social.icon
                        size={15}
                        className="group-hover/social:scale-110 transition-transform duration-200"
                      />
                      {/* Tooltip */}
                      <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-gray-900 dark:bg-gray-700 text-white text-[10px] font-medium rounded-md opacity-0 group-hover/social:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                        {social.name}
                        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 dark:bg-gray-700 rotate-45" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Popular Tools ── */}
            <div className="col-span-1 lg:col-span-3">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                <h4 className="font-bold text-gray-900 dark:text-white text-xs uppercase tracking-wider">
                  Popular Tools
                </h4>
              </div>
              <ul className="space-y-1.5">
                {topTools.map((tool, i) => (
                  <li key={tool.path}>
                    <Link
                      href={tool.path}
                      className="group/link relative flex items-start gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 py-0.5"
                    >
                      <span className="text-[10px] text-gray-300 dark:text-gray-600 font-mono mt-0.5 flex-shrink-0 w-4 text-right">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="group-hover/link:translate-x-0.5 transition-transform duration-200">
                        {tool.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Resources ── */}
            <div className="col-span-1 lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                <h4 className="font-bold text-gray-900 dark:text-white text-xs uppercase tracking-wider">
                  Resources
                </h4>
              </div>
              <ul className="space-y-1.5">
                {resourceLinks.map((link) => (
                  <li key={link.name}>
                    {link.external ? (
                      <a
                        href={link.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 py-0.5"
                      >
                        {link.name}
                        <ExternalLink
                          size={10}
                          className="opacity-0 group-hover/link:opacity-100 transition-opacity"
                        />
                      </a>
                    ) : (
                      <Link
                        href={link.path}
                        className="group/link inline-block text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 py-0.5 group-hover/link:translate-x-0.5"
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Learn & Legal Interlinks ── */}
            <div className="col-span-2 md:col-span-1 lg:col-span-3">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <h4 className="font-bold text-gray-900 dark:text-white text-xs uppercase tracking-wider">
                  More Calculators
                </h4>
              </div>
              <ul className="space-y-1.5">
                {seoLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      href={link.path}
                      className="group/link inline-block text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 py-0.5 group-hover/link:translate-x-0.5"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Mini CTA Card */}
              <div className="mt-6 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-4 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-14 h-14 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
                <p className="text-xs font-bold mb-1 relative">
                  Want all tools?
                </p>
                <p className="text-[11px] text-indigo-100 mb-3 relative">
                  Browse our full collection.
                </p>
                <Link
                  href="/pages/all-tools"
                  className="relative block text-center py-2 bg-white text-indigo-700 text-[11px] font-bold rounded-lg hover:bg-indigo-50 transition-colors shadow-sm"
                >
                  Explore All Tools →
                </Link>
              </div>
            </div>
          </div>

          {/* ── SEO Description Block ── */}
          <div className="py-8 text-center">
            <p className="text-gray-400 dark:text-gray-500 text-sm leading-relaxed max-w-3xl mx-auto">
              GeneratorPromptAI offers 40+ free online tools including image
              converters, text utilities, developer tools, SEO tools,
              calculators, and a few AI prompt builders. No signup required.
            </p>
          </div>

          {/* ── Bottom Bar ── */}
          <div className="pt-6 border-t border-gray-200/70 dark:border-gray-800/70">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500">
                © {new Date().getFullYear()} GeneratorPromptAI. All rights
                reserved.
                <span className="hidden sm:inline">·</span>
                <span className="hidden sm:inline-flex items-center gap-1">
                  Built with{" "}
                  <Heart size={10} className="text-red-400 fill-red-400" /> in
                  Karachi, Pakistan
                </span>
              </p>
              <div className="flex flex-wrap items-center justify-center gap-1">
                {[
                  { path: "/privacy-policy", name: "Privacy" },
                  { path: "/terms-of-service", name: "Terms" },
                  { path: "/about", name: "About" },
                  { path: "/contact", name: "Contact" },
                  {
                    path: "/sitemap.xml",
                    name: "Sitemap",
                    external: true,
                  },
                ].map((link, i) => (
                  <span key={link.name} className="flex items-center">
                    {link.external ? (
                      <a
                        href={link.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 text-xs text-gray-400 dark:text-gray-500 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors duration-200 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800/60"
                      >
                        {link.name}
                      </a>
                    ) : (
                      <Link
                        href={link.path}
                        className="px-3 py-1.5 text-xs text-gray-400 dark:text-gray-500 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors duration-200 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800/60"
                      >
                        {link.name}
                      </Link>
                    )}
                    {i < 4 && (
                      <span className="w-px h-3 bg-gray-200 dark:bg-gray-700 last:hidden" />
                    )}
                  </span>
                ))}
                <span className="w-px h-3 bg-gray-200 dark:bg-gray-700" />
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}
                  className="px-3 py-1.5 text-xs text-gray-400 dark:text-gray-500 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors duration-200 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800/60"
                >
                  Cookie Settings
                </button>
                <span className="w-px h-3 bg-gray-200 dark:bg-gray-700" />
                <span className="flex items-center gap-1 px-3 py-1.5 text-xs text-gray-400 dark:text-gray-500">
                  <Globe size={11} />
                  EN
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
