import { ICONS } from "@/lib/icons";

export function Icon({ name, className }: { name: keyof typeof ICONS | string; className?: string }) {
  const icon = ICONS[name];
  if (!icon) return null;
  return (
    <svg
      width="24"
      height="24"
      viewBox={icon.viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      dangerouslySetInnerHTML={{ __html: icon.inner }}
    />
  );
}
