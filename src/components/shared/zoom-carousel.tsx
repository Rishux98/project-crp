"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ImageSlide } from "@/types/media";

const ZOOM_MS = 3500; // how long each photo slowly zooms in
const SLIDE_MS = 900; // how long the slide to the next photo takes
const PLACEHOLDER_COUNT = 3;

// Each photo slowly zooms in, then the strip slides left to the next one.
// A copy of the first slide is appended so looping back is seamless.
export function ZoomCarousel({
  slides,
  className,
}: {
  slides: ImageSlide[];
  className?: string;
}) {
  const items: (ImageSlide | null)[] =
    slides.length > 0 ? slides : Array(PLACEHOLDER_COUNT).fill(null);
  const count = items.length;

  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    if (count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => {
      if (document.hidden) return;
      setAnimate(true);
      setIndex((i) => (i >= count ? 1 : i + 1));
    }, ZOOM_MS + SLIDE_MS);
    return () => clearInterval(id);
  }, [count]);

  const handleTransitionEnd = (e: React.TransitionEvent) => {
    // Only react to the strip's slide, not the photos' zoom.
    if (e.target !== e.currentTarget) return;
    if (index === count) {
      setAnimate(false);
      setIndex(0);
    }
  };

  const track = count > 1 ? [...items, items[0]] : items;
  const activeDot = index % count;

  return (
    <div
      className={cn(
        "relative aspect-8/7 overflow-hidden rounded-2xl bg-gray-200 shadow-2xl",
        className
      )}
    >
      <div
        className="flex h-full"
        style={{
          transform: `translateX(-${index * 100}%)`,
          transition: animate ? `transform ${SLIDE_MS}ms ease-in-out` : "none",
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {track.map((slide, i) => {
          // The appended copy never zooms; it is only there for the loop.
          const zooming = i === index && i < count;
          return (
            <div
              key={i}
              className="relative h-full w-full shrink-0 overflow-hidden"
            >
              <div
                className={cn(
                  "absolute inset-0 transition-transform ease-linear motion-reduce:transition-none",
                  zooming ? "scale-110" : "scale-100"
                )}
                style={{ transitionDuration: `${ZOOM_MS}ms` }}
              >
                {slide ? (
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-3 bg-linear-to-br from-gray-100 to-gray-300 text-gray-400">
                    <ImageIcon className="size-12" />
                    <span className="text-sm font-medium">
                      Photo {i + 1} coming soon
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {count > 1 && (
        <div className="absolute inset-x-0 bottom-1 flex justify-center">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show photo ${i + 1}`}
              onClick={() => {
                setAnimate(true);
                setIndex(i);
              }}
              // Padding makes the small dot easy to tap
              className="group/dot px-2 py-3"
            >
              <span
                className={cn(
                  "block h-2 rounded-full bg-white/70 shadow transition-all",
                  i === activeDot
                    ? "w-6 bg-white"
                    : "w-2 group-hover/dot:bg-white"
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
