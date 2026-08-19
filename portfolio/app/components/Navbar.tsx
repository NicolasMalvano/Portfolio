"use client";

import { useState } from "react";

const navLinks = [
  { label: "Sobre mí", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Proyectos", href: "#projects" },
  { label: "Contacto", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className="z-[100] border-b-[0.5px] border-white/10 bg-[#0f0f0f]">
      <div className="flex items-center justify-between px-8 py-4">
        <span className="font-sans text-[15px] font-medium tracking-[-0.2px] text-white">
          Nicolás Malvano
        </span>

        <div className="hidden items-center gap-8 sm:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => handleNav(e, l.href)}
              className="font-sans text-[13px] tracking-[0.2px] text-white transition-colors duration-150 hover:text-white/60"
            >
              {l.label}
            </a>
          ))}
        </div>

        <button
          className="flex flex-col gap-[5px] border-none bg-none p-1 sm:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Menu"
        >
          <span className="block h-[0.5px] w-5 bg-white" />
          <span className="block h-[0.5px] w-5 bg-white" />
          <span className="block h-[0.5px] w-5 bg-white" />
        </button>
      </div>

      {menuOpen && (
        <div className="flex flex-col gap-4 border-t-[0.5px] border-white/10 bg-[#0f0f0f] px-8 py-4">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => handleNav(e, l.href)}
              className="font-sans text-sm text-body no-underline"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}