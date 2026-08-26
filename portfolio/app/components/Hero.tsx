"use client";
import { useEffect, useMemo, useState } from "react";
import Nico from "../utils/1754612832590.jpg";
import elmato from "../utils/ab67616d0000b273b952b049193b56a4dc5c449b.jpg"
import Image from "next/image";

interface Star {
  id: number;
  top: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

function generateStars(count: number): Star[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    top: Math.random() * 100,
    left: Math.random() * 100,
    size: Math.random() * 1.5 + 0.8,
    duration: Math.random() * 3 + 2.5,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.5 + 0.5,
  }));
}

export default function Hero() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    setStars(generateStars(150));
  }, []);


  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden">
      <div className="hero-nebula" />
        <div className="hero-stars">
        {stars.map((star) => (
          <span
            key={star.id}
            className="hero-star"
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>

    <section className="relative mx-auto flex max-w-[1100px] flex-row justify-between overflow-hidden px-8 pb-20 pt-24">
      <div className="relative z-10">
        <p className="mb-8 font-sans text-[11px] font-normal tracking-[1.5px] text-muted uppercase">
          Full Stack Developer · Backend-oriented
        </p>

        <h1 className="mb-8 font-sans text-[clamp(36px,6vw,52px)] font-semibold leading-[1.05] tracking-[-2px] text-ink">
          Nicolás
          <br />
          Malvano
        </h1>

        <p className="mb-10 max-w-[480px] font-sans text-[15px] font-normal leading-[1.7] text-body">
          Desarrollo aplicaciones backend robustas con NestJS, TypeScript y
          PostgreSQL. Apasionado por la arquitectura limpia, las APIs bien
          documentadas y las integraciones de terceros que realmente
          funcionan.
        </p>

        <div className="flex flex-wrap gap-3">
          <a 
            href="https://github.com/nicolasmalvano"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-lg border border-ink bg-ink px-[18px] py-2 font-sans text-sm font-medium text-background transition-colors duration-150 hover:border-white/70 hover:bg-white/70"
          >
            GitHub ↗
          </a>
          <button
            onClick={() => handleScroll("#contact")}
            className="rounded-lg border-[0.5px] border-white/25 bg-transparent px-[18px] py-2 font-sans text-sm font-normal text-ink transition-colors duration-150 hover:border-ink"
          >
            Contacto
          </button>
        </div>
      </div>

      <Image
        className="relative h-100 w-96 z-10 rounded-lg object-cover"
        src={elmato}
        alt="Mi imágen"
      />
    </section>
    </section>
  );
}