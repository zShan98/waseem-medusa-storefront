import { Suspense } from "react"

import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import StoreHero from "@modules/store/components/store-hero"

import PaginatedProducts from "./paginated-products"

const StoreTemplate = ({
  sortBy,
  page,
  countryCode,
}: {
  sortBy?: SortOptions
  page?: string
  countryCode: string
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  return (
    <div className="bg-[#f7f5f2] py-8 text-slate-900" data-testid="category-container">
      <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
        <StoreHero />

        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-start">
          <aside className="lg:w-[280px]">
            <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
              <RefinementList sortBy={sort} />
            </div>
          </aside>

          <div className="w-full">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-500">
                  Collection
                </p>
                <h1 className="mt-2 text-3xl font-semibold tracking-[-0.05em] text-slate-900" data-testid="store-page-title">
                  All products
                </h1>
              </div>
            </div>

            <Suspense fallback={<SkeletonProductGrid />}>
              <PaginatedProducts
                sortBy={sort}
                page={pageNumber}
                countryCode={countryCode}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StoreTemplate
