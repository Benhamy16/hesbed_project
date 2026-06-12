const STEPS = [
  { title: "Análisis del proyecto", desc: "Conocemos tu negocio, tus objetivos y lo que necesitas lograr." },
  { title: "Diseño de propuesta", desc: "Definimos la estructura, el alcance y la dirección visual del proyecto." },
  { title: "Desarrollo", desc: "Construimos tu sitio o aplicación con tecnología moderna y código limpio." },
  { title: "Pruebas y optimización", desc: "Verificamos rendimiento, compatibilidad y experiencia en todos los dispositivos." },
  { title: "Lanzamiento", desc: "Publicamos tu proyecto y nos aseguramos de que todo funcione perfecto." },
  { title: "Soporte", desc: "Te acompañamos con mantenimiento y mejoras continuas tras el lanzamiento." },
];

export default function Process() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          Nuestro Proceso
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
