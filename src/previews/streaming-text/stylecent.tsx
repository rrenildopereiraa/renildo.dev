// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   text:   { light: "#1b1e33", dark: "#e7e9f6" }
//   accent: { light: "#5d68cc", dark: "#bec6f2" }

type StreamingTextProps = { text: string; streaming?: boolean };

/** Pass the text as it grows: <StreamingText text={answer} streaming={!done} /> */
export function StreamingText({ text, streaming = false }: StreamingTextProps) {
  // each word keeps the space after it, so lines break where they will stay
  const words = text.match(/\s*\S+\s*/g) ?? [];

  return (
    <p aria-live="polite" aria-busy={streaming} className="c:text fs:sm lh:5 ws:pw">
      {words.map((word, index) => (
        <span key={index} className="tp:a tdu:500 ttf:eo @st:o:0 @st:f-b:xs @prm:tp:none">
          {word}
        </span>
      ))}
      {streaming && <span aria-hidden className="d:ib w:2 h:2 ml:1 br:9999 bg:accent" />}
    </p>
  );
}
