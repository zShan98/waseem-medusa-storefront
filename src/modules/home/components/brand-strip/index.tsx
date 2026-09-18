const brands = ["APPLE", "SAMSUNG", "JBL", "ANKER", "XIAOMI", "BELKIN"]

export default function BrandStrip() {
  return (
    <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4 overflow-x-auto pb-1">
        {brands.map((brand) => (
          <div
            key={brand}
            className="min-w-[120px] text-center text-lg font-semibold tracking-[0.16em] text-slate-400"
          >
            {brand}
          </div>
        ))}
      </div>
    </div>
  )
}
