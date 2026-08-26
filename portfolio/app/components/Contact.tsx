"use client";

const contactLinks = [
  {
    label: "Email",
    value: "malvanonicolas@gmail.com",
    href: "mailto:malvanonicolas@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/nicolás-malvano",
    href: "https://www.linkedin.com/in/nicol%C3%A1s-malvano/",
  },
  {
    label: "GitHub",
    value: "github.com/nicolasmalvano",
    href: "https://github.com/nicolasmalvano",
  },
  {
    label: "Teléfono",
    value: "+54 9 2323 448334",
    href: "tel:+5492323448334",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-[1100px] border-t-[0.5px] border-white/10 px-8 py-20"
    >
      <p className="mb-8 font-sans text-[11px] font-normal tracking-[1.5px] text-muted uppercase">
        Contacto
      </p>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] items-start gap-16">
        <div>
          <h2 className="m-0 mb-4 font-sans text-[clamp(24px,4vw,36px)] font-medium leading-[1.2] tracking-[-1px] text-ink">
            ¿Tenés un proyecto en mente? Hablemos.
          </h2>
          <p className="m-0 font-sans text-[15px] font-normal leading-[1.7] text-body">
            Estoy disponible para proyectos freelance, posiciones remotas o
            conversaciones sobre colaboraciones interesantes.
          </p>
        </div>

        <div className="border-t-[0.5px] border-white/10">
          {contactLinks.map((link) => (
            <a 
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={
                link.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="flex items-center justify-between gap-4 border-b-[0.5px] border-white/10 py-5 no-underline transition-opacity duration-150 hover:opacity-50"
            >
              <span className="whitespace-nowrap font-sans text-[11px] font-normal tracking-[1.5px] text-muted uppercase">
                {link.label}
              </span>
              <span className="text-right font-sans text-sm font-normal text-ink">
                {link.value} ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}