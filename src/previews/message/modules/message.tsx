import type { ReactNode } from "react";
import styles from "./message.module.css";

type MessageProps = { children: ReactNode; name?: string; time?: string; mine?: boolean };

/** <Message name="Ana Costa" time="9:41">Hello!</Message> */
export function Message({ children, name, time, mine = false }: MessageProps) {
  return (
    <div className={`${styles.root} ${mine ? styles.mine : styles.theirs}`}>
      {name && <span className={styles.name}>{name}</span>}
      <div className={`${styles.bubble} ${mine ? styles.myBubble : styles.theirBubble}`}>
        {children}
      </div>
      {time && <span className={styles.time}>{time}</span>}
    </div>
  );
}
