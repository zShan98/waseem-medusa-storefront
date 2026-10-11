import { Suspense } from "react"

import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"

const navLinks = [
  { label: "Cases", href: "/categories/phone-cases" },
  { label: "Screen Protectors", href: "/categories/screen-protectors" },
  { label: "MagSafe", href: "/categories/magsafe" },
  { label: "Cables", href: "/categories/cables" },
  { label: "Chargers", href: "/categories/chargers" },
  { label: "Power Banks", href: "/categories/power-banks" },
  { label: "Headphones", href: "/categories/headphones" },
  { label: "More", href: "/collections" },
]

export default async function Nav() {
  const [regions, locales, currentLocale] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
  ])

  return (
    <div className="sticky top-0 inset-x-0 z-50 bg-white">
      <div className="border-b border-slate-100 bg-white text-[10px] text-slate-600">
        <div className="mx-auto flex h-8 max-w-[1440px] items-center justify-between px-4 md:px-6 lg:px-8">
          <p className="flex items-center gap-2">
            <span className="rounded bg-[#f25454] px-1.5 py-0.5 text-[8px] font-bold uppercase text-white">Hot</span>
            Free express shipping on orders $99+
          </p>
          <div className="hidden items-center gap-5 sm:flex">
            <a href="tel:1234567890" className="hover:text-[#4546e8]">Need help? &nbsp; 123 4567 890</a>
            <span>Call Us</span>
          </div>
        </div>
      </div>

      <header className="border-b border-slate-100">
        <div className="mx-auto flex min-h-[68px] max-w-[1440px] items-center gap-4 px-4 py-3 md:px-6 lg:px-8">
          <div className="flex shrink-0 items-center gap-3">
            <div className="lg:hidden">
              <SideMenu regions={regions} locales={locales} currentLocale={currentLocale} />
            </div>
            <LocalizedClientLink
              href="/"
              className="text-[22px] font-black leading-none tracking-[-0.06em] text-[#4546e8]"
              data-testid="nav-store-link"
            >
              PORTO
            </LocalizedClientLink>
          </div>

          <label className="mx-auto hidden h-10 max-w-[520px] flex-1 items-center rounded-full border border-slate-200 px-4 text-sm text-slate-500 md:flex">
            <span className="sr-only">Search products</span>
            <input className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-slate-400" placeholder="Search for products..." />
            <span aria-hidden="true" className="text-base">⌕</span>
          </label>

          <div className="ml-auto flex shrink-0 items-center gap-3 text-[11px] font-medium text-slate-700 sm:gap-4">
            <a href="/wishlist" className="hidden hover:text-[#4546e8] sm:block">♡ <span className="hidden lg:inline">Wishlist</span></a>
            <a href="/track-order" className="hidden hover:text-[#4546e8] md:block">◷ <span className="hidden lg:inline">Track Order</span></a>
            <LocalizedClientLink href="/account" className="hover:text-[#4546e8]" data-testid="nav-account-link">
              ♙ <span className="hidden lg:inline">My Account</span>
            </LocalizedClientLink>
            <Suspense fallback={<LocalizedClientLink className="rounded bg-[#f1f1ff] px-3 py-2 text-slate-800" href="/cart" data-testid="nav-cart-link">Cart (0)</LocalizedClientLink>}>
              <div className="rounded bg-[#f1f1ff] px-3 py-2 text-slate-800">
                <CartButton />
              </div>
            </Suspense>
          </div>
        </div>

        <nav aria-label="Product categories" className="mx-auto hidden max-w-[1440px] items-center justify-between px-4 py-3 text-[12px] font-semibold text-slate-800 md:flex md:px-6 lg:px-8">
          {navLinks.map((link) => (
            <LocalizedClientLink key={link.label} href={link.href} className="whitespace-nowrap transition hover:text-[#4546e8]">
              {link.label}
            </LocalizedClientLink>
          ))}
        </nav>
      </header>
    </div>
  )
}
