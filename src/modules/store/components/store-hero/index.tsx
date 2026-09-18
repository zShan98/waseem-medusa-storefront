export default function StoreHero() {
  return (
    <div className="overflow-hidden rounded-[30px] bg-slate-950 text-white shadow-[0_30px_80px_rgba(15,23,42,0.22)]">
      <div className="grid items-center gap-8 px-6 py-10 md:px-10 lg:grid-cols-[1fr_0.85fr] lg:px-14">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-300">
            Shop collection
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.06em] md:text-5xl">
            Premium tech essentials.
          </h1>
          <p className="mt-5 max-w-xl text-base text-slate-300">
            Protect your devices, upgrade your power, and elevate your daily setup with curated accessories built for performance.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="rounded-full bg-red-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-400">
              Shop now
            </button>
            <button className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-slate-900">
              Browse deals
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-6 top-8 h-32 w-32 rounded-full bg-red-500/30 blur-3xl" />
          <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-white/5 p-4">
            <img
              src="https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1200&q=80"
              alt="Accessories collection"
              className="h-[360px] w-full rounded-[20px] object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
