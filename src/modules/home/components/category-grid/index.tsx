import { categories as categoryItems } from "@modules/home/data"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {categoryItems.map((category) => (
        <LocalizedClientLink
          href={`/categories/${category.name.toLowerCase().replaceAll(" ", "-")}`}
          key={category.name}
          className="group min-w-0 text-center"
        >
          <div className="flex aspect-square items-center justify-center overflow-hidden rounded-[4px] bg-[#f5f5f6] p-3">
            <img src={category.image} alt="" loading="lazy" className="h-full w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105" />
          </div>
          <h3 className="mt-2 truncate text-[11px] font-semibold text-slate-900">{category.name}</h3>
          <p className="text-[10px] text-slate-500">{category.count}</p>
        </LocalizedClientLink>
      ))}
    </div>
  )
}
