import BrandStrip from "@modules/home/components/brand-strip"
import CategoryGrid from "@modules/home/components/category-grid"
import FeatureHighlights from "@modules/home/components/feature-highlights"
import Newsletter from "@modules/home/components/newsletter"
import ProductShowcase from "@modules/home/components/product-showcase"
import PromoStrip from "@modules/home/components/promo-strip"
import RepairCTA from "@modules/home/components/repair-cta"
import SectionHeading from "@modules/home/components/section-heading"
import ServiceGrid from "@modules/home/components/service-grid"
import Testimonials from "@modules/home/components/testimonials"
import TopBanner from "@modules/home/components/top-banner"

export default function HomePage() {
  return (
    <div className="bg-[#f7f5f2] text-slate-900">
      <TopBanner />

      <section className="mx-auto max-w-[1440px] px-4 pb-12 pt-6 md:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[30px] bg-slate-950 shadow-[0_30px_80px_rgba(15,23,42,0.18)]">
          <div className="grid min-h-[760px] items-center gap-10 px-6 py-8 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-14">
            <div className="relative z-10 max-w-xl text-white">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-red-300">
                Premium gadgets
              </p>
              <h1 className="text-4xl font-semibold tracking-[-0.06em] md:text-6xl">
                Where sound meets perfection.
              </h1>
              <p className="mt-6 text-base text-slate-300 md:text-lg">
                Discover premium accessories designed for everyday performance,
                fast charging, and immersive sound.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button className="rounded-full bg-red-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-400">
                  Shop now
                </button>
                <button className="rounded-full border border-white/40 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-slate-900">
                  Explore deals
                </button>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-300">
                <div>
                  <span className="block text-3xl font-semibold text-white">50%</span>
                  OFF
                </div>
                <div>
                  <span className="block text-3xl font-semibold text-white">4.9/5</span>
                  ratings
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-8 top-12 h-32 w-32 rounded-full bg-red-500/30 blur-3xl" />
              <div className="absolute -right-8 bottom-8 h-40 w-40 rounded-full bg-orange-500/20 blur-3xl" />
              <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-4 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=80"
                  alt="Premium audio product"
                  className="h-[520px] w-full rounded-[22px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-8 md:px-6 lg:px-8">
        <div className="mb-8">
          <BrandStrip />
        </div>
        <SectionHeading
          eyebrow="Hot collection"
          title="Ultimate phone case deals"
          description="Built to protect, styled to stand out, and engineered for everyday use."
        />
        <div className="mt-8">
          <CategoryGrid />
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-12 md:px-6 lg:px-8">
        <div className="rounded-[30px] bg-[#eaf0f7] p-6 md:p-10">
          <SectionHeading
            eyebrow="Featured Products"
            title="Trending this week"
            description="Choose from our most-loved gadgets and protective essentials."
          />
          <div className="mt-8">
            <ProductShowcase />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-12 md:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Repairing and support made easy"
          description="Trusted help for damaged devices, battery updates, and everyday tech support."
        />
        <div className="mt-8">
          <ServiceGrid />
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-12 md:px-6 lg:px-8">
        <RepairCTA />
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-12 md:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Lifestyle"
          title="Shop more and save"
          description="Smart gear designed for charging, listening, and everyday convenience."
          align="center"
        />
        <div className="mt-10">
          <PromoStrip />
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-12 md:px-6 lg:px-8">
        <div className="rounded-[30px] bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-10">
          <SectionHeading
            eyebrow="Built for performance"
            title="Designed for everyday performance"
            description="Reliable protection, efficient power, and sleek design in one collection."
          />
          <div className="mt-8">
            <FeatureHighlights />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-12 md:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="Latest reviews"
          description="Real feedback from customers using our premium everyday accessories."
          align="center"
        />
        <div className="mt-8">
          <Testimonials />
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-12 md:px-6 lg:px-8">
        <Newsletter />
      </section>
    </div>
  )
}
