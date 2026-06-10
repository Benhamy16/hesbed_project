import { useEffect, useRef, useState } from "react";

type Group = { heading: string; links: string[] };
type Card = { title: string; desc: string };
type Menu = {
  label: string;
  groups: Group[];
  aside?: { heading: string; cards: Card[] }[];
  footerLink?: string;
};

const MENUS: Menu[] = [
  {
    label: "Productos",
    groups: [
      {
        heading: "Sitio web",
        links: [
          "Sitios web",
          "Plantillas web",
          "Creador de sitios web con IA",
          "Diseño inteligente",
          "Comercio electrónico",
          "Portafolios",
          "Blogs",
          "Analytics",
        ],
      },
      {
        heading: "Empresa",
        links: [
          "Servicios",
          "Tiendas online",
          "Facturación",
          "Reserva de citas",
          "Productos digitales",
          "Donaciones",
          "Soluciones financieras",
        ],
      },
      {
        heading: "Marketing",
        links: [
          "Herramientas de marketing",
          "Email Marketing",
          "Herramientas para SEO",
          "Herramientas gratuitas",
          "Búsqueda de dominios",
          "Transferencia de dominios",
          "Correo empresarial",
        ],
      },
    ],
    aside: [
      {
        heading: "Para negocios en crecimiento",
        cards: [
          {
            title: "Squarespace Premium",
            desc: "Nuestras funciones más avanzadas, cargos por procesamiento más bajos y Atención al Cliente prioritaria",
          },
        ],
      },
      {
        heading: "Para trabajadores autónomos y agencias",
        cards: [
          {
            title: "Squarespace para profesionales",
            desc: "Potente para profesionales, fácil para los clientes",
          },
          {
            title: "Circle",
            desc: "El programa de socios para autónomos y agencias",
          },
        ],
      },
    ],
    footerLink: "Ver todas las funciones",
  },
  {
    label: "Soluciones",
    groups: [
      {
        heading: "Por sector",
        links: [
          "Servicios creativos",
          "Profesionales",
          "Educación",
          "Belleza",
          "Deportes",
        ],
      },
      {
        heading: "",
        links: [
          "Salud",
          "Servicios para el hogar",
          "Eventos",
          "ONG",
          "Personal",
        ],
      },
    ],
  },
  {
    label: "Recursos",
    groups: [
      {
        heading: "Aprende",
        links: ["Centro de ayuda", "Foro", "Seminarios web", "Blog"],
      },
      {
        heading: "Conecta",
        links: ["Experts", "Ejemplos de clientes", "Estado del sistema"],
      },
    ],
  },
];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`ml-1.5 h-2.5 w-2.5 transition-transform ${open ? "rotate-180" : ""}`}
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

  const solid = open !== null || mobileOpen || scrolled;
  const activeMenu = MENUS.find((m) => m.label === open);

  return (
    <header
      ref={navRef}
      onMouseLeave={() => setOpen(null)}
      className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${
        solid ? "bg-black" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-[1700px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <a href="#" className="flex items-center gap-2.5 text-lg font-semibold tracking-[0.08em]">
          {/* Marca abstracta inspirada en el logo */}
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 14l8-8a4 4 0 016 6l-2 2M20 10l-8 8a4 4 0 01-6-6l2-2" />
          </svg>
          Hesed
        </a>

        {/* Menú escritorio */}
        <div className="hidden items-center gap-2 lg:flex">
          {MENUS.map((m) => (
            <button
              key={m.label}
              onClick={() => setOpen(open === m.label ? null : m.label)}
              onMouseEnter={() => setOpen(m.label)}
              className={`flex items-center rounded-md px-4 py-2 text-[13px] font-semibold uppercase tracking-[0.12em] transition hover:opacity-100 ${
                open && open !== m.label ? "opacity-60" : "opacity-100"
              }`}
            >
              {m.label}
              <Chevron open={open === m.label} />
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-7 lg:flex">
        
          <a
            href="#"
            className="bg-white px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-black transition hover:bg-white/85"
          >
            Empezar
          </a>
        </div>

        {/* Botón menú móvil */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-md p-2 hover:bg-white/10 lg:hidden"
          aria-label="Abrir menú"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {/* Mega-menú oscuro */}
      {activeMenu && (
        <div className="absolute left-1/2 top-full hidden w-full max-w-5xl -translate-x-1/2 px-4 pt-1 lg:block">
          <div className="rounded-xl bg-[#161616] p-10 shadow-2xl ring-1 ring-white/10">
            <div className="flex gap-12">
              <div className="flex flex-1 gap-12">
                {activeMenu.groups.map((g, gi) => (
                  <div key={gi} className="min-w-36">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
                      {g.heading || " "}
                    </p>
                    <ul className="mt-5 space-y-3.5">
                      {g.links.map((link) => (
                        <li key={link}>
                          <a href="#" className="text-[15px] text-white/90 hover:underline">
                            {link}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {activeMenu.aside && (
                <div className="w-80 border-l border-white/10 pl-10">
                  {activeMenu.aside.map((section) => (
                    <div key={section.heading} className="mb-7 last:mb-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
                        {section.heading}
                      </p>
                      <div className="mt-4 space-y-3">
                        {section.cards.map((card) => (
                          <a
                            key={card.title}
                            href="#"
                            className="block rounded-lg bg-white/[0.06] p-4 transition hover:bg-white/[0.12]"
                          >
                            <p className="text-[15px] font-medium">{card.title}</p>
                            <p className="mt-1 text-[12px] leading-relaxed text-white/55">
                              {card.desc}
                            </p>
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {activeMenu.footerLink && (
              <a
                href="#"
                className="mt-10 inline-block text-[15px] text-white/90 hover:underline"
              >
                {activeMenu.footerLink}
              </a>
            )}
          </div>
        </div>
      )}

      {/* Menú móvil */}
      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-white/15 bg-black px-4 pb-6 lg:hidden">
          {MENUS.map((m) => (
            <div key={m.label} className="border-b border-white/10 py-2">
              <details>
                <summary className="cursor-pointer py-2 text-base font-medium">
                  {m.label}
                </summary>
                <div className="pb-2 pl-4">
                  {m.groups.flatMap((g) => g.links).map((item) => (
                    <a key={item} href="#" className="block py-2 text-sm text-white/70">
                      {item}
                    </a>
                  ))}
                </div>
              </details>
            </div>
          ))}
          <div className="mt-4 flex flex-col gap-3">
            <a href="#" className="text-center text-sm font-medium">
              Iniciar sesión
            </a>
            <a
              href="#"
              className="bg-white px-5 py-3 text-center text-sm font-semibold uppercase tracking-widest text-black"
            >
              Empezar
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
