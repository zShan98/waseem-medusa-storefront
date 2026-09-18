const promos = [
  {
    title: "AUDIO ESSENTIALS",
    subtitle: "Premium sound for every moment",
    image:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "TRAVEL READY",
    subtitle: "Charge faster and smarter",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80",
  },
]

export default function PromoStrip() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {promos.map((promo) => (
        <div
          key={promo.title}
          className="group relative overflow-hidden rounded-[28px] bg-slate-900"
        >
          <img
            src={promo.image}
            alt={promo.title}
            className="h-[320px] w-full object-cover opacity-80 transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/30 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-8 text-white md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-300">
              {promo.title}
            </p>
            <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em]">
              {promo.subtitle}
            </h3>
            <button className="mt-6 inline-flex w-fit items-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-red-500 hover:text-white">
              Shop now
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
