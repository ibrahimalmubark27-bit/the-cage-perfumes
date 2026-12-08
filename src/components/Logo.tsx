import logoSvg from "../assets/logo.svg?raw";
import { cn } from "../utils/cn";

/**
 * The Cage Perfumes brand mark — the open cage ring carries the "T" sprayer,
 * the signature swoosh and the "age" of Cage. Size it with a height class;
 * colour follows `currentColor`.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block aspect-[164/146] shrink-0", className)}
      dangerouslySetInnerHTML={{ __html: logoSvg }}
    />
  );
}
