import { useState } from "react";

const QA = [
  {
    q: "¿Cómo creo un sitio web?",
    a: "Inicia una prueba gratis, elige una plantilla o usa el creador con IA, personaliza el diseño y publica. No necesitas saber programar.",
  },
  {
    q: "¿Cuánto cuesta crear un sitio web?",
    a: "Puedes empezar gratis. Los planes de pago comienzan con una suscripción mensual o anual que incluye alojamiento, plantillas y soporte.",
  },
  {
    q: "¿Puedo usar mi propio dominio?",
    a: "Sí. Puedes comprar un dominio nuevo o transferir y conectar uno que ya tengas.",
  },
  {
    q: "¿Cómo funciona el creador con IA?",
    a: "Respondes unas preguntas sobre tu marca y objetivos, y la IA genera un sitio base con diseño, textos e imágenes que luego puedes editar.",
  },
  {
    q: "¿Mi sitio aparecerá en Google?",
    a: "Todos los sitios incluyen herramientas SEO integradas: mapas del sitio automáticos, metadatos editables y URLs limpias.",
  },
  {
    q: "¿Incluye alojamiento web?",
    a: "Sí, todos los planes incluyen alojamiento gestionado, certificado SSL y un ancho de banda sin medición.",
  },
  {
    q: "¿Puedo vender productos online?",
    a: "Sí. Puedes vender productos físicos, digitales, servicios, suscripciones y contenido con paywall.",
  },
  {
    q: "¿Necesito saber programar?",
    a: "No. El editor es visual y de arrastrar y soltar, aunque también puedes inyectar código personalizado si lo deseas.",
  },
  {
    q: "¿Puedo cambiar de plantilla más adelante?",
    a: "Sí, puedes cambiar el diseño de tu sitio en cualquier momento sin perder tu contenido.",
  },
  {
    q: "¿Hay soporte en español?",
    a: "Sí, hay atención al cliente las 24 horas, además de un centro de ayuda, foro y seminarios web en español.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          Preguntas frecuentes
        </h2>
        <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
          {QA.map((item, i) => (
            <div key={item.q}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between py-5 text-left"
              >
                <span className="pr-4 text-base font-semibold sm:text-lg">
                  {item.q}
                </span>
                <svg
                  className={`h-5 w-5 flex-none transition-transform ${
                    open === i ? "rotate-45" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
              {open === i && (
                <p className="pb-5 text-sm leading-relaxed text-black/60 sm:text-base">
                  {item.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
