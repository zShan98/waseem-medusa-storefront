import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ChevronDown from "@modules/common/icons/chevron-down"
import MedusaCTA from "@modules/layout/components/medusa-cta"

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative w-full bg-[#f7f5f2] text-slate-900 small:min-h-screen">
      <div className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 md:px-6 lg:px-8">
          <LocalizedClientLink
            href="/cart"
            className="flex flex-1 basis-0 items-center gap-x-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-600 transition hover:text-slate-900"
            data-testid="back-to-cart-link"
          >
            <ChevronDown className="rotate-90" size={16} />
            <span className="mt-px hidden md:block">
              Back to shopping cart
            </span>
            <span className="mt-px block md:hidden">
              Back
            </span>
          </LocalizedClientLink>
          <LocalizedClientLink
            href="/"
            className="text-lg font-black tracking-[-0.06em] text-slate-900"
            data-testid="store-link"
          >
            Porto<span className="text-red-500">Tech</span>
          </LocalizedClientLink>
          <div className="flex-1 basis-0" />
        </nav>
      </div>
      <div className="relative mx-auto max-w-[1440px] px-4 py-8 md:px-6 md:py-12 lg:px-8" data-testid="checkout-container">{children}</div>
      <div className="flex w-full items-center justify-center border-t border-slate-200 bg-white py-4">
        <MedusaCTA />
      </div>
    </div>
  )
}
