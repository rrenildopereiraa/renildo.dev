import styles from "./streaming-text.module.css";

type StreamingTextProps = { text: string; streaming?: boolean };

/** Pass the text as it grows: <StreamingText text={answer} streaming={!done} /> */
export function StreamingText({ text, streaming = false }: StreamingTextProps) {
  // each word keeps the space after it, so lines break where they will stay
  const words = text.match(/\s*\S+\s*/g) ?? [];

  return (
    <p aria-live="polite" aria-busy={streaming} className={styles.root}>
      {words.map((word, index) => (
        <span key={index} className={styles.word}>
          {word}
        </span>
      ))}
      {streaming && <span aria-hidden className={styles.caret} />}
    </p>
  );
}
