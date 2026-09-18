export default function Newsletter() {
  return (
    <div className="rounded-[30px] bg-slate-950 px-6 py-10 text-white md:px-10 lg:px-14">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-300">
            Stay updated
          </p>
          <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] md:text-4xl">
            Subscribe to our newsletter
          </h3>
        </div>
        <div className="flex w-full max-w-xl flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Your email address"
            className="h-14 flex-1 rounded-full border border-white/15 bg-white/5 px-5 text-white placeholder:text-slate-400 outline-none ring-0 focus:border-red-400"
          />
          <button className="h-14 rounded-full bg-red-500 px-6 text-sm font-semibold text-white transition hover:bg-red-400">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  )
}
