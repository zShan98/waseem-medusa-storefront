const products = [
  {
    name: "Galaxy Buds2 Pro",
    category: "Audio",
    price: "$179",
    oldPrice: "$229",
    image:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "MagSafe Wireless Charger",
    category: "Chargers",
    price: "$49",
    oldPrice: "$69",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Galaxy S24 Case",
    category: "Phone Cases",
    price: "$29",
    oldPrice: "$39",
    image:
      "https://images.unsplash.com/photo-1601784551446-20c9e07d7f5a?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Clear Screen Protector",
    category: "Protection",
    price: "$19",
    oldPrice: "$29",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
  },
]

export default function ProductShowcase() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {products.map((product) => (
        <article
          key={product.name}
          className="group overflow-hidden rounded-[26px] bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="relative overflow-hidden bg-slate-100">
            <img
              src={product.image}
              alt={product.name}
              className="h-[260px] w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span className="absolute left-4 top-4 rounded-full bg-red-500 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
              Hot
            </span>
          </div>
          <div className="space-y-4 p-5">
            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              <span>{product.category}</span>
              <span>★★★★★</span>
            </div>
            <h3 className="text-xl font-semibold tracking-[-0.04em] text-slate-900">
              {product.name}
            </h3>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl font-semibold text-slate-900">{product.price}</span>
              <span className="text-slate-400 line-through">{product.oldPrice}</span>
            </div>
            <button className="w-full rounded-full border border-slate-300 bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-red-500">
              Add to cart
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}
