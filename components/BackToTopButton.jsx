"use client";

import { useEffect, useState } from "react";

const SHOW_AFTER_PX = 600;

export default function BackToTopButton({ locale = "en" }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  if (!visible) return null;

  // Sits directly above the WhatsApp button.
  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="fixed bottom-20 md:bottom-24 right-6 z-[60] bg-black text-white border border-white/20 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-all hover:text-primary hover:border-primary active:scale-90"
      aria-label={locale === "ar" ? "العودة إلى الأعلى" : "Back to top"}
    >
      <span className="material-symbols-outlined" aria-hidden="true">arrow_upward</span>
    </button>
  );
}
