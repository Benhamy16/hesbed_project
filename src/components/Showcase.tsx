const SITES = [
  {
    domain: "samfresquez.com",
    img: "https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&w=900&q=80",
  },
  {
    domain: "franklygoodcoffee.com",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
  },
  {
    domain: "estudioverde.es",
    img: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80",
  },
  {
    domain: "lacasapanadera.com",
    img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    domain: "atelierluz.com",
    img: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=900&q=80",
  },
  {
    domain: "yogaconmarta.es",
    img: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Showcase() {
  return (
    <section className="bg-[#f5f4f0] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          Con la confianza de 14 millones
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-black/60">
          Sitios web hechos con Squarespace por emprendedores de todo el mundo.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SITES.map((s) => (
            <a key={s.domain} href="#" className="group">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src={s.img}
                  alt={s.domain}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-3 text-sm font-semibold underline-offset-4 group-hover:underline">
                {s.domain}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
