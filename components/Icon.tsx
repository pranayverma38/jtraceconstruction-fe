import { ICONS } from "@/lib/icons";

export function Icon({ name, className }: { name: keyof typeof ICONS | string; className?: string }) {
  if (name === "logo_symbol" || name === "logotype") {
    return (
      <svg
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="central"
          fill="#a68150"
          fontWeight="700"
          fontSize="78"
          fontFamily="Work Sans, Arial, Helvetica, sans-serif"
        >
          L
        </text>
      </svg>
    );
  }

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
