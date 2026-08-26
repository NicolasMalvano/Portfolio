interface Project {
  name: string;
  period: string;
  type: string;
  description: string;
  bullets: string[];
  tags: string[];
  repo: string;
}

const projects: Project[] = [
  {
    name: "GastroFlow",
    period: "Mar – Abr 2026",
    type: "Proyecto en equipo",
    description:
      "Plataforma de gestión integral para restaurantes: reservas, órdenes, flujo de cocina y métricas en tiempo real.",
    bullets: [
      "Módulo de reservas y gestión de mesas",
      "Modal de mapa interactivo del restaurante",
      "Autenticación de usuarios con JWT y Guards",
      "Integración de Stripe para depósitos y suscripciones",
      "Carga y gestión de imágenes con Cloudinary",
    ],
    tags: ["NestJS", "TypeScript", "PostgreSQL", "React", "Next.js", "Stripe"],
    repo: "https://github.com/gastroflow2026-cpu",
  },
  {
    name: "Ecommerce REST API",
    period: "Dic 2025 – Feb 2026",
    type: "Proyecto individual",
    description:
      "Backend completo para ecommerce con arquitectura limpia, documentación exhaustiva y deploy containerizado.",
    bullets: [
      "Autenticación JWT con roles y guards",
      "CRUD de productos y categorías con paginación",
      "Órdenes de compra completas",
      "Carga de imágenes con Cloudinary",
      "Documentación Swagger, Docker y TypeORM",
    ],
    tags: ["NestJS", "TypeScript", "PostgreSQL", "TypeORM", "Docker", "Swagger"],
    repo: "https://github.com/NicolasMalvano/EcommerceApi",
  },
];

function TagPill({ label }: { label: string }) {
  return (
    <span className="whitespace-nowrap rounded-full border-[0.5px] border-white/15 bg-white/5 px-2.5 py-[3px] font-sans text-[11px] font-normal tracking-[0.3px] text-body">
      {label}
    </span>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="flex flex-col gap-5 border-[0.5px] border-white/10 bg-background p-8 transition-colors duration-150 hover:border-white/35">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="m-0 font-sans text-lg font-medium tracking-[-0.3px] text-ink">
            {project.name} ↗
          </h3>
          <div className="mt-1.5 flex gap-4">
            <span className="font-sans text-[11px] font-normal tracking-[1px] text-muted uppercase">
              {project.period}
            </span>
            <span className="font-sans text-[11px] font-normal tracking-[1px] text-muted uppercase">
              {project.type}
            </span>
          </div>
        </div>
      </div>

      <p className="m-0 font-sans text-sm font-normal leading-[1.7] text-body">
        {project.description}
      </p>

      <ul className="m-0 flex flex-col gap-1.5 pl-[1.1rem]">
        {project.bullets.map((b) => (
          <li key={b} className="font-sans text-[13px] font-normal leading-[1.6] text-body">
            {b}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t-[0.5px] border-white/[0.08] pt-3">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <TagPill key={t} label={t} />
          ))}
        </div>
        <a 
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="whitespace-nowrap font-sans text-xs font-normal tracking-[0.5px] text-body no-underline transition-colors duration-150 hover:text-ink"
        >
          Ver repo ↗
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-[1100px] border-t-[0.5px] border-white/10 px-8 py-20"
    >
      <p className="mb-8 font-sans text-[11px] font-normal tracking-[1.5px] text-muted uppercase">
        Proyectos
      </p>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(340px,1fr))] gap-px bg-white/[0.06]">
        {projects.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>
    </section>
  );
}