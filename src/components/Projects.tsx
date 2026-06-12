const PROJECTS = [
  {
    title: "Web corporativa de servicios",
    category: "Web Corporativa",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Tienda virtual de productos",
    category: "E-commerce",
    img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Cafetería con reservas online",
    category: "Landing Page",
    img: "/Imagenes/Cafe_Web.png",
  },
  {
    title: "Plataforma de gestión interna",
    category: "Aplicación Web",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Projects() {
  return (
    <section className="bg-[#f5f4f0] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Proyectos Destacados
          </h2>
          <a
            href="#contacto"
            className="inline-block self-start bg-black px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-black/85 sm:self-auto"
          >
            Ver Portafolio Completo
          </a>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {PROJECTS.map((p) => (
            <article key={p.title} className="group overflow-hidden rounded-lg bg-white shadow-sm">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/50">
                  {p.category}
                </span>
                <h3 className="mt-1 text-xl font-bold">{p.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
