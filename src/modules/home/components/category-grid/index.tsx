const categories = [
  { name: "Phone Cases", image: "https://images.unsplash.com/photo-1601784551446-20c9e07d7f5a?auto=format&fit=crop&w=900&q=80" },
  { name: "Chargers", image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80" },
  { name: "Audio", image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80" },
  { name: "Accessories", image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80" },
]

export default function CategoryGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {categories.map((category) => (
        <div
          key={category.name}
          className="group relative overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-slate-200"
        >
          <img
            src={category.image}
            alt={category.name}
            className="h-[340px] w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-200">
              New arrivals
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white">
              {category.name}
            </h3>
          </div>
        </div>
      ))}
    </div>
  )
}
