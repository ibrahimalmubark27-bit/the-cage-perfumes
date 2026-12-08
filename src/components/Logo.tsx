import logoMask from "../assets/logo-mask.png";
import { cn } from "../utils/cn";

/**
 * The Cage Perfumes brand mark — the client's official logo (sprayer cap,
 * open ring, bird on the branch, "age" and "Perfumes"), used as a mask so its
 * colour follows `currentColor`. Size it with a height class.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block aspect-[1000/792] shrink-0 bg-current", className)}
      style={{
        WebkitMaskImage: `url(${logoMask})`,
        maskImage: `url(${logoMask})`,
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  );
}
