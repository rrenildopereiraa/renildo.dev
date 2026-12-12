import styles from "./backdrop.module.css";

/** The aurora behind the top of every page: a still, soft gradient. */
export function Backdrop() {
  return (
    <div aria-hidden="true" className="p:a t:0 l:0 w:100% h:140 zi:0 pe:none o:h">
      <div className={`p:a t:0 l:0 w:100% h:115 o:60 f-b:md ${styles.aurora}`} />
    </div>
  );
}
