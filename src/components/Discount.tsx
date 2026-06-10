import { useState } from "react";

export default function Discount() {
  const [showTerms, setShowTerms] = useState(false);

  return (
    <section className="bg-black py-20 text-white sm:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          Recibe un descuento del 20% en cualquier nuevo plan para sitios web
        </h2>
        <p className="mt-6 text-lg text-white/70">
          Por tiempo limitado. Usa este código al finalizar tu compra:
        </p>
        <div className="mx-auto mt-6 inline-block rounded-lg border border-dashed border-white/40 px-8 py-4 text-2xl font-bold tracking-widest">
          REPLICA20
        </div>
        <div className="mt-8">
          <a
            href="#"
            className="rounded-md bg-white px-8 py-4 text-base font-semibold text-black transition hover:bg-white/90"
          >
            Empezar
          </a>
        </div>
        <button
          onClick={() => setShowTerms(!showTerms)}
          className="mt-8 text-sm text-white/60 underline"
        >
          {showTerms ? "Ocultar condiciones" : "Ver condiciones de la oferta"}
        </button>
        {showTerms && (
          <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-white/50">
            La oferta es válida únicamente para nuevas suscripciones anuales de
            planes para sitios web. El descuento se aplica al primer pago y no es
            acumulable con otras promociones. Réplica con fines educativos.
          </p>
        )}
      </div>
    </section>
  );
}
