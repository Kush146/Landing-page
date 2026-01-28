"use client";

import { useEffect, useState } from "react";

/**
 * Scroll-to-top button – visible after scroll, smooth scroll on click
 */
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className="fixed bottom-24 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-lg transition-all duration-300 hover:scale-110 hover:border-primary hover:bg-primary hover:text-white dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200 dark:hover:border-primary dark:hover:bg-primary"
    >
      <span className="material-icons-outlined">arrow_upward</span>
    </button>
  );
}
