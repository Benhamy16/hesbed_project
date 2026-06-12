import { useState } from "react";

function Field({
  name,
  label,
  type = "text",
  placeholder,
  required = false,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-md border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-white/50"
      />
    </div>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section id="contacto" className="bg-black py-20 text-white sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Contacto Rápido
          </h2>
          <p className="mt-6 max-w-md text-lg text-white/70">
            Cuéntanos sobre tu proyecto y te responderemos lo antes posible.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field name="nombre" label="Nombre" placeholder="Tu nombre" required />
            <Field name="empresa" label="Empresa" placeholder="Nombre de tu empresa" />
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field name="correo" type="email" label="Correo" placeholder="tu@empresa.com" required />
            <Field name="telefono" type="tel" label="Teléfono" placeholder="+51 999 999 999" />
          </div>
          <div>
            <label
              htmlFor="mensaje"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60"
            >
              Mensaje
            </label>
            <textarea
              id="mensaje"
              name="mensaje"
              rows={5}
              required
              placeholder="Cuéntanos sobre tu proyecto…"
              className="w-full resize-none rounded-md border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-white/50"
            />
          </div>
          <button
            type="submit"
            className="bg-white px-9 py-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-black transition hover:bg-white/85"
          >
            Solicitar Información
          </button>
          {sent && (
            <p className="text-sm text-white/80">
              ¡Gracias! Hemos recibido tu solicitud y te contactaremos pronto.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
