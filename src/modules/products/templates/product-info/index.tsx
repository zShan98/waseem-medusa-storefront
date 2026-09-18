import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  return (
    <div id="product-info" className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-y-4">
        {product.collection && (
          <LocalizedClientLink
            href={`/collections/${product.collection.handle}`}
            className="text-xs font-semibold uppercase tracking-[0.22em] text-red-500 hover:text-red-400"
          >
            {product.collection.title}
          </LocalizedClientLink>
        )}

        <h2
          className="text-3xl font-semibold tracking-[-0.05em] text-slate-900 md:text-4xl"
          data-testid="product-title"
        >
          {product.title}
        </h2>

        <p
          className="whitespace-pre-line text-base leading-7 text-slate-600"
          data-testid="product-description"
        >
          {product.description}
        </p>
      </div>
    </div>
  )
}

export default ProductInfo
