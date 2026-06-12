import { useEffect, useState } from "react";

const LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Quiénes Somos", href: "#quienes-somos" },
  { label: "Servicios", href: "#servicios" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = mobileOpen || scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${
        solid ? "bg-black" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-24 max-w-[1700px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <a
          href="#inicio"
          className="flex items-center gap-3 font-['Inter'] text-lg font-semibold"
        >
          <img src="/Imagenes/Logo.png" alt="Hesed" className="h-12 w-auto" />
          <span>Hesed Corp</span>
        </a>

        {/* Menú escritorio */}
        <div className="hidden items-center gap-2 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="rounded-md px-4 py-2 text-[15px] font-['Inter'] font-medium opacity-90 transition hover:opacity-100"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-7 lg:flex">
          <a
            href="#contacto"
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

      {/* Menú móvil */}
      {mobileOpen && (
        <div className="border-t border-white/15 bg-black px-4 pb-6 lg:hidden">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="block border-b border-white/10 py-4 text-base font-medium"
            >
              {l.label}
            </a>
          ))}
          <div className="mt-4 flex flex-col gap-3">
            <a
              href="#contacto"
              onClick={() => setMobileOpen(false)}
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
