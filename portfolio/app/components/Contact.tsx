'use client'

import Styles from "../styles/Contact.module.css";

const contactLinks = [
  {
    label: "Email",
    value: "malvanonicolas@gmail.com",
    href: "mailto:malvanonicolas@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/nicolasmalvano",
    href: "https://linkedin.com/in/nicolasmalvano",
  },
  {
    label: "GitHub",
    value: "github.com/nicolasmalvano",
    href: "https://github.com/nicolasmalvano",
  },
  {
    label: "Teléfono",
    value: "+54 9 2323 000000",
    href: "tel:+5492323000000",
  },
];

export default function Contact() {
  return (
    <section id="contact" className={Styles.section}>
      <p className={Styles.sectionLabel}>Contacto</p>

      <div className={Styles.grid}>
        <div>
          <h2 className={Styles.heading}>
            ¿Tenés un proyecto en mente? Hablemos.
          </h2>
          <p className={Styles.description}>
            Estoy disponible para proyectos freelance, posiciones remotas o
            conversaciones sobre colaboraciones interesantes.
          </p>
        </div>

        <div className={Styles.linkList}>
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className={Styles.link}
            >
              <span className={Styles.linkLabel}>{link.label}</span>
              <span className={Styles.linkValue}>{link.value} ↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}