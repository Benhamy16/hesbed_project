import { useEffect, useRef, useState } from "react";

type MenuItem = { label: string; items?: string[] };

const MENU: MenuItem[] = [
  {
    label: "Productos",
    items: [
      "Sitios web",
      "Plantillas web",
      "Creador con IA",
      "Diseño inteligente",
      "Comercio electrónico",
      "Portafolios",
      "Blogs",
      "Analytics",
    ],
  },
  {
    label: "Soluciones",
    items: [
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
    label: "Recursos",
    items: ["Centro de ayuda", "Foro", "Seminarios web", "Blog", "Experts"],
  },
  { label: "Precios" },
];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`ml-1 h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`}
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M2 4l4 4 4-4" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpen(null);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <header
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open || mobileOpen ? "bg-white shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="text-lg font-extrabold tracking-tight">
          SQUARESPACE
        </a>

        {/* Menú escritorio */}
        <div className="hidden items-center gap-1 lg:flex">
          {MENU.map((m) =>
            m.items ? (
              <div key={m.label} className="relative">
                <button
                  onClick={() => setOpen(open === m.label ? null : m.label)}
                  onMouseEnter={() => setOpen(m.label)}
                  className="flex items-center rounded-md px-4 py-2 text-sm font-medium hover:bg-black/5"
                >
                  {m.label}
                  <Chevron open={open === m.label} />
                </button>
                {open === m.label && (
                  <div
                    onMouseLeave={() => setOpen(null)}
                    className="absolute left-0 top-full mt-1 w-64 rounded-xl border border-black/10 bg-white p-2 shadow-xl"
                  >
                    {m.items.map((item) => (
                      <a
                        key={item}
                        href="#"
                        className="block rounded-lg px-4 py-2.5 text-sm hover:bg-black/5"
                      >
                        {item}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a
                key={m.label}
                href="#"
                className="rounded-md px-4 py-2 text-sm font-medium hover:bg-black/5"
              >
                {m.label}
              </a>
            )
          )}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a href="#" className="text-sm font-medium hover:underline">
            Iniciar sesión
          </a>
          <a
            href="#"
            className="rounded-md bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-black/80"
          >
            Empezar
          </a>
        </div>

        {/* Botón menú móvil */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-md p-2 hover:bg-black/5 lg:hidden"
          aria-label="Abrir menú"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {/* Menú móvil */}
      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-black/10 bg-white px-4 pb-6 lg:hidden">
          {MENU.map((m) => (
            <div key={m.label} className="border-b border-black/5 py-2">
              {m.items ? (
                <details>
                  <summary className="cursor-pointer py-2 text-base font-medium">
                    {m.label}
                  </summary>
                  <div className="pb-2 pl-4">
                    {m.items.map((item) => (
                      <a key={item} href="#" className="block py-2 text-sm text-black/70">
                        {item}
                      </a>
                    ))}
                  </div>
                </details>
              ) : (
                <a href="#" className="block py-2 text-base font-medium">
                  {m.label}
                </a>
              )}
            </div>
          ))}
          <div className="mt-4 flex flex-col gap-3">
            <a href="#" className="text-center text-sm font-medium">
              Iniciar sesión
            </a>
            <a
              href="#"
              className="rounded-md bg-black px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Empezar
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
