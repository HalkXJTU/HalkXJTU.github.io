import type { Photo } from "./photo-data";

type ResponsiveImageProps = {
  photo: Photo;
  className?: string;
  sizes?: string;
  loading?: "eager" | "lazy";
  priority?: boolean;
};

export function ResponsiveImage({
  photo,
  className,
  sizes = "(max-width: 760px) 100vw, 50vw",
  loading = "lazy",
  priority = false,
}: ResponsiveImageProps) {
  return (
    <picture>
      <source type="image/avif" srcSet={photo.avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={photo.webpSrcSet} sizes={sizes} />
      <img
        className={className}
        src={photo.src}
        srcSet={photo.webpSrcSet}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        loading={loading}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  );
}
