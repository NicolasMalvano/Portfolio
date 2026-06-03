import Styles from "../styles/Skills.module.css";

interface Skill {
  name: string;
  level: string;
  percent: number;
}

const skills: Skill[] = [
  { name: "TypeScript", level: "Avanzado", percent: 88 },
  { name: "NestJS", level: "Avanzado", percent: 85 },
  { name: "Node.js", level: "Avanzado", percent: 85 },
  { name: "PostgreSQL", level: "Avanzado", percent: 80 },
  { name: "React / Next.js", level: "Intermedio", percent: 70 },
  { name: "JWT / Auth", level: "Avanzado", percent: 82 },
  { name: "TypeORM", level: "Avanzado", percent: 80 },
  { name: "Stripe", level: "Intermedio", percent: 68 },
  { name: "Cloudinary", level: "Intermedio", percent: 65 },
  { name: "Swagger", level: "Avanzado", percent: 80 },
  { name: "Docker", level: "Intermedio", percent: 65 },
  { name: "Git / GitHub", level: "Avanzado", percent: 85 },
];

function SkillCard({ skill }: { skill: Skill }) {
  return (
    <div className={Styles.card}>
      <div className={Styles.cardHeader}>
        <span className={Styles.skillName}>{skill.name}</span>
        <span className={Styles.skillLevel}>{skill.level}</span>
      </div>
      <div className={Styles.barTrack}>
        <div
          className={Styles.barFill}
          style={{ width: `${skill.percent}%` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className={Styles.section}>
      <p className={Styles.sectionLabel}>Skills</p>

      <div className={Styles.grid}>
        {skills.map((skill) => (
          <div key={skill.name} className={Styles.cell}>
            <SkillCard skill={skill} />
          </div>
        ))}
      </div>
    </section>
  );
}