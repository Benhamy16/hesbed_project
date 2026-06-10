import { useRef } from "react";

const TEMPLATES = [
  {
    name: "Kit de diseño con IA",
    desc: "Responde unas preguntas y deja que nuestro creador asistido por IA se encargue del resto.",
    img: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=900&q=80",
    badge: "IA",
  },
  {
    name: "Reseda",
    desc: "Plantilla profesional creada por diseñadores y personalizada por IA.",
    img: "https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Altaloma",
    desc: "Ideal para portafolios y estudios creativos.",
    img: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Marquesa",
    desc: "Perfecta para tiendas online y marcas de producto.",
    img: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Bogará",
    desc: "Pensada para restaurantes, cafés y hostelería.",
    img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Templates() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    trackRef.current?.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  return (
    <section id="plantillas" className="bg-[#f5f4f0] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          Comenzar nunca ha sido tan fácil gracias a la IA
        </h2>
        <p className="mt-4 text-lg text-black/60">No hace falta tener experiencia.</p>

        <div className="mt-10 flex items-center justify-between">
          <h3 className="text-xl font-bold">Empieza con una plantilla web</h3>
          <div className="hidden gap-2 sm:flex">
            <button
              onClick={() => scroll(-1)}
              aria-label="Anterior"
              className="rounded-full border border-black/20 p-3 transition hover:bg-black hover:text-white"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={() => scroll(1)}
              aria-label="Siguiente"
              className="rounded-full border border-black/20 p-3 transition hover:bg-black hover:text-white"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar mt-6 flex snap-x gap-6 overflow-x-auto pb-4"
        >
          {TEMPLATES.map((t) => (
            <a
              key={t.name}
              href="#"
              className="group w-80 flex-none snap-start overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-lg"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={t.img}
                  alt={t.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                {t.badge && (
                  <span className="absolute left-4 top-4 rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
                    {t.badge}
                  </span>
                )}
              </div>
              <div className="p-5">
                <h4 className="text-lg font-bold">{t.name}</h4>
                <p className="mt-1 text-sm text-black/60">{t.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
