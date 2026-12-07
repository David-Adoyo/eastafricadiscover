import Image from "next/image";
import type { Landscape as Variant } from "@/content/types";

/**
 * Photographic scene for a landscape type. Images live in /public/images/scenes
 * (generated in Figma — see docs/ASSUMPTIONS.md). Swap a file to change every
 * page that uses that scene; replace with licensed destination photography
 * per page when available.
 */
const SCENES: Record<Variant, { src: string; alt: string }> = {
  savannah: { src: "/images/scenes/savannah.webp", alt: "Acacia-dotted savannah with zebra and wildebeest at golden hour" },
  river: { src: "/images/scenes/river.webp", alt: "Wildebeest gathering on the banks of a winding savannah river" },
  crater: { src: "/images/scenes/crater.webp", alt: "Grassland and a soda lake on the floor of a misty volcanic caldera" },
  mountain: { src: "/images/scenes/mountain.webp", alt: "Elephants crossing the plains beneath a snow-capped mountain at dawn" },
  volcano: { src: "/images/scenes/volcano.webp", alt: "Forested volcanic peaks above green farmland under low cloud" },
  forest: { src: "/images/scenes/forest.webp", alt: "A gorilla resting in misty rainforest undergrowth" },
  lake: { src: "/images/scenes/lake.webp", alt: "Pelicans on a still Rift Valley lake at sunrise, fringed by fever trees" },
  ocean: { src: "/images/scenes/ocean.webp", alt: "A wooden dhow on a turquoise lagoon beside a palm-lined white beach" },
  city: { src: "/images/scenes/city.webp", alt: "A carved wooden door and balcony on a whitewashed Swahili coastal lane" },
  dunes: { src: "/images/scenes/dunes.webp", alt: "Giraffes browsing among doum palms on red-earth semi-desert at dusk" },
};

export function Landscape({
  variant,
  className = "",
  parallax = false,
  preload = false,
  decorative = true,
  sizes = "100vw",
}: {
  variant: Variant;
  className?: string;
  parallax?: boolean;
  preload?: boolean;
  /** Decorative images (beside a text title) use empty alt text. */
  decorative?: boolean;
  sizes?: string;
  /** Kept for API compatibility with the former illustrated plates. */
  seed?: number;
}) {
  const scene = SCENES[variant] ?? SCENES.savannah;
  const positioned = /\b(absolute|fixed)\b/.test(className);
  return (
    <div className={`${positioned ? "" : "relative "}overflow-hidden bg-charcoal ${className}`}>
      <Image
        src={scene.src}
        alt={decorative ? "" : scene.alt}
        fill
        sizes={sizes}
        preload={preload}
        className={`object-cover ${parallax ? "parallax-layer scale-110" : ""}`}
        style={parallax ? ({ ["--depth" as string]: 0.25 } as React.CSSProperties) : undefined}
      />
    </div>
  );
}
