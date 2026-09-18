const highlights = [
  {
    title: "Water Resistant",
    description: "Built to handle everyday spills and splashes.",
    icon: "💧",
  },
  {
    title: "Drop Tested",
    description: "Engineered for shock absorption and daily protection.",
    icon: "🛡️",
  },
  {
    title: "Fast Wireless Charging",
    description: "Quick, efficient power without the cable clutter.",
    icon: "⚡",
  },
]

export default function FeatureHighlights() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {highlights.map((item) => (
        <div
          key={item.title}
          className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm"
        >
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-2xl">
            <span>{item.icon}</span>
          </div>
          <h3 className="text-2xl font-semibold tracking-[-0.04em] text-slate-900">
            {item.title}
          </h3>
          <p className="mt-3 text-base text-slate-600">{item.description}</p>
        </div>
      ))}
    </div>
  )
}
