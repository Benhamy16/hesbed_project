const REASONS = [
  { title: "Diseño moderno y profesional", desc: "Interfaces actuales y alineadas con tu marca para causar una gran primera impresión." },
  { title: "Desarrollo a medida", desc: "Cada proyecto se construye según tus necesidades, sin plantillas genéricas." },
  { title: "Optimización SEO", desc: "Sitios preparados para posicionarse en buscadores y atraer tráfico de calidad." },
  { title: "Sitios rápidos y seguros", desc: "Rendimiento optimizado y buenas prácticas de seguridad en cada entrega." },
  { title: "Soporte continuo", desc: "Te acompañamos después del lanzamiento con mantenimiento y mejoras." },
  { title: "Enfoque en resultados", desc: "Trabajamos con un objetivo claro: que tu inversión digital genere crecimiento real." },
];

export default function WhyUs() {
  return (
    <section className="bg-[#f5f4f0] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          ¿Por qué elegirnos?
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r, i) => (
            <div key={r.title} className="border-t border-black pt-6">
              <span className="text-sm font-semibold text-black/50">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-xl font-bold">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-black/60">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
