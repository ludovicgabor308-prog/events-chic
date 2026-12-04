import Image from "next/image";
import { blurProps, type PhotoKey, photos } from "@/lib/images";
import { cn } from "@/lib/utils";

/**
 * A real photo in a frame that fills its parent. `reveal` uncovers it with
 * the curtain animation from motion-scope; `parallax` lets the picture drift
 * inside the frame while scrolling. The frame needs a size (aspect or height).
 */
export function Photo({
  id,
  className,
  imgClassName,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  reveal,
  revealDelay,
  parallax,
  priority,
  quality,
}: {
  id: PhotoKey;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  reveal?: "up" | "left" | "right" | "center" | false;
  revealDelay?: number;
  parallax?: number;
  priority?: boolean;
  quality?: number;
}) {
  const photo = photos[id];
  return (
    <div
      className={cn("relative overflow-hidden bg-sand", className)}
      data-clip={reveal || undefined}
      data-clip-delay={revealDelay}
    >
      <div data-clip-img className={cn("absolute inset-0", !!parallax && "-top-[8%] -bottom-[8%]")}>
        <div className="absolute inset-0" data-parallax={parallax || undefined}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            priority={priority}
            quality={quality}
            {...blurProps(photo)}
            className={cn("object-cover", imgClassName)}
          />
        </div>
      </div>
    </div>
  );
}
