function channels(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  return [0, 2, 4].map((i) => Number.parseInt(value.slice(i, i + 2), 16)) as [
    number,
    number,
    number,
  ];
}

function luminance(hex: string): number {
  const [r, g, b] = channels(hex).map((c) => {
    const x = c / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function rgb(hex: string): string {
  return `RGB ${channels(hex).join(" ")}`;
}

/** A naive CMYK conversion, for print reference only. */
export function cmyk(hex: string): string {
  const [r, g, b] = channels(hex).map((c) => c / 255);
  const k = 1 - Math.max(r, g, b);
  if (k === 1) return "CMYK 0 0 0 100";
  const part = (c: number) => Math.round(((1 - c - k) / (1 - k)) * 100);
  return `CMYK ${part(r)} ${part(g)} ${part(b)} ${Math.round(k * 100)}`;
}

/** Dark text on light colors and white on dark ones. */
export function readableOn(hex: string): string {
  return luminance(hex) > 0.3 ? "#101218" : "#ffffff";
}
