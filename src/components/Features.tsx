import type { ReactNode } from "react";
import { useStore } from "../store";
import { DiamondIcon, FlowerIcon, GiftIcon } from "./Icons";
import { Reveal } from "./ui";

const ICONS: ReactNode[] = [
  <FlowerIcon key="flower" className="h-9 w-9 sm:h-12 sm:w-12 lg:h-14 lg:w-14" strokeWidth={1.1} />,
  <DiamondIcon key="diamond" className="h-9 w-9 sm:h-12 sm:w-12 lg:h-14 lg:w-14" strokeWidth={1.1} />,
  <GiftIcon key="gift" className="h-9 w-9 sm:h-12 sm:w-12 lg:h-14 lg:w-14" strokeWidth={1.1} />,
];

export function Features() {
  const { t } = useStore();

  return (
    <section className="bg-[#f8f2ec] py-7 shadow-[0_-1px_0_0_rgb(27_25_22/0.06),0_1px_0_0_rgb(27_25_22/0.06)] lg:py-11">
      <div className="mx-auto grid max-w-[1680px] grid-cols-3 items-start gap-3 px-4 sm:items-center sm:gap-6 sm:px-10 lg:px-[6vw]">
        {t.features.map((feature, i) => (
          <Reveal key={feature.title} delay={i * 120} className="group flex flex-col items-center gap-3 text-center sm:gap-4 lg:gap-5">
            <span className="text-gold-500 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1">
              {ICONS[i] ?? ICONS[0]}
            </span>
            <p className="text-sm text-ink-900 sm:text-lg lg:text-[22px]">{feature.title}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
