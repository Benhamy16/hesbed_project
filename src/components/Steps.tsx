const STEPS = [
  { title: "Inicia tu prueba gratis", desc: "Crea una cuenta y explora la plataforma sin compromiso." },
  { title: "Personaliza el diseño", desc: "Elige una plantilla o usa la IA y adáptala a tu marca." },
  { title: "Agrega páginas y funciones", desc: "Tienda, blog, reservas, donaciones y mucho más." },
  { title: "Crea tu contenido", desc: "Sube tus textos, imágenes y vídeos con el editor visual." },
  { title: "Publica y crece", desc: "Lanza tu sitio y atrae visitas con SEO y marketing." },
  { title: "Empieza a vender", desc: "Acepta pagos y gestiona pedidos desde tu panel." },
];

export default function Steps() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          Cómo crear una página web
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.title} className="border-t border-black pt-6">
              <span className="text-sm font-semibold text-black/50">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-black/60">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
