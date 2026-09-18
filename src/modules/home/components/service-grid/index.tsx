const services = [
  {
    title: "Repair & Diagnostics",
    description: "Fast, professional repair and diagnostic checks for phones, tablets, and accessories.",
    icon: "🛠️",
  },
  {
    title: "Battery Replacement",
    description: "Restore your device's performance with high-quality battery upgrades and replacement services.",
    icon: "🔋",
  },
  {
    title: "Screen Protection",
    description: "Protect screens with premium film and glass solutions tailored to your device.",
    icon: "🧤",
  },
  {
    title: "Device Setup",
    description: "Complete device setup, migration, and optimization for home, work, and travel use.",
    icon: "⚙️",
  },
]

export default function ServiceGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {services.map((service) => (
        <div
          key={service.title}
          className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-2xl">
            <span>{service.icon}</span>
          </div>
          <h3 className="text-2xl font-semibold tracking-[-0.04em] text-slate-900">
            {service.title}
          </h3>
          <p className="mt-3 text-base leading-7 text-slate-600">{service.description}</p>
        </div>
      ))}
    </div>
  )
}
