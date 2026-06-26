"use client"

import { ReactNode, useEffect, useRef } from "react";

type GlowCardProps = {
  children: ReactNode;
  identifier: string;
};

// Shared pointermove handler — one listener for all GlowCards
const CONFIG = {
  proximity: 40,
  spread: 80,
  blur: 12,
  gap: 32,
  vertical: false,
  opacity: 0,
};

const activeCards = new Set<HTMLElement>();
let sharedListener: ((e: MouseEvent) => void) | null = null;

function enableGlow() {
  if (sharedListener) return;
  sharedListener = (event: MouseEvent) => {
    for (const card of activeCards) {
      const bounds = card.getBoundingClientRect();
      const isNear =
        event.x > bounds.left - CONFIG.proximity &&
        event.x < bounds.right + CONFIG.proximity &&
        event.y > bounds.top - CONFIG.proximity &&
        event.y < bounds.bottom + CONFIG.proximity;

      card.style.setProperty("--active", isNear ? "1" : "0");

      const cx = event.x - bounds.left;
      const cy = event.y - bounds.top;
      let angle = (Math.atan2(cy, cx) * 180) / Math.PI;
      if (angle < 0) angle += 360;
      card.style.setProperty("--start", (angle + 90).toString());
    }
  };
  document.body.addEventListener("pointermove", sharedListener);
}

function disableGlow() {
  if (sharedListener && activeCards.size === 0) {
    document.body.removeEventListener("pointermove", sharedListener);
    sharedListener = null;
  }
}

const GlowCard = ({ children, identifier }: GlowCardProps) => {
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    activeCards.add(card);
    enableGlow();

    const container = card.closest<HTMLElement>(`.glow-container-${CSS.escape(identifier)}`);
    if (container) {
      container.style.setProperty("--gap", CONFIG.gap.toString());
      container.style.setProperty("--blur", CONFIG.blur.toString());
      container.style.setProperty("--spread", CONFIG.spread.toString());
      container.style.setProperty("--direction", CONFIG.vertical ? "column" : "row");
    }

    return () => {
      activeCards.delete(card);
      disableGlow();
    };
  }, [identifier]);

  return (
    <div className={`glow-container-${identifier} glow-container`}>
      <article
        ref={cardRef}
        className={`glow-card glow-card-${identifier} h-fit cursor-pointer border border-[#2a2e5a] transition-all duration-300 relative bg-[#101123] text-gray-200 rounded-xl hover:border-transparent w-full`}
      >
        <div className="glows"></div>
        {children}
      </article>
    </div>
  );
};

export default GlowCard;
