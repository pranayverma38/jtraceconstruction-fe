"use client";

import { cn } from "@/lib/cn";

export const CONTACT_DETAILS = {
  instagramHandle: "@jtrace.tx",
  instagramUrl: "https://www.instagram.com/jtrace.tx/",
  email: "info@jtraceconstruction.com",
  phoneDisplay: "(469) 601-4464",
  phoneHref: "tel:+14696014464",
  address: "5728 Prospect Ave, Suite 1003, Dallas, TX 75206",
  addressUrl: "https://www.google.com/maps/search/?api=1&query=5728+Prospect+Ave,+Suite+1003,+Dallas,+TX+75206",
} as const;

type ContactDetailsProps = {
  className?: string;
  itemClassName?: string;
  labelClassName?: string;
  valueClassName?: string;
};

const ITEMS = [
  { label: "Instagram", value: CONTACT_DETAILS.instagramHandle, href: CONTACT_DETAILS.instagramUrl, external: true },
  { label: "Email", value: CONTACT_DETAILS.email, href: `mailto:${CONTACT_DETAILS.email}`, external: false },
  { label: "Phone", value: CONTACT_DETAILS.phoneDisplay, href: CONTACT_DETAILS.phoneHref, external: false },
  { label: "Address", value: CONTACT_DETAILS.address, href: CONTACT_DETAILS.addressUrl, external: true },
] as const;

export function ContactDetails({ className, itemClassName, labelClassName, valueClassName }: ContactDetailsProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {ITEMS.map((item) => (
        <div key={item.label} className={cn("flex flex-col gap-1", itemClassName)}>
          <span className={cn("small uppercase", labelClassName)}>{item.label}</span>
          <a
            href={item.href}
            className={cn("detail transition hover:opacity-70", valueClassName)}
            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {item.value}
          </a>
        </div>
      ))}
    </div>
  );
}
