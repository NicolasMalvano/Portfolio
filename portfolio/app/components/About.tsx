"use client";
import { useEffect, useRef, useState } from "react";

const detailRows = [
  { label: "Ubicación", value: "Luján, Buenos Aires, Argentina" },
  { label: "Email", value: "malvanonicolas@gmail.com" },
  { label: "Disponibilidad", value: "Disponible para proyectos" },
  { label: "Modalidad", value: "Remoto / Híbrido" },
  { label: "Inglés", value: "Intermedio (B1–B2)" },
  { label: "GitHub", value: "github.com/nicolasmalvano" },
];

export default function About() {
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    const el = videoWrapperRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
          observer.unobserve(el);
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t-[0.5px] border-white/10"
    >
      <div ref={videoWrapperRef} className="absolute inset-0">
        {shouldLoadVideo && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/videos/stars-poster.jpg"
            className="h-full w-full object-cover"
          >
            <source src="/videos/stars1.mp4" type="video/mp4" />
          </video>
        )}
      </div>

      <div className="relative z-10 mx-auto max-w-[1100px] px-8 py-20">
        <p className="mb-8 font-sans text-[11px] font-normal tracking-[1.5px] text-muted uppercase">
          Sobre mí
        </p>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-16">
          <div>
            <p className="mb-5 font-sans text-[15px] font-normal leading-[1.75] text-body">
              Soy un desarrollador Full Stack con{" "}
              <span className="font-medium text-ink">
                orientación al backend
              </span>
              , especializado en construir APIs escalables y sistemas bien
              estructurados con{" "}
              <span className="font-medium text-ink">
                NestJS, TypeScript y PostgreSQL
              </span>
              . Me interesa el código limpio, la arquitectura sólida y las
              soluciones que duran en el tiempo.
            </p>
            <p className="mb-5 font-sans text-[15px] font-normal leading-[1.75] text-body">
              Cursé la carrera de{" "}
              <span className="font-medium text-ink">
                Full Stack Developer con especialización backend en Henry
              </span>{" "}
              y actualmente estudio{" "}
              <span className="font-medium text-ink">
                Licenciatura en Sistemas de Información
              </span>{" "}
              en la UNLu. Combino formación académica con proyectos reales que
              me permiten aplicar y expandir lo aprendido constantemente.
            </p>
          </div>

          <div className="divide-y divide-black/10 border-t-[0.5px] border-white/10">
            {detailRows.map((row) => (
              <div
                key={row.label}
                className="flex items-start justify-between gap-4 py-3.5"
              >
                <span className="whitespace-nowrap pt-0.5 font-sans text-[11px] font-normal tracking-[1.5px] text-muted uppercase">
                  {row.label}
                </span>
                <span className="text-right font-sans text-[14px] font-normal text-ink">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}