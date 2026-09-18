const testimonials = [
  {
    name: "Ava M.",
    text: "The sound quality is crystal clear and the charging accessories are incredibly reliable. Definitely worth it.",
  },
  {
    name: "Noah T.",
    text: "Fast delivery, premium design, and the protection case feels even better than the price suggests.",
  },
  {
    name: "Sophia L.",
    text: "I bought a charger and headset together and the quality exceeded my expectations. I would order again.",
  },
]

export default function Testimonials() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {testimonials.map((item) => (
        <div key={item.name} className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm">
          <div className="mb-4 text-xl text-yellow-500">★★★★★</div>
          <p className="text-base leading-7 text-slate-600">“{item.text}”</p>
          <div className="mt-6 border-t border-slate-200 pt-4 text-sm font-semibold text-slate-900">
            {item.name}
          </div>
        </div>
      ))}
    </div>
  )
}
