"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/#about", label: "ABOUT" },
  { href: "/#skills", label: "SKILLS" },
  { href: "/#timeline", label: "TIMELINE" },
  { href: "/#publications", label: "PUBLICATION" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-transparent">
      <div className="flex items-center justify-between py-5">
        <Link href="/" className="text-[#16f2b3] text-3xl font-bold shrink-0">
          Te Trung Hieu
        </Link>

        <button className="md:hidden text-white p-2 z-50" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

        <ul
          className={`
            flex flex-col md:flex-row md:items-center md:gap-1
            fixed md:static top-0 left-0 h-screen md:h-auto w-64 md:w-auto
            bg-[#0d1224] md:bg-transparent
            pt-24 md:pt-0 pl-8 md:pl-0
            transition-transform duration-300 md:translate-x-0
            ${open ? "translate-x-0" : "-translate-x-full"}
          `}
        >
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="block px-4 py-2 no-underline outline-none hover:no-underline"
                onClick={() => setOpen(false)}
              >
                <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">
                  {label}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
