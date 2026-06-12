import { useEffect, useRef, useState } from "react";

const CARDS = [
  {
    title: "Comunicación directa",
    desc: "Diseño, desarrollo y soporte con un mismo equipo. Sin intermediarios ni procesos dispersos: un solo espacio para tu proyecto.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5">
        <path d="M21 11.5a8.38 8.38 0 0 1-9 8.4 8.5 8.5 0 0 1-3.4-.7L3 21l1.8-5.6A8.38 8.38 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Procesos claros y sin fricción",
    desc: "Propuestas transparentes, plazos definidos y avances visibles en cada etapa — constante seguimiento en cada proceso.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M8 3v4M16 3v4M3 11h18" strokeLinecap="round" />
        <path d="M12 14l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Un equipo en quien confiar",
    desc: "Proyectos reales entregados y acompañamiento después del lanzamiento, para que te enfoques en tu negocio y no en lo técnico.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5">
        <path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6l8-3z" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

// Revela los elementos al entrar en pantalla, uno por uno (fade + subida)
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, visible };
}

export default function About() {
  const { ref, visible } = useReveal();

  const reveal = `transition-all duration-700 ease-out ${
    visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
  }`;

  return (
    <section id="quienes-somos" className="bg-white py-20 sm:py-40">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-10 lg:px-8">
        <h2
            className={`max-w-2xl font-serif text-xl font-extralight leading-[1.1] tracking-tight sm:text-3xl ${reveal}`}
          >
            <span className="italic">Quienes Somos</span>
          </h2>
        {/* Título a la izquierda, texto de apoyo a la derecha */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-15">
        
          <h2
            className={`max-w-1xl font-serif text-4xl font-extralight leading-[1.1] tracking-tight sm:text-6xl ${reveal}`}
          >
            Un equipo que {" "}
            <span className="italic">entiende tu negocio</span>
          </h2>
          <p
            className={`max-w-md text-base leading-relaxed text-black/50 sm:text-lg ${reveal}`}
            style={{ transitionDelay: visible ? "150ms" : "0ms" }}
          >
            Somos un equipo especializado que se convierte en el brazo tecnológico de tu negocio -
           brindando un seguimiento constante que construye confianza y resultados que realmente se ven en tu negocio."
          </p>
        </div>

        {/* Tarjetas que aparecen una por una con subida */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {CARDS.map((c, i) => (
            <div
              key={c.title}
              className={`rounded-2xl border border-black/10 bg-white p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04)] ${reveal}`}
              style={{ transitionDelay: visible ? `${300 + i * 200}ms` : "0ms" }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5f4f0] text-black">
                {c.icon}
              </div>
              <h3 className="mt-6 text-lg font-bold">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-black/60">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
