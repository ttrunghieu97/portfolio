"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const BTN_CLS =
  "fixed bottom-8 right-6 z-50 flex items-center rounded-full bg-gradient-to-r from-pink-500 to-violet-600 p-4 hover:text-xl transition-all duration-300 ease-out";
const THRESHOLD = 50;

const ScrollToTop = () => {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const handleScroll = () => setHidden(window.scrollY <= THRESHOLD);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (hidden) return null;
  return (
    <button className={BTN_CLS} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Scroll to top">
      <ArrowUp />
    </button>
  );
};

export default ScrollToTop;
