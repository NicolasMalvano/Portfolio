import Styles from "../styles/Projects.module.css";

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
  return <span className={Styles.tag}>{label}</span>;
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className={Styles.card}>
      <div className={Styles.cardHeader}>
        <div>
          <h3 className={Styles.cardName}>{project.name} ↗</h3>
          <div className={Styles.cardMeta}>
            <span className={Styles.cardMetaItem}>{project.period}</span>
            <span className={Styles.cardMetaItem}>{project.type}</span>
          </div>
        </div>
      </div>

      <p className={Styles.cardDescription}>{project.description}</p>

      <ul className={Styles.cardBullets}>
        {project.bullets.map((b) => (
          <li key={b} className={Styles.cardBullet}>{b}</li>
        ))}
      </ul>

      <div className={Styles.cardFooter}>
        <div className={Styles.tagList}>
          {project.tags.map((t) => (
            <TagPill key={t} label={t} />
          ))}
        </div>
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className={Styles.repoLink}
        >
          Ver repo ↗
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className={Styles.section}>
      <p className={Styles.sectionLabel}>Proyectos</p>

      <div className={Styles.grid}>
        {projects.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>
    </section>
  );
}