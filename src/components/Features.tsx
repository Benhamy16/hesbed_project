const FEATURES = [
  {
    title: "Extensions",
    desc: "Conecta herramientas de terceros para gestionar y hacer crecer tu negocio.",
  },
  {
    title: "Squarespace Payments",
    desc: "Acepta pagos de forma sencilla y segura, todo desde tu panel.",
  },
  {
    title: "Squarespace Capital",
    desc: "Accede a financiación flexible para impulsar tu negocio.",
  },
  {
    title: "Analytics",
    desc: "Mide el tráfico, las ventas y el comportamiento de tus visitantes.",
  },
  {
    title: "Edición de sitios web",
    desc: "Edita tu sitio con un sistema de arrastrar y soltar intuitivo.",
  },
  {
    title: "Diseño inteligente",
    desc: "Diseños que se adaptan automáticamente a tu contenido y marca.",
  },
  {
    title: "Correo empresarial",
    desc: "Correo profesional de Google Workspace con tu dominio.",
  },
  {
    title: "Dominios",
    desc: "Encuentra, compra y transfiere el dominio perfecto para tu marca.",
  },
  {
    title: "Optimización SEO",
    desc: "Herramientas integradas para posicionarte en los buscadores.",
  },
];

export default function Features() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
          Todo lo que necesitas en una sola plataforma
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="bg-white p-8 transition hover:bg-[#f5f4f0]">
              <h3 className="text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-black/60">{f.desc}</p>
              <a href="#" className="mt-4 inline-block text-sm font-semibold underline">
                Más información
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
