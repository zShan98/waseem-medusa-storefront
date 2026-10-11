import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function HomeHero() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 pb-5 pt-4 md:px-6 lg:px-8">
      <div className="relative isolate grid min-h-[280px] grid-cols-[1.3fr_0.7fr] overflow-hidden rounded-[5px] bg-[#f1f1f3] md:min-h-[340px] md:grid-cols-[0.9fr_1.1fr]">
        <div className="relative z-10 flex flex-col items-start justify-center px-4 py-8 md:px-14">
          <h1 className="max-w-md text-[26px] font-bold leading-[1.05] text-[#262a32] md:text-[40px]">New Deals<br />Just Dropped</h1>
          <p className="mt-3 max-w-sm text-[10px] leading-4 text-slate-600 md:text-sm md:leading-5">Save up to 70% off on headphones, cases, and so much more. New products added every week.</p>
          <LocalizedClientLink href="/store" className="mt-5 inline-flex min-h-8 items-center rounded-full bg-[#4546e8] px-4 text-[10px] font-semibold text-white transition hover:bg-[#3435c8] md:min-h-9 md:px-5 md:text-xs">Shop now</LocalizedClientLink>
        </div>
        <div className="relative min-h-[200px] md:min-h-0">
          <div className="absolute right-[4%] top-[15%] h-[68%] w-[88%] rotate-[-12deg] rounded-[45%] bg-[#8b45f5]" />
          <img src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=80" alt="Black wireless headphones" className="absolute inset-0 h-full w-full object-contain p-2 md:p-5" />
        </div>
        <span aria-hidden="true" className="absolute right-3 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl shadow-sm md:flex">›</span>
      </div>
    </section>
  )
}
