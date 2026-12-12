// Defined once so `WavyRule` can reference it without `useId`, which would
// force a purely decorative element to become a client component.
const PATTERN_ID = "wavy-rule";

export function WavySprite() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="p:a">
      <defs>
        <pattern id={PATTERN_ID} width="12" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 4 q 3 -2.6 6 0 t 6 0" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
    </svg>
  );
}

export function WavyRule({ className }: { className?: string }) {
  return (
    <span className={`d:b h:2 o:50 c:text-dim ${className ?? ""}`} aria-hidden="true">
      <svg className="d:b w:100% h:100%" focusable="false" aria-hidden="true">
        <rect width="100%" height="100%" fill={`url(#${PATTERN_ID})`} />
      </svg>
    </span>
  );
}
