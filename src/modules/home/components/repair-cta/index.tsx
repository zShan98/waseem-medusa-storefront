export default function RepairCTA() {
  return (
    <div className="overflow-hidden rounded-[30px] bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-xl">
      <div className="grid items-center gap-8 px-6 py-10 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-14">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-300">Need a fix?</p>
          <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] md:text-5xl">
            Fast repair for your everyday devices.
          </h3>
          <p className="mt-5 max-w-xl text-base text-slate-300">
            From cracked screens to battery replacements, we provide quick diagnostics and reliable repair support that keeps you connected.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="rounded-full bg-red-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-400">
              Book a repair
            </button>
            <button className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-slate-900">
              View services
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative w-full max-w-md rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80"
              alt="Device repair"
              className="h-[360px] w-full rounded-[22px] object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
