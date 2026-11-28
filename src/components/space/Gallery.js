import Image from "next/image";
import { isLocalImage } from "@/lib/format";

export default function Gallery({ images, title }) {
  return (
    <div className="gallery">
      <div className="gallery-main">
        <Image src={images[0]} alt={`${title} parking space`} width={1600} height={900} sizes="(max-width: 900px) 100vw, 66vw" priority unoptimized={isLocalImage(images[0])} />
      </div>
      <div className="gallery-thumbs">
        {images.slice(1, 3).map((src, i) => (
          <Image key={src} src={src} alt={`${title} view ${i + 2}`} width={900} height={394} sizes="(max-width: 900px) 50vw, 33vw" />
        ))}
      </div>
    </div>
  );
}
