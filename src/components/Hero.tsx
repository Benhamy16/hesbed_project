import { useEffect, useState } from "react";

type SiteCard = {
  brand: string;
  navLeft: string[];
  navRight: string;
  images: string[];
  overlay?: string;
  overlayClass?: string;
  monogram?: string;
  headerClass: string;
};

// Mockups de sitios web reales que rotan en el carrusel, como en la página original
const CARDS: SiteCard[] = [
  {
    brand: "STAY BLADES",
    navLeft: ["Sear", "Services", "Gallery"],
    navRight: "Book now",
    images: [
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80",
    ],
    overlay: "Stay Blades",
    overlayClass: "font-serif italic text-5xl sm:text-6xl",
    headerClass: "bg-[#16140f] text-[#e8e3d8]",
  },
  {
    brand: "TERRA HUES",
    navLeft: ["Shop", "Limited Edition"],
    navRight: "Cart (0)",
    images: [
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80",
    ],
    monogram: "th",
    headerClass: "bg-white text-black",
  },
  {
    brand: "YOUNG HOOP",
    navLeft: ["About", "Programs", "Coaches"],
    navRight: "Join",
    images: [
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80",
    ],
    overlay: "Basketball All Summer",
    overlayClass: "font-extrabold text-4xl sm:text-5xl tracking-tight text-[#e9d8a6]",
    headerClass: "bg-[#3a1f1f] text-[#e9d8a6]",
  },
  {
    brand: "CASA VERDE",
    navLeft: ["Tienda", "Cuidados", "Blog"],
    navRight: "Carrito (0)",
    images: [
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=80",
    ],
    overlay: "Casa Verde",
    overlayClass: "font-light text-5xl sm:text-6xl tracking-wide",
    headerClass: "bg-[#1d2b1f] text-[#e4ecdf]",
  },
  {
    brand: "NOTA & CO",
    navLeft: ["Clases", "Conciertos", "Sobre mí"],
    navRight: "Reservar",
    images: [
      "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=1200&q=80",
    ],
    overlay: "Nota & Co",
    overlayClass: "font-serif text-5xl sm:text-6xl",
    headerClass: "bg-black text-white",
  },
];

const GAP = 40;

function useCardWidth() {
  const calc = () => Math.min(680, Math.round(window.innerWidth * 0.82));
  const [w, setW] = useState(calc);
  useEffect(() => {
    const onResize = () => setW(calc());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return w;
}

function MockSite({ card }: { card: SiteCard }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-2xl">
      {/* Mini barra de navegación del sitio ficticio */}
      <div
        className={`flex items-center justify-between px-5 py-3 text-[9px] uppercase tracking-[0.18em] sm:text-[10px] ${card.headerClass}`}
      >
        <div className="flex gap-3">
          {card.navLeft.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
        <span className="font-semibold tracking-[0.35em]">{card.brand}</span>
        <span>{card.navRight}</span>
      </div>

      {/* Cuerpo del sitio ficticio */}
      <div className="relative flex flex-1">
        {card.images.map((img) => (
          <img
            key={img}
            src={img}
            alt={card.brand}
            className="h-full min-w-0 flex-1 object-cover"
            draggable={false}
          />
        ))}
        {card.monogram && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white text-4xl lowercase text-white sm:h-28 sm:w-28">
              {card.monogram}
            </div>
          </div>
        )}
        {card.overlay && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 px-6 text-center text-white">
            <span className={card.overlayClass}>{card.overlay}</span>
          </div>
        )}
      </div>
    </div>
  );
}

const N = CARDS.length;
// Tres copias de las tarjetas: se navega siempre por la copia central y,
// al cruzar un borde, se salta una copia entera sin animación. Así siempre
// hay tarjetas visibles a ambos lados y nunca aparecen huecos negros.
const LOOP_CARDS = [...CARDS, ...CARDS, ...CARDS];

