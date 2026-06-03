"use client"
import Styles from "../styles/Hero.module.css";

export default function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className={Styles.section}>
      <p className={Styles.label}>Full Stack Developer · Backend-oriented</p>

      <h1 className={Styles.heading}>
        Nicolás /
        <br />
        Malvano
      </h1>

      <p className={Styles.description}>
        Desarrollo aplicaciones backend robustas con NestJS, TypeScript y
        PostgreSQL. Apasionado por la arquitectura limpia, las APIs bien
        documentadas y las integraciones de terceros que realmente funcionan.
      </p>

      <div className={Styles.cta}>
        <a
          href="https://github.com/nicolasmalvano"
          target="_blank"
          rel="noopener noreferrer"
          className={Styles.btnPrimary}
        >
          GitHub ↗
        </a>
        <button
          onClick={() => handleScroll("#contact")}
          className={Styles.btnOutline}
        >
          Contacto
        </button>
      </div>
    </section>
  );
}