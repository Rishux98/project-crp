import { Fragment } from "react";

import { heroMarqueeItems } from "@/data/hero";

export function HeroMarquee() {
  const sequence = (copy: number) =>
    heroMarqueeItems.map((item, i) => (
      <Fragment key={`${copy}-${i}`}>
        <span className="text-white">{item}</span>
        <span aria-hidden="true" className="text-[0.65rem] text-[#F3C69F]">
          ◆
        </span>
      </Fragment>
    ));

  return (
    <div className="overflow-hidden border-y border-[#9E2A3B]/60 bg-[#7D1D2B] py-3 text-white">
      <p className="sr-only">{heroMarqueeItems.join(" · ")}</p>
      <div
        aria-hidden="true"
        className="animate-marquee flex w-max items-center gap-8 pr-8 text-[11px] font-medium tracking-[0.2em] whitespace-nowrap uppercase motion-reduce:animate-none sm:text-xs"
      >
        {sequence(0)}
        {sequence(1)}
      </div>
    </div>
  );
}
