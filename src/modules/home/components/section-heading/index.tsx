type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  align?: "left" | "center"
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
    >
      {eyebrow && (
        <p className="mb-1 text-[9px] font-semibold uppercase text-[#4546e8]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-xl font-bold leading-6 text-slate-900">
        {title}
      </h2>
      {description && (
        <p className="mt-2 text-xs leading-5 text-slate-600">{description}</p>
      )}
    </div>
  )
}
