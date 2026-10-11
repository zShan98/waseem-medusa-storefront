import CategoryGrid from "@modules/home/components/category-grid"
import HomeHero from "@modules/home/components/home-hero"
import InstagramGrid from "@modules/home/components/instagram-grid"
import LatestPosts from "@modules/home/components/latest-posts"
import ProductCard from "@modules/home/components/product-card"
import ProductShowcase from "@modules/home/components/product-showcase"
import PromoStrip from "@modules/home/components/promo-strip"
import ServiceBenefits from "@modules/home/components/service-benefits"
import SectionHeading from "@modules/home/components/section-heading"
import Testimonials from "@modules/home/components/testimonials"
import { bundleProducts, featuredProducts } from "@modules/home/data"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function HomePage() {
  return (
    <div className="bg-white text-slate-900">
      <HomeHero />
      <ServiceBenefits />

      <section className="mx-auto max-w-[1440px] px-4 py-7 md:px-6 lg:px-8">
        <SectionHeading title="Popular Categories" />
        <div className="mt-4"><CategoryGrid /></div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-5 md:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <SectionHeading title="Hurry Up Deals" />
          <p className="text-[11px] text-slate-600">Offer ends soon <span className="ml-2 rounded bg-[#f5f5f6] px-2 py-1 font-bold text-slate-900">Limited time</span></p>
        </div>
        <div className="mt-4"><ProductShowcase /></div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-5 md:px-6 lg:px-8">
        <div className="mb-3"><SectionHeading title="More Great Deals" /></div>
        <PromoStrip />
      </section>

      <div aria-label="Storewide offer" className="my-4 overflow-hidden bg-[#4546e8] py-2 text-center text-[9px] font-semibold uppercase tracking-[0.1em] text-white">
        <p>Free shipping on all orders · No minimum purchase · Free shipping on all orders · No minimum purchase</p>
      </div>

      <section className="mx-auto max-w-[1440px] px-4 py-6 md:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SectionHeading title="Featured Products" />
          <nav aria-label="Featured product categories" className="flex gap-2 text-[9px] font-semibold uppercase">
            <LocalizedClientLink href="/categories/phone-cases" className="rounded-full bg-[#4546e8] px-3 py-1.5 text-white">Cases</LocalizedClientLink>
            <LocalizedClientLink href="/categories/chargers" className="rounded-full border border-slate-200 px-3 py-1.5">Chargers</LocalizedClientLink>
            <LocalizedClientLink href="/categories/cables" className="rounded-full border border-slate-200 px-3 py-1.5">Cables</LocalizedClientLink>
          </nav>
        </div>
        <div className="mt-4"><ProductShowcase products={featuredProducts} /></div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-6 md:px-6 lg:px-8">
        <SectionHeading title="Bundle Products" />
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="flex min-h-[200px] flex-col items-center justify-center rounded-[5px] bg-[#5051e8] px-4 py-6 text-center text-white sm:min-h-0">
            <h3 className="text-base font-bold leading-5 sm:text-lg">Buy in bulk for your business and get volume discounts!</h3>
            <LocalizedClientLink href="/store" className="mt-4 rounded-full bg-[#242630] px-4 py-2 text-[10px] font-semibold text-white">Shop now</LocalizedClientLink>
          </div>
          {bundleProducts.map((product) => <ProductCard key={product.name} product={product} />)}
        </div>
        <div className="mt-3 flex justify-center">
          <LocalizedClientLink href="/store" className="w-full max-w-md rounded-full bg-[#242630] px-5 py-2.5 text-center text-[9px] font-semibold uppercase text-white">Explore bundle offers</LocalizedClientLink>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-7 md:px-6 lg:px-8">
        <SectionHeading title="Latest Posts" />
        <div className="mt-4"><LatestPosts /></div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-6 md:px-6 lg:px-8">
        <SectionHeading title="Customers Testimonials" />
        <div className="mt-4"><Testimonials /></div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-6 md:px-6 lg:px-8">
        <SectionHeading title="From Instagram" />
        <div className="mt-4"><InstagramGrid /></div>
      </section>
    </div>
  )
}
