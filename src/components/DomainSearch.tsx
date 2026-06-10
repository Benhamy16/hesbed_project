import { useState } from "react";

export default function DomainSearch() {
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState<string | null>(null);

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) setSearched(query.trim().toLowerCase().replace(/\s+/g, ""));
  };

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          Encuentra el dominio perfecto
        </h2>
        <form onSubmit={search} className="mt-10 flex gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="text"
            placeholder="Busca tu dominio"
            className="w-full rounded-md border border-black/20 px-5 py-4 text-base outline-none transition focus:border-black"
          />
          <button
            type="submit"
            className="rounded-md bg-black px-8 py-4 text-base font-semibold text-white transition hover:bg-black/80"
          >
            Buscar
          </button>
        </form>
        {searched && (
          <div className="mt-6 rounded-xl border border-black/10 bg-[#f5f4f0] p-6 text-left">
            <p className="font-semibold">
              {searched}.com <span className="ml-2 text-green-700">Disponible</span>
            </p>
            <p className="mt-1 text-sm text-black/60">
              También disponibles: {searched}.es, {searched}.net, {searched}.shop
            </p>
          </div>
        )}
        <p className="mt-6 text-sm text-black/60">
          ¿Ya tienes un dominio?{" "}
          <a href="#" className="font-semibold underline">
            Transfiérelo ahora
          </a>
        </p>
      </div>
    </section>
  );
}
