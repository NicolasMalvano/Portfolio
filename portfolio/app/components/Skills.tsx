"use client";
import { useEffect, useState } from "react";
import {
  SiTypescript,
  SiNestjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiJsonwebtokens,
  SiTypeorm,
  SiStripe,
  SiCloudinary,
  SiSwagger,
  SiDocker,
  SiGit,
} from "react-icons/si";
import { IconType } from "react-icons";

interface Skill {
  name: string;
  icon: IconType;
  color: string;
}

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

const skills: Skill[] = [
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "React / Next.js", icon: SiReact, color: "#61DAFB" },
  { name: "JWT / Auth", icon: SiJsonwebtokens, color: "#D63AFF" },
  { name: "TypeORM", icon: SiTypeorm, color: "#FE0902" },
  { name: "Stripe", icon: SiStripe, color: "#635BFF" },
  { name: "Cloudinary", icon: SiCloudinary, color: "#3448C5" },
  { name: "Swagger", icon: SiSwagger, color: "#85EA2D" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Git / GitHub", icon: SiGit, color: "#F05032" },
];

const ORBIT_RADIUS = 40;

export default function Skills() {
  const [expanded, setExpanded] = useState(false);
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    setStars(generateStars(80));
  }, []);

  return (
    <section id="skills" className="relative overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-0">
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

      <div className="relative z-10 mx-auto max-w-[1100px] border-t-[0.5px] border-white/10 px-8 py-20">
        <p className="mb-8 font-sans text-[11px] font-normal tracking-[1.5px] text-muted uppercase">
          Skills
        </p>

        <div className="relative mx-auto aspect-square w-full max-w-[560px]">
          {skills.map((skill, i) => {
            const angle = (i / skills.length) * 2 * Math.PI - Math.PI / 2;
            const x = 50 + ORBIT_RADIUS * Math.cos(angle);
            const y = 50 + ORBIT_RADIUS * Math.sin(angle);
            const Icon = skill.icon;

            return (
              <div
                key={skill.name}
                className={`absolute flex flex-col items-center gap-2 transition-all ease-out ${
                  expanded ? "" : "pointer-events-none"
                }`}
                style={{
                  left: expanded ? `${x}%` : "50%",
                  top: expanded ? `${y}%` : "50%",
                  transform: `translate(-50%, -50%) scale(${expanded ? 1 : 0})`,
                  opacity: expanded ? 1 : 0,
                  transitionDuration: "700ms",
                  transitionDelay: expanded ? `${i * 60}ms` : "0ms",
                }}
              >
                <Icon className="h-7 w-7" style={{ color: skill.color }} />
                <span className="whitespace-nowrap font-sans text-[11px] font-normal text-body">
                  {skill.name}
                </span>
              </div>
            );
          })}

          <button
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-label={expanded ? "Ocultar skills" : "Mostrar skills"}
            className="absolute left-1/2 top-1/2 z-10 h-48 w-48 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full transition-transform duration-500 hover:scale-105 sm:h-56 sm:w-56 md:h-64 md:w-64"
          >
            <img
              src="/videos/black-hole.gif"
              alt="Agujero negro, click para ver mis skills"
              className="h-full w-full object-cover"
            />
          </button>
        </div>
      </div>
    </section>
  );
}