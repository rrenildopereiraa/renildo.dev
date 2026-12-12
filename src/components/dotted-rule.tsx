export function DottedRule({ className }: { className?: string }) {
  return <span className={`d:b bbw:1 bs:d bc:border ${className ?? ""}`} aria-hidden="true" />;
}
