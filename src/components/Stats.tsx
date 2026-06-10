const STATS = [
  { value: "+14 M", label: "clientes emprendedores" },
  { value: "+36 MM$", label: "ganado por emprendedores" },
  { value: "+200", label: "países y territorios" },
];

export default function Stats() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mx-auto max-w-3xl text-center text-3xl font-extrabold tracking-tight sm:text-5xl">
          Únete a millones de emprendedores que gestionan sus negocios en
          Squarespace
        </h2>
        <div className="mt-16 grid grid-cols-1 gap-10 text-center sm:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="text-5xl font-extrabold tracking-tight sm:text-6xl">
                {s.value}
              </p>
              <p className="mt-3 text-base text-black/60">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
