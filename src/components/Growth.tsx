const CARDS = [
  {
    title: "Ofrece servicios",
    desc: "Promociona tu experiencia y tus ofertas, y recopila información de los asistentes.",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Vende productos",
    desc: "Comercializa tus productos, acepta pagos y gestiona pedidos desde un solo lugar.",
    img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Factura a tus clientes",
    desc: "Crea propuestas, contratos y facturas profesionales en minutos.",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Acepta reservas",
    desc: "Reservas de citas sin inconvenientes con un calendario automatizado.",
    img: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Recibe donaciones",
    desc: "Lanza campañas de recaudación y acepta donaciones para tu causa.",
    img: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Monetiza tus contenidos",
    desc: "Ofrece acceso exclusivo, genera ingresos recurrentes y construye comunidad.",
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Publica tus ideas",
    desc: "Crea un blog, aumenta tus lectores y agrega paywalls a tu contenido.",
    img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Muestra tu trabajo",
    desc: "Un portafolio para destacar tus proyectos y compartir tu historia.",
    img: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Growth() {
  return (
    <section className="bg-[#f5f4f0] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          Haz crecer tu negocio
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-black/60">
          Todo lo que necesitas para vender, reservar, facturar y publicar, en
          una sola plataforma.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c) => (
            <a
              key={c.title}
              href="#"
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-lg"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={c.img}
                  alt={c.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-black/60">
                  {c.desc}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
