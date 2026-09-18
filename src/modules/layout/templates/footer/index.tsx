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
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <LocalizedClientLink href="/" className="text-3xl font-black tracking-[-0.06em] text-white">
              Porto<span className="text-red-500">Tech</span>
            </LocalizedClientLink>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
              Premium accessories for every device—from smart charging to everyday protection and immersive sound.
            </p>
            <div className="mt-6 flex gap-3 text-xs uppercase tracking-[0.2em] text-slate-300">
              <span className="rounded-full border border-slate-700 px-3 py-2">Fast shipping</span>
              <span className="rounded-full border border-slate-700 px-3 py-2">Easy returns</span>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">{title}</h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-400">
                {links.map((link) => (
                  <li key={link.label}>
                    <LocalizedClientLink href={link.href} className="transition hover:text-white">
                      {link.label}
                    </LocalizedClientLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">Newsletter</h3>
            <div className="mt-5 flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email address"
                className="h-12 rounded-full border border-slate-700 bg-slate-900 px-4 text-sm text-white placeholder:text-slate-500 outline-none focus:border-red-500"
              />
              <button className="h-12 rounded-full bg-red-500 px-5 text-sm font-semibold text-white transition hover:bg-red-400">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800 pt-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} PortoTech. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <span>Privacy Policy</span>
            <span>Terms of Use</span>
            <span>Security</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
