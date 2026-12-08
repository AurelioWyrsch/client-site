import Image from "next/image";

type PhotoProps = {
  /** What the photo shows, in a few words. Used as the alt text and, until there is a photo, on the placeholder. */
  alt: string;
  /** The photo under public/, e.g. "/images/shop-front.jpg". Leave it out to show the placeholder. */
  src?: string;
  /** Size and shape of the box, e.g. "aspect-[4/3] rounded-[24px]". The photo fills it. */
  className?: string;
  /** Which part of the photo stays in view when the box crops it, e.g. "50% 75%". Default: the centre. */
  position?: string;
  /** How wide the photo is shown, for next/image, e.g. "(min-width: 900px) 33vw, 100vw". */
  sizes?: string;
  priority?: boolean;
};

/** A photo that fills its box. Without `src` it shows a placeholder that says which photo goes there. */
export function Photo({ alt, src, className = "", position, sizes = "100vw", priority = false }: PhotoProps) {
  return (
    <div className={`relative overflow-hidden bg-sorrell-300 ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" style={position ? { objectPosition: position } : undefined} />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex items-start bg-[repeating-linear-gradient(135deg,transparent_0_14px,rgb(31_22_11/0.06)_14px_15px)] p-4"
        >
          <span className="max-w-full rounded-full bg-flour/90 px-3 py-1 text-[13px] leading-snug font-semibold text-karaka-soft">
            Photo: {alt}
          </span>
        </div>
      )}
    </div>
  );
}
