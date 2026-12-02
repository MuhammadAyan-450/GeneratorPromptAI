"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const STORAGE_KEY = "cookie-consent";

function updateConsent(granted) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  const value = granted ? "granted" : "denied";
  window.gtag("consent", "update", {
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
    analytics_storage: value,
  });
}

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setShowBanner(true);
    } catch {
      setShowBanner(true);
    }

    // Lets the footer "Cookie Settings" link re-open the banner.
    const reopen = () => setShowBanner(true);
    window.addEventListener("open-cookie-settings", reopen);
    return () => window.removeEventListener("open-cookie-settings", reopen);
  }, []);

  const choose = (accepted) => {
    try {
      localStorage.setItem(STORAGE_KEY, accepted ? "accepted" : "declined");
    } catch {}
    updateConsent(accepted);
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed bottom-0 left-0 right-0 z-50 bg-gray-900 text-white p-4 shadow-lg"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm leading-relaxed">
          We use cookies for analytics and to show ads (Google AdSense). Ads and
          analytics only use cookies if you accept. You can change your choice
          anytime from &quot;Cookie Settings&quot; in the footer. See our{" "}
          <Link href="/privacy-policy" className="underline hover:text-indigo-300">
            Privacy Policy
          </Link>
          .
        </p>

        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => choose(false)}
            className="px-4 py-2 rounded-lg border border-gray-500 hover:bg-gray-700 text-sm"
          >
            Decline
          </button>
          <button
            onClick={() => choose(true)}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-sm"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
