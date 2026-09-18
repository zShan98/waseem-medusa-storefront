import { Suspense } from "react"

import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/store" },
  { label: "Categories", href: "/collections" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export default async function Nav() {
  const [regions, locales, currentLocale] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
  ])

  return (
    <div className="sticky top-0 inset-x-0 z-50 group">
      <div className="bg-slate-950 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-3 px-4 py-3 md:px-6">
          <span className="rounded-full bg-red-500 px-2 py-1 text-[9px] font-semibold tracking-[0.2em] text-white">
            HOT
          </span>
          <span>Free express shipping on orders over $99</span>
        </div>
      </div>

      <header className="border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-4 md:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <div className="h-full lg:hidden">
              <SideMenu regions={regions} locales={locales} currentLocale={currentLocale} />
            </div>
            <LocalizedClientLink
              href="/"
              className="truncate text-lg font-black tracking-[-0.06em] text-slate-900 sm:text-xl"
              data-testid="nav-store-link"
            >
              Porto<span className="text-red-500">Tech</span>
            </LocalizedClientLink>
          </div>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 lg:flex">
            {navLinks.map((link) => (
              <LocalizedClientLink
                key={link.label}
                href={link.href}
                className="transition hover:text-slate-900"
              >
                {link.label}
              </LocalizedClientLink>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button className="hidden rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-900 hover:text-slate-900 xl:inline-flex">
              Need help?
            </button>

            <LocalizedClientLink
              href="/account"
              className="hidden text-sm font-medium text-slate-700 transition hover:text-slate-900 sm:inline-flex"
              data-testid="nav-account-link"
            >
              Account
            </LocalizedClientLink>

            <Suspense
              fallback={
                <LocalizedClientLink
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  Cart (0)
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
          </div>
        </nav>
      </header>
    </div>
  )
}
