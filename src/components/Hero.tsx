import { useEffect, useState } from "react";

const SLIDES = [
  {
    label: "Plantas",
    img: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1600&q=80",
  },
  {
    label: "Básquet",
    img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1600&q=80",
  },
  {
    label: "Piano",
    img: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=1600&q=80",
  },
  {
    label: "Peluquería",
    img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80",
  },
  {
    label: "Cerámica",
    img: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1600&q=80",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCurrent((c) => (c + 1) % SLIDES.length), 5000);
    return () => clearInterval(id);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setCurrent((c) => (c + 1) % SLIDES.length);

  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden">
      {SLIDES.map((s, i) => (
        <img
          key={s.label}
          src={s.img}
          alt={s.label}
          className={`hero-slide absolute inset-0 h-full w-full object-cover ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center text-white">
        <h1 className="max-w-4xl text-5xl font-extrabold leading-tight tracking-tight sm:text-7xl">
          Un sitio web lo hace realidad
        </h1>
        <p className="mt-6 text-lg font-medium sm:text-xl">
          Empieza gratis. No se requiere tarjeta de crédito.
        </p>
        <a
          href="#plantillas"
          className="mt-8 rounded-md bg-white px-8 py-4 text-base font-semibold text-black transition hover:bg-white/90"
        >
          Comenzar
        </a>
      </div>

      {/* Controles del carrusel */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-4">
        <button
          onClick={prev}
          aria-label="Anterior"
          className="rounded-full bg-white/20 p-2 text-white backdrop-blur transition hover:bg-white/40"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <div className="flex gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.label}
              onClick={() => setCurrent(i)}
              aria-label={s.label}
              className={`h-2 w-2 rounded-full transition ${
                i === current ? "bg-white" : "bg-white/40"
              }`}
            />
          ))}
        </div>
        <button
          onClick={next}
          aria-label="Siguiente"
          className="rounded-full bg-white/20 p-2 text-white backdrop-blur transition hover:bg-white/40"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
