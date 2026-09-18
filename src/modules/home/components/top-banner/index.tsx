export default function TopBanner() {
  return (
    <div className="bg-slate-950 text-center text-sm font-medium text-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-3 px-4 py-3 md:px-6">
        <span className="rounded-full bg-red-500 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em]">
          Hot
        </span>
        <span>Free express shipping on orders over $99</span>
      </div>
    </div>
  )
}
