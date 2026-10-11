import { instagramImages } from "@modules/home/data"

export default function InstagramGrid() {
  return (
    <div className="grid grid-cols-3 gap-1 sm:grid-cols-5 sm:gap-2">
      {instagramImages.map((image, index) => (
          <a key={`${image}-${index}`} href="https://www.instagram.com/" aria-label={`Visit Porto on Instagram, post ${index + 1}`} className="overflow-hidden rounded-[4px] bg-slate-100">
          <img src={image} alt="" loading="lazy" className="aspect-square h-full w-full object-cover transition-transform duration-300 hover:scale-105" />
        </a>
      ))}
    </div>
  )
}
