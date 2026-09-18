import React, { Suspense } from "react"

import ImageGallery from "@modules/products/components/image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

import ProductActionsWrapper from "./product-actions-wrapper"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
  images: HttpTypes.StoreProductImage[]
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
  images,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  return (
    <div className="bg-[#f7f5f2] py-8 text-slate-900">
      <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
        <div
          className="grid gap-8 lg:grid-cols-[0.8fr_1.4fr_0.8fr]"
          data-testid="product-container"
        >
          <div className="space-y-6 lg:pt-4">
            <ProductInfo product={product} />
            <div className="rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm">
              <ProductTabs product={product} />
            </div>
          </div>

          <div className="w-full">
            <ImageGallery images={images} />
          </div>

          <div className="lg:pt-4">
            <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
              <Suspense
                fallback={
                  <ProductActions
                    disabled={true}
                    product={product}
                    region={region}
                  />
                }
              >
                <ProductActionsWrapper id={product.id} region={region} />
              </Suspense>
            </div>
          </div>
        </div>

        <div
          className="mt-16 rounded-[30px] bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-8"
          data-testid="related-products-container"
        >
          <Suspense fallback={<SkeletonRelatedProducts />}>
            <RelatedProducts product={product} countryCode={countryCode} />
          </Suspense>
        </div>
      </div>
    </div>
  )
}

export default ProductTemplate