export default function Hero() {
  const [current, setCurrent] = useState(N);
  const [isJumping, setIsJumping] = useState(false);
  const cardW = useCardWidth();
  const cardH = Math.round(cardW * 0.62);
  const realIndex = ((current % N) + N) % N;

  useEffect(() => {
    const id = setInterval(() => setCurrent((c) => c + 1), 5000);
    return () => clearInterval(id);
  }, []);

  // Al terminar la animación cerca de un borde, recoloca en la copia central
  useEffect(() => {
    if (current >= 2 * N || current < N) {
      const t = window.setTimeout(() => {
        setIsJumping(true);
        setCurrent(current >= 2 * N ? current - N : current + N);
      }, 900);
      return () => window.clearTimeout(t);
    }
  }, [current]);

  useEffect(() => {
    if (!isJumping) return;
    const id = requestAnimationFrame(() => setIsJumping(false));
    return () => cancelAnimationFrame(id);
  }, [isJumping]);

  const prev = () => setCurrent((c) => c - 1);
  const next = () => setCurrent((c) => c + 1);

  return (
    <section className="relative min-h-screen overflow-hidden bg-black pt-20 text-white">
      {/* Fondo difuminado: la imagen de la tarjeta activa, con crossfade.
          Así el fondo se aclara u oscurece según el slide actual. */}
      {CARDS.map((card, i) => (
        <img
          key={card.brand}
          src={card.images[0]}
          alt=""
          aria-hidden
          className={`absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-[0.55] transition-opacity duration-1000 ${
            i === realIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/60" />

      <div className="relative z-10 flex flex-col items-center px-4 pb-16 pt-24 sm:pt-32">
        <h1 className="max-w-4xl text-center text-4xl font-light leading-tight tracking-tight sm:text-6xl">
          Transformamos ideas
          <br />
          que generan resultados
        </h1>
        <a
          href="#plantillas"
          className="mt-9 bg-white px-9 py-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-black transition hover:bg-white/85"
        >
          Comenzar
        </a>

        {/* Carrusel de mockups con desplazamiento suave */}
        <div className="relative mt-10 w-full" style={{ height: cardH }}>
          <div
            className={`absolute top-0 flex ${
              isJumping ? "transition-none" : "transition-transform duration-[900ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]"
            }`}
            style={{
              gap: GAP,
              left: `calc(50% - ${cardW / 2}px)`,
              transform: `translateX(${-current * (cardW + GAP)}px)`,
            }}
          >
            {LOOP_CARDS.map((card, i) => (
              <div
                key={`${card.brand}-${i}`}
                onClick={() => setCurrent(i)}
                className={`flex-none cursor-pointer ${
                  isJumping
                    ? "transition-none"
                    : "transition-all duration-[900ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]"
                } ${
                  i === current ? "scale-100 opacity-100" : "scale-[0.92] opacity-50"
                }`}
                style={{ width: cardW, height: cardH }}
              >
                <MockSite card={card} />
              </div>
            ))}
          </div>

          {/* Flechas */}
          <button
            onClick={prev}
            aria-label="Anterior"
            className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white backdrop-blur transition hover:bg-white/35 sm:left-8"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            onClick={next}
            aria-label="Siguiente"
            className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white backdrop-blur transition hover:bg-white/35 sm:right-8"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>

        {/* Indicadores */}
        <div className="mt-8 flex gap-2">
          {CARDS.map((c, i) => (
            <button
              key={c.brand}
              onClick={() => setCurrent(N + i)}
              aria-label={c.brand}
              className={`h-1.5 rounded-full transition-all ${
                i === realIndex ? "w-6 bg-white" : "w-1.5 bg-white/40"
              }`}
            />
          ))}
        </div>

        <p className="mt-12 text-sm text-white/70">
          Únete a millones de emprendedores que gestionan sus negocios en Squarespace.
        </p>
      </div>
    </section>
  );
}
