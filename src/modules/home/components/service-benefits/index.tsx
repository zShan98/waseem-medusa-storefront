const benefits = [
  { icon: "↗", label: "Free Shipping & Returns" },
  { icon: "◉", label: "Money Back Guarantee" },
  { icon: "24", label: "Online Support 24/7" },
  { icon: "▤", label: "Secure Payment" },
]

export default function ServiceBenefits() {
  return (
    <section aria-label="Shopping benefits" className="mx-auto grid max-w-[1440px] grid-cols-2 gap-y-4 border-b border-slate-100 px-4 py-5 md:grid-cols-4 md:px-6 lg:px-8">
      {benefits.map((benefit) => (
        <div key={benefit.label} className="flex items-center justify-center gap-2 text-[11px] font-semibold text-slate-800">
          <span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded-full text-sm font-bold text-[#4546e8]">{benefit.icon}</span>
          {benefit.label}
        </div>
      ))}
    </section>
  )
}
