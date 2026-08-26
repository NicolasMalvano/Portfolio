function EntryBlock({
  period,
  title,
  sub,
  desc,
  isLast,
}: {
  period: string;
  title: string;
  sub: string;
  desc: string;
  isLast?: boolean;
}) {
  return (
    <div
      className={`py-6 ${
        isLast ? "border-b-0" : "border-b-[0.5px] border-white/10"
      }`}
    >
      <p className="mb-2 font-sans text-[11px] font-normal tracking-[0.8px] text-muted uppercase">
        {period}
      </p>
      <h3 className="m-0 mb-1 font-sans text-[15px] font-medium tracking-[-0.1px] text-ink">
        {title}
      </h3>
      <p className="m-0 mb-2.5 font-sans text-[13px] font-normal text-body">
        {sub}
      </p>
      <p className="m-0 font-sans text-[13px] font-normal leading-[1.65] text-body">
        {desc}
      </p>
    </div>
  );
}

export default function ExperienceEducation() {
  return (
    <section className="mx-auto max-w-[1100px] border-t-[0.5px] border-white/10 px-8 py-20">
      <p className="mb-8 font-sans text-[11px] font-normal tracking-[1.5px] text-muted uppercase">
        Experiencia & Educación
      </p>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-12">
        <div>
          <p className="mb-6 font-sans text-[11px] font-normal tracking-[1.5px] text-muted uppercase">
            Experiencia
          </p>
          <div className="border-t-[0.5px] border-white/10">
            <EntryBlock
              period="Nov 2024 – Presente"
              title="Municipalidad de Luján"
              sub="Empleado Administrativo · Ingresos Públicos"
              desc="Gestión administrativa de expedientes, análisis de inconsistencias contables y automatización de tareas repetitivas mediante Excel."
              isLast
            />
          </div>
        </div>

        <div>
          <p className="mb-6 font-sans text-[11px] font-normal tracking-[1.5px] text-muted uppercase">
            Educación
          </p>
          <div className="border-t-[0.5px] border-white/10">
            <EntryBlock
              period="Ago 2025 – May 2026"
              title="Henry"
              sub="Full Stack Developer · Especialización Backend"
              desc="Programa intensivo de desarrollo full stack con enfoque en backend: NestJS, TypeScript, PostgreSQL, APIs REST y proyectos grupales en metodología ágil."
            />
            <EntryBlock
              period="Mar 2023 – Presente"
              title="Universidad Nacional de Luján"
              sub="Licenciatura en Sistemas de Información"
              desc="Carrera universitaria orientada a sistemas de información, bases de datos, análisis de sistemas y fundamentos de computación."
              isLast
            />
          </div>
        </div>
      </div>
    </section>
  );
}