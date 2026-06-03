"use client"

import { useState } from "react";
import Styles from "../styles/Navbar.module.css";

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
    <nav style={{ zIndex: 100, borderBottom: "0.5px solid rgba(0,0,0,0.1)" }}>
      <div className={Styles.links}>
        <span className={Styles.nico}>Nicolás Malvano</span>

        <div className={Styles.desktopLinks}>
          {navLinks.map((l) => (
              <a
              key={l.href}
              href={l.href}
              onClick={(e) => handleNav(e, l.href)}
              className={Styles.navLink}
            >
              {l.label}
            </a>
          ))}
        </div>

        <button
          className={Styles.hamburger}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Menu"
        >
          <span className={Styles.hamburgerLine} />
          <span className={Styles.hamburgerLine} />
          <span className={Styles.hamburgerLine} />
        </button>
      </div>

      {menuOpen && (
        <div className={Styles.mobileMenu}>
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => handleNav(e, l.href)}
              className={Styles.mobileLink}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}