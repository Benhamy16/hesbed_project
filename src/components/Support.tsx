export default function Support() {
  return (
    <section className="bg-[#f5f4f0] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          Atención al cliente las 24 horas
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <a
            href="#"
            className="rounded-2xl bg-white p-8 shadow-sm transition hover:shadow-lg"
          >
            <h3 className="text-xl font-bold">Centro de ayuda</h3>
            <p className="mt-2 text-sm text-black/60">
              Guías, vídeos y respuestas a las preguntas más comunes, disponibles
              en cualquier momento.
            </p>
            <span className="mt-4 inline-block text-sm font-semibold underline">
              Visitar el centro de ayuda
            </span>
          </a>
          <a
            href="#"
            className="rounded-2xl bg-white p-8 shadow-sm transition hover:shadow-lg"
          >
            <h3 className="text-xl font-bold">Seminarios web</h3>
            <p className="mt-2 text-sm text-black/60">
              Sesiones en directo y bajo demanda para aprender a sacar el máximo
              partido a tu sitio.
            </p>
            <span className="mt-4 inline-block text-sm font-semibold underline">
              Ver seminarios
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
