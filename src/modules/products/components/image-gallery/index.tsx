import { HttpTypes } from "@medusajs/types"
import Image from "next/image"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
}

const ImageGallery = ({ images }: ImageGalleryProps) => {
  if (!images?.length) {
    return (
      <div className="flex min-h-[500px] items-center justify-center rounded-[30px] border border-slate-200 bg-white text-slate-500 shadow-sm">
        No product images available.
      </div>
    )
  }

  return (
    <div className="rounded-[30px] border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid gap-4 md:grid-cols-2">
        {images.map((image, index) => (
          <div
            key={image.id}
            className="relative overflow-hidden rounded-[22px] bg-slate-100"
            id={image.id}
            style={{ aspectRatio: index % 2 === 0 ? "4 / 5" : "5 / 6" }}
          >
            {!!image.url && (
              <Image
                src={image.url}
                priority={index <= 2 ? true : false}
                className="object-cover"
                alt={`Product image ${index + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ImageGallery
