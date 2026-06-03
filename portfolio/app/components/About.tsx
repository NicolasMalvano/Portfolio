import Styles from "../styles/About.module.css";

const detailRows = [
  { label: "Ubicación", value: "Luján, Buenos Aires, Argentina" },
  { label: "Email", value: "malvanonicolas@gmail.com" },
  { label: "Disponibilidad", value: "Disponible para proyectos" },
  { label: "Modalidad", value: "Remoto / Híbrido" },
  { label: "Inglés", value: "Intermedio (B1–B2)" },
  { label: "GitHub", value: "github.com/nicolasmalvano" },
];

export default function About() {
  return (
    <section id="about" className={Styles.section}>
      <p className={Styles.sectionLabel}>Sobre mí</p>

      <div className={Styles.grid}>
        <div>
          <p className={Styles.bodyText}>
            Soy un desarrollador Full Stack con{" "}
            <span className={Styles.highlight}>orientación al backend</span>, especializado
            en construir APIs escalables y sistemas bien estructurados con{" "}
            <span className={Styles.highlight}>NestJS, TypeScript y PostgreSQL</span>. Me
            interesa el código limpio, la arquitectura sólida y las soluciones
            que duran en el tiempo.
          </p>
          <p className={Styles.bodyText}>
            Cursé la carrera de{" "}
            <span className={Styles.highlight}>Full Stack Developer con especialización
            backend en Henry</span> y actualmente estudio{" "}
            <span className={Styles.highlight}>Licenciatura en Sistemas de Información</span>{" "}
            en la UNLu. Combino formación académica con proyectos reales que me
            permiten aplicar y expandir lo aprendido constantemente.
          </p>
        </div>

        <div>
          {detailRows.map((row) => (
            <div key={row.label} className={Styles.detailRow}>
              <span className={Styles.detailLabel}>{row.label}</span>
              <span className={Styles.detailValue}>{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}