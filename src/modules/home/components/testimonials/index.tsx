import { testimonials } from "@modules/home/data"

export default function Testimonials() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {testimonials.map((item) => (
        <article key={item.name} className="flex min-w-0 items-start gap-3">
          <img src={item.image} alt="" loading="lazy" className="h-10 w-10 shrink-0 rounded-full object-cover" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 text-[10px]">
              <h3 className="font-semibold text-slate-900">{item.name}</h3>
              <span className="text-slate-400">— {item.date}</span>
            </div>
            <p aria-label="Rated 5 out of 5" className="mt-1 text-[10px] leading-none text-[#f25454]">★★★★★</p>
            <p className="mt-2 text-[11px] leading-5 text-slate-600">{item.text}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
