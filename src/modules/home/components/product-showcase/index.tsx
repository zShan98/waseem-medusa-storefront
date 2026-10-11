import ProductCard from "@modules/home/components/product-card"
import { dealProducts, HomeProduct } from "@modules/home/data"

export default function ProductShowcase({ products = dealProducts }: { products?: HomeProduct[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.name} product={product} />
      ))}
    </div>
  )
}
