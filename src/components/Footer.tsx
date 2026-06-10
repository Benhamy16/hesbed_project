const COLUMNS: { title: string; links: string[] }[] = [
  {
    title: "Productos",
    links: [
      "Plantillas web",
      "Sitios web",
      "Dominios",
      "Creador con IA",
      "Diseño inteligente",
      "Tiendas online",
      "Servicios",
      "Facturación",
      "Reserva de citas",
      "Productos digitales",
      "Donaciones",
      "Pagos",
      "Marketing",
      "Correo profesional",
      "Lista de funciones",
      "Precios",
    ],
  },
  {
    title: "Soluciones",
    links: [
      "Servicios creativos",
      "Profesionales",
      "Educación",
      "Belleza",
      "Deportes",
      "Salud",
      "Servicios para el hogar",
      "Eventos",
      "ONG",
      "Personal",
    ],
  },
  {
    title: "Recursos",
    links: [
      "Ejemplos de clientes",
      "Squarespace Collection",
      "Extensions",
      "Blog",
      "Herramientas gratuitas",
      "Generador de nombres",
      "Logo Maker",
    ],
  },
  {
    title: "De Squarespace",
    links: ["Acuity Scheduling", "Bio Sites", "Unfold", "Email Marketing", "Squarespace Pro"],
  },
  {
    title: "Programas",
    links: ["Circle", "Afiliados", "Estudiantes"],
  },
  {
    title: "Ayuda",
    links: [
      "Centro de ayuda",
      "Foro",
      "Seminarios web",
      "Contrata a un Expert",
      "Blog para desarrolladores",
      "Plataforma para desarrolladores",
      "Estado del sistema",
    ],
  },
  {
    title: "Compañía",
    links: [
      "Quiénes somos",
      "Empleo",
      "Nuestra marca",
      "Accesibilidad",
      "Newsroom",
      "Sala de prensa",
      "Contáctanos",
    ],
  },
  {
    title: "Síguenos",
    links: ["Instagram", "YouTube", "LinkedIn", "Facebook", "X"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-bold">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-black/60 hover:text-black hover:underline">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-black/10 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <select
              aria-label="Idioma"
              className="rounded-md border border-black/20 px-3 py-2 text-sm"
              defaultValue="es"
            >
              <option value="es">Español</option>
              <option value="en">English</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
              <option value="it">Italiano</option>
              <option value="pt">Português</option>
            </select>
            <select
              aria-label="Moneda"
              className="rounded-md border border-black/20 px-3 py-2 text-sm"
              defaultValue="eur"
            >
              <option value="eur">EUR €</option>
              <option value="usd">USD $</option>
              <option value="mxn">MXN $</option>
            </select>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-black/50">
            <a href="#" className="hover:underline">Condiciones</a>
            <a href="#" className="hover:underline">Privacidad</a>
            <a href="#" className="hover:underline">Privacidad de datos</a>
            <a href="#" className="hover:underline">Asuntos legales UE</a>
            <a href="#" className="hover:underline">Medidas de seguridad</a>
          </div>
        </div>

        <p className="mt-8 text-xs text-black/40">
          © 2003–2026 Squarespace, Inc. — Réplica con fines educativos, sin
          afiliación con Squarespace.
        </p>
      </div>
    </footer>
  );
}
