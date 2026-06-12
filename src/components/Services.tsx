import { useEffect, useRef, useState } from "react";

const SERVICES = [
  {
    title: "Web Corporativa",
    desc: "Sitios web profesionales para empresas que buscan fortalecer su presencia digital.",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Landing Pages",
    desc: "Páginas diseñadas para captar clientes potenciales y aumentar conversiones.",
    img: "/Imagenes/landing.png",
  },
  {
    title: "Tiendas Virtuales",
    desc: "E-commerce completos para vender productos y servicios online.",
    img: "/Imagenes/landing2.png",
  },
  {
    title: "Catálogo Web",
    desc: "Muestra tus productos de forma profesional sin necesidad de carrito de compras.",
    img: "/Imagenes/landing6.png",
  },
  {
    title: "Aplicaciones Web",
    desc: "Sistemas personalizados para automatizar procesos y mejorar la productividad.",
    img: "/Imagenes/landing4.png",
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
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, visible };
}

export default function Services() {
  const { ref, visible } = useReveal();
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [active, setActive] = useState(0);

  // Avanza solo cada 5 segundos; al llegar al final vuelve al inicio
  useEffect(() => {
    const id = setInterval(() => {
      const track = trackRef.current;
      if (!track || pausedRef.current) return;
      const card = track.firstElementChild as HTMLElement | null;
      const step = card ? card.offsetWidth + 24 : 360;
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft >= maxScroll - 8) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollBy({ left: step, behavior: "smooth" });
      }
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const reveal = `transition-all duration-700 ease-out ${
    visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
  }`;

  const scroll = (dir: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 24 : 360;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 24 : 360;
    setActive(Math.min(SERVICES.length - 1, Math.round(track.scrollLeft / step)));
  };

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 24 : 360;
    track.scrollTo({ left: i * step, behavior: "smooth" });
  };

  return (
    <section id="servicios" className="bg-white py-20 sm:py-40">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Título a la izquierda, texto de apoyo a la derecha */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <h2 className={`max-w-1xl font-serif text-4xl font-extralight leading-[1.1] tracking-tight sm:text-6xl ${reveal}`}>
            Nuestros
           
            Servicios
          </h2>
          <p
            className={`max-w-lg text-base leading-relaxed text-black/60 sm:text-lg ${reveal}`}
            style={{ transitionDelay: visible ? "150ms" : "0ms" }}
          >
            Impulsa tu negocio con soluciones digitales diseñadas a tu medida,
            desde una web corporativa hasta una aplicación completa — todo con
            un mismo equipo.
          </p>
        </div>

        {/* Carrusel de servicios */}
        <div
          ref={trackRef}
          onScroll={onScroll}
          onMouseEnter={() => (pausedRef.current = true)}
          onMouseLeave={() => (pausedRef.current = false)}
          className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {SERVICES.map((s, i) => (
            <a
              key={s.title}
              href="#contacto"
              className={`group relative h-[480px] w-[330px] flex-none snap-start overflow-hidden rounded-xl bg-black text-white transition-all duration-700 ease-out hover:-translate-y-2 hover:shadow-2xl sm:w-[350px] ${
                visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
              }`}
              style={{ transitionDelay: visible ? `${200 + i * 150}ms` : "0ms" }}
            >
              {/* Imagen de fondo con zoom al pasar el mouse */}
              <img
                src={s.img}
                alt={s.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-100 transition duration-700 group-hover:scale-110 group-hover:opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/5 to-black/30" />

              {/* Texto arriba */}
              <div className="relative p-7">
                <h3 className="text-2xl max-w-2xl font-serif text-xl font-extralight leading-[1.1] tracking-tight sm:text-3xl italic">{s.title}</h3>
                <p className="mt-3 max-w-[26ch] text-sm leading-relaxed text-white/80">
                  {s.desc}
                </p>
              </div>

              {/* Flecha abajo a la derecha */}
              <div className="absolute bottom-6 right-6 transition-transform duration-300 group-hover:translate-x-1.5">
                <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* Indicadores y flechas */}
        <div
          className={`mt-6 flex items-center justify-between ${reveal}`}
          style={{ transitionDelay: visible ? "400ms" : "0ms" }}
        >
          <div className="flex flex-1 justify-center gap-2">
            {SERVICES.map((s, i) => (
              <button
                key={s.title}
                onClick={() => goTo(i)}
                aria-label={s.title}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? "w-8 bg-black" : "w-2 bg-black/25 hover:bg-black/50"
                }`}
              />
            ))}
          </div>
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
      </div>
    </section>
  );
}
