import { promos } from "@modules/home/data"

export default function PromoStrip() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {promos.map((promo) => (
        <div
          key={promo.title}
          className="group relative isolate flex min-h-[150px] items-center overflow-hidden rounded-[5px] bg-[#25272e] sm:min-h-[190px]"
        >
          <img
            src={promo.image}
            alt={promo.title}
            loading="lazy"
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
          <div className="max-w-[60%] p-5 text-white sm:p-7">
            <h3 className="text-lg font-bold leading-tight sm:text-2xl">{promo.title}</h3>
            <p className="mt-1 text-[10px] text-white/80 sm:text-xs">{promo.subtitle}</p>
            <a href="/store" className="mt-3 inline-flex rounded-full bg-white px-4 py-2 text-[10px] font-semibold text-[#242630]">Shop now</a>
          </div>
        </div>
      ))}
    </div>
  )
}
