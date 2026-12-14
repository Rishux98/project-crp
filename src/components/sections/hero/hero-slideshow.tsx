"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";
import type { ImageSlide } from "@/types/media";

const INTERVAL_MS = 5000;

export function HeroSlideshow({ slides }: { slides: ImageSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const count = slides.length;

  useEffect(() => {
    if (count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      if (document.hidden) return;
      setActiveIndex((prev) => (prev + 1) % count);
    }, INTERVAL_MS);

    return () => clearInterval(timer);
  }, [count]);

  if (count === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-30 overflow-hidden bg-[#1D0F0E]"
    >
      {slides.map((slide, i) => {
        const isActive = i === activeIndex;
        return (
          <div
            key={`${slide.src}-${i}`}
            className={cn(
              "absolute inset-0 transition-opacity duration-1500 ease-in-out",
              isActive ? "opacity-65" : "opacity-0"
            )}
          >
            <Image
              src={slide.src}
              alt=""
              fill
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              sizes="100vw"
              className={cn(
                "object-cover object-center transition-transform duration-7000 ease-out",
                isActive ? "scale-105" : "scale-100"
              )}
            />
          </div>
        );
      })}
    </div>
  );
}
