// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   border: { light: "#e2e6f7", dark: "#232741" }

// Bytes a code of each size (21, 25, 29… modules) holds in all, then per block for repair.
const TOTAL = [26, 44, 70, 100, 134, 172];
const REPAIR = [10, 16, 26, 18, 24, 16];
const BLOCKS = [1, 1, 1, 2, 2, 4];

/** Multiplies two numbers the way Reed-Solomon does, in GF(256). */
function multiply(a: number, b: number) {
  let result = 0;
  for (let bit = 7; bit >= 0; bit--) {
    result = (result << 1) ^ ((result >>> 7) * 0x11d);
    if ((b >>> bit) & 1) result ^= a;
  }
  return result;
}

/** The repair bytes for a block, so the code still scans when part of it is covered. */
function repair(data: number[], length: number) {
  const divisor = [...Array(length - 1).fill(0), 1];
  let root = 1;
  for (let i = 0; i < length; i++) {
    for (let j = 0; j < length; j++) {
      divisor[j] = multiply(divisor[j], root) ^ (divisor[j + 1] ?? 0);
    }
    root = multiply(root, 2);
  }
  const rest = Array(length).fill(0);
  for (const byte of data) {
    const factor = byte ^ rest.shift();
    rest.push(0);
    divisor.forEach((value, i) => {
      rest[i] ^= multiply(value, factor);
    });
  }
  return rest;
}

/** The text as rows of dark (true) and light (false) modules. */
function encode(text: string) {
  const bytes = [...new TextEncoder().encode(text)];
  const version = TOTAL.findIndex((total, i) => bytes.length + 2 <= total - REPAIR[i] * BLOCKS[i]);
  if (version < 0) throw new Error("QRCode holds up to 106 bytes.");

  // a header, the text, then filler up to the size of the code
  const capacity = TOTAL[version] - REPAIR[version] * BLOCKS[version];
  const nibbles = [4, bytes.length >> 4, bytes.length & 15];
  for (const byte of bytes) nibbles.push(byte >> 4, byte & 15);
  nibbles.push(0);
  const data: number[] = [];
  for (let i = 0; i < nibbles.length; i += 2) data.push((nibbles[i] << 4) | nibbles[i + 1]);
  for (let i = 0; data.length < capacity; i++) data.push(i % 2 ? 0x11 : 0xec);

  // blocks are woven together, so damage in one spot is spread over all of them
  const count = BLOCKS[version];
  const short = Math.floor(capacity / count);
  const longer = capacity % count;
  const blocks: number[][] = [];
  for (let i = 0, start = 0; i < count; i++) {
    const end = start + short + (i >= count - longer ? 1 : 0);
    blocks.push(data.slice(start, end));
    start = end;
  }
  const repairs = blocks.map((block) => repair(block, REPAIR[version]));
  const stream: number[] = [];
  for (const group of [blocks, repairs]) {
    for (let i = 0; i < Math.max(...group.map((block) => block.length)); i++) {
      for (const block of group) if (i < block.length) stream.push(block[i]);
    }
  }

  const size = 21 + version * 4;
  const grid: (boolean | undefined)[][] = Array.from({ length: size }, () =>
    Array(size).fill(undefined),
  );
  const set = (x: number, y: number, dark: boolean) => {
    if (x >= 0 && y >= 0 && x < size && y < size) grid[y][x] = dark;
  };

  // the timing lines, the three eyes and the small one
  for (let i = 0; i < size; i++) {
    set(i, 6, i % 2 === 0);
    set(6, i, i % 2 === 0);
  }
  for (const [cx, cy] of [
    [3, 3],
    [size - 4, 3],
    [3, size - 4],
  ]) {
    for (let y = -4; y <= 4; y++) {
      for (let x = -4; x <= 4; x++) {
        const ring = Math.max(Math.abs(x), Math.abs(y));
        set(cx + x, cy + y, ring !== 2 && ring !== 4);
      }
    }
  }
  if (version > 0) {
    for (let y = -2; y <= 2; y++) {
      for (let x = -2; x <= 2; x++) {
        set(size - 7 + x, size - 7 + y, Math.max(Math.abs(x), Math.abs(y)) !== 1);
      }
    }
  }

  // which repair level and mask this is, written twice
  const format = 0x5412;
  const bit = (i: number) => ((format >>> i) & 1) === 1;
  for (let i = 0; i < 15; i++) {
    set(8, i < 6 ? i : i < 8 ? i + 1 : size - 15 + i, bit(i));
    set(i < 8 ? size - 1 - i : i === 8 ? 7 : 14 - i, 8, bit(i));
  }
  set(8, size - 8, true);

  // the stream, in pairs of columns, up and down from the right
  let index = 0;
  for (let right = size - 1; right > 0; right -= 2) {
    if (right === 6) right = 5;
    const up = ((right + 1) & 2) === 0;
    for (let step = 0; step < size; step++) {
      const y = up ? size - 1 - step : step;
      for (const x of [right, right - 1]) {
        if (grid[y][x] !== undefined) continue;
        const dark = ((stream[index >> 3] ?? 0) >>> (7 - (index & 7))) & 1;
        grid[y][x] = (dark === 1) !== ((x + y) % 2 === 0);
        index++;
      }
    }
  }
  return grid;
}

/** <QRCode value="https://example.com" size={192} /> */
export function QRCode({ value, size = 192 }: { value: string; size?: number }) {
  const grid = encode(value);
  const end = grid.length - 7;
  const eyes = [
    [0, 0],
    [end, 0],
    [0, end],
  ];
  const inEye = (x: number, y: number) =>
    eyes.some(([ex, ey]) => x >= ex && x < ex + 7 && y >= ey && y < ey + 7);

  // always dark on white, in dark mode too: many cameras cannot read the reverse
  return (
    <span className="d:ib p:4 br:xxl bw:1 bc:border bg:white">
      <svg
        role="img"
        aria-label={`QR code for ${value}`}
        width={size}
        height={size}
        viewBox={`0 0 ${grid.length} ${grid.length}`}
        className="d:b f:slate-12"
      >
        {grid.flatMap((row, y) =>
          row.map((dark, x) =>
            inEye(x, y) ? null : (
              <circle
                key={`${x}-${y}`}
                cx={x + 0.5}
                cy={y + 0.5}
                r={0.46}
                className={`tp:o tdu:300 @prm:tp:none ${dark ? "o:100" : "o:0"}`}
              />
            ),
          ),
        )}
        {eyes.map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <rect
              x={x + 0.5}
              y={y + 0.5}
              width={6}
              height={6}
              rx={1.8}
              fill="none"
              className="s:slate-12"
            />
            <rect x={x + 2} y={y + 2} width={3} height={3} rx={1} />
          </g>
        ))}
      </svg>
    </span>
  );
}
