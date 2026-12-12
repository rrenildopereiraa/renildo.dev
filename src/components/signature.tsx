import { SIGNATURE_STYLE } from "@/lib/fonts.ts";
import { site } from "@/site.config.ts";

/** The handwritten first name, set in Reenie Beanie. */
export function Signature({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label={`${site.name}'s signature`}
      className={`d:b fs:5xl lh:1 c:text ${className ?? ""}`}
      style={SIGNATURE_STYLE}
    >
      {site.firstName}
    </span>
  );
}
