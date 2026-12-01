import type { ReactNode } from "react";

/** Clipping line wrapper the Stillform sections use for their rise-in text pieces. */
export function Mask({ children }: { children: ReactNode }) {
  return <span className="-mb-[0.18em] -mt-[0.05em] block overflow-hidden pb-[0.18em] pt-[0.05em]">{children}</span>;
}
