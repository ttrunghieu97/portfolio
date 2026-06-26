import Link from "next/link";
import type { ReactNode } from "react";

const LABEL_FROM_HOST = (href: string) => {
  const host = new URL(href).hostname.replace("www.", "");
  return host.split(".")[0] ?? "social link";
};

export default function SocialIcon({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link target="_blank" href={href} aria-label={LABEL_FROM_HOST(href)}>
      <div className="bg-[#8b98a5] p-3 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-gray-800 cursor-pointer">
        {children}
      </div>
    </Link>
  );
}
