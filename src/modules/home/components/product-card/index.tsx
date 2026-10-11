import { HomeProduct } from "@modules/home/data"

export default function ProductCard({ product }: { product: HomeProduct }) {
  return (
    <article className="min-w-0 overflow-hidden rounded-[4px] bg-[#f5f5f6]">
      <div className="relative aspect-square overflow-hidden bg-[#f5f5f6] p-2 sm:p-4">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain mix-blend-multiply"
        />
        {product.badge && (
          <span className="absolute left-2 top-2 rounded-full bg-[#f25454] px-2 py-0.5 text-[8px] font-bold uppercase text-white">
            {product.badge}
          </span>
        )}
      </div>
      <div className="px-2 pb-3 text-center sm:px-3">
        <div aria-label="Available colors" className="mb-1.5 flex h-3 items-center justify-center gap-1">
          {product.colors?.map((color) => (
            <span key={color} className="h-2 w-2 rounded-full border border-black/10" style={{ backgroundColor: color }} />
          ))}
        </div>
        <p className="text-[9px] uppercase text-slate-400">{product.category}</p>
        <h3 className="mt-1 truncate text-[11px] font-medium text-slate-900" title={product.name}>{product.name}</h3>
        <p aria-label="Rated 5 out of 5" className="mt-1 text-[10px] leading-none text-amber-500">★★★★★</p>
        <p className="mt-1 text-[11px] font-semibold text-slate-900">
          {product.price}{" "}
          {product.oldPrice && <span className="font-normal text-slate-500 line-through">{product.oldPrice}</span>}
        </p>
      </div>
    </article>
  )
}
