import LocalizedClientLink from "@modules/common/components/localized-client-link"

const footerLinks = {
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Stores", href: "/store" },
    { label: "Contact Us", href: "/contact" },
    { label: "Blog", href: "/blog" },
  ],
  Support: [
    { label: "Shipping & Returns", href: "/shipping-returns" },
    { label: "FAQ", href: "/faq" },
    { label: "Track Order", href: "/track-order" },
    { label: "Accessibility", href: "/accessibility" },
  ],
}

export default async function Footer() {
  return (
    <footer className="mt-8 border-t border-slate-100 bg-white text-slate-700">
      <div className="mx-auto max-w-[1440px] px-4 pt-6 md:px-6 lg:px-8">
        <div className="grid gap-3 md:grid-cols-[1fr_1fr]">
          <section className="flex min-h-[92px] items-center gap-4 rounded-[5px] bg-[#9149ed] px-5 py-4 text-white sm:px-8">
            <span aria-hidden="true" className="text-3xl">ⓘ</span>
            <div>
              <h2 className="text-base font-bold">Need Any Help?</h2>
              <p className="mt-1 text-[10px] text-white/80">We are here to help you with any question.</p>
            </div>
          </section>
          <section className="flex min-h-[92px] flex-wrap items-center justify-between gap-4 rounded-[5px] border border-slate-100 px-5 py-4 sm:px-8">
            <div>
              <a href="tel:1234567890" className="text-sm font-bold text-slate-900">☎ &nbsp;123 456 7890</a>
              <p className="mt-1 text-[10px] text-slate-500">Online Help</p>
            </div>
            <div className="text-[10px] text-slate-500">
              <p>Monday to Saturday · 8am – 6pm</p>
              <a href="/faq" className="mt-1 inline-block text-[#4546e8] underline underline-offset-2">Frequently Asked Questions</a>
            </div>
          </section>
        </div>

        <div className="grid gap-7 py-7 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.6fr_0.6fr_1.4fr]">
          <div>
            <LocalizedClientLink href="/" className="text-lg font-black tracking-[-0.06em] text-slate-900">PORTO</LocalizedClientLink>
            <address className="mt-3 not-italic text-[10px] leading-5 text-slate-500">
              Address: 1234 Street, Suite 500, New York, NY<br />
              <a href="https://maps.google.com" className="font-semibold text-slate-700 underline">Get Directions</a>
            </address>
            <p className="mt-2 text-[10px] text-slate-500">Email: <a href="mailto:you@portotheme.com" className="font-semibold text-slate-700">you@portotheme.com</a></p>
            <p className="mt-1 text-[10px] text-slate-500">Phone: <a href="tel:1234567890" className="font-semibold text-slate-700">123 456 7890</a></p>
            <div aria-label="Social media" className="mt-3 flex gap-2">
              {["f", "𝕏", "◎"].map((social) => <a key={social} href="https://www.instagram.com/" aria-label="Visit Porto social media" className="flex h-6 w-6 items-center justify-center rounded-full bg-[#242630] text-[10px] font-bold text-white">{social}</a>)}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-[11px] font-bold text-slate-900">{title}</h3>
              <ul className="mt-3 space-y-2 text-[10px] text-slate-600">
                {links.map((link) => (
                  <li key={link.label}>
                    <LocalizedClientLink href={link.href} className="transition hover:text-[#4546e8]">{link.label}</LocalizedClientLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-[11px] font-bold text-slate-900">Subscribe to Our Newsletter</h3>
            <form className="mt-3 flex overflow-hidden rounded-full border border-slate-200 p-1">
              <label className="sr-only" htmlFor="footer-email">Email address</label>
              <input id="footer-email" type="email" placeholder="Email Address..." className="min-w-0 flex-1 bg-transparent px-3 text-[10px] outline-none" />
              <button type="button" className="rounded-full bg-[#242630] px-3 text-[9px] font-semibold text-white">Subscribe</button>
            </form>
            <p className="mt-2 text-[9px] leading-4 text-slate-500">By subscribing, you agree to our <a href="/terms" className="underline">Terms of Use</a> and <a href="/privacy" className="underline">Privacy Policy</a>.</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 py-4 text-[9px] text-slate-500">
          <p>© Porto eCommerce. {new Date().getFullYear()} · All Rights Reserved</p>
          <div aria-label="Accepted payment methods" className="flex gap-1 font-bold text-slate-800">
            {["VISA", "PayPal", "stripe", "Afterpay"].map((method) => <span key={method} className="rounded-[2px] bg-slate-100 px-2 py-1">{method}</span>)}
          </div>
        </div>
      </div>
    </footer>
  )
}
