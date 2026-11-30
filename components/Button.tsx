import { cn } from "@/lib/cn";
import type { ButtonHTMLAttributes } from "react";

const base =
  "inline-flex menu cursor-pointer border shrink-0 min-w-55 items-center justify-center gap-2 uppercase whitespace-nowrap [&_svg]:transition-all transition-all outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none h-14 px-5 py-5 has-[>svg]:px-5 rounded-full max-md:h-12 max-md:py-3";

const variants = {
  lightOutline: "bg-transparent border-golden hover:bg-sand [&_svg]:text-golden text-pine-green active:bg-cream-dark",
  lightFill: "bg-sand border-golden hover:bg-cream [&_svg]:text-golden text-pine-green active:bg-cream-dark",
  darkOutline:
    "bg-transparent border-green hover:bg-green/40 [&_svg]:text-green text-cream active:[&_svg]:text-cream-dark active:border-cream-dark active:bg-green",
  darkFill:
    "border-cream-dark bg-cream-dark text-pine-green [&_svg]:text-green hover:bg-cream hover:border-cream active:bg-golden active:[&_svg]:text-cream-dark",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
  spanClassName?: string;
};

/** Button with the original's "text roll" hover (label duplicated and slid up). */
export function Button({ className, variant = "lightOutline", spanClassName, children, ...rest }: Props) {
  return (
    <button className={cn(base, variants[variant], className, "group relative")} {...rest}>
      <span className="relative z-1 block w-full overflow-hidden">
        <span
          className={cn(
            "flex w-full items-center justify-center gap-6 transition-all duration-600 group-hover:-translate-y-full has-[>svg]:justify-between",
            spanClassName,
          )}
        >
          {children}
        </span>
        <span
          className={cn(
            "absolute top-full left-0 flex w-full items-center justify-center gap-6 transition-all duration-600 group-hover:top-0 has-[>svg]:justify-between",
            spanClassName,
          )}
        >
          {children}
        </span>
      </span>
    </button>
  );
}
