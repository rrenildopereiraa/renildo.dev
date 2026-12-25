/**
 * Turns a CSS Modules component into the same one with plain, global classes,
 * so the two versions cannot drift apart. `styles.root` becomes the component's
 * own name, and any other class gets that name in front.
 */
const plainName = (name: string, key: string) => (key === "root" ? name : `${name}-${key}`);

export function plainComponent(source: string, name: string): string {
  return source
    .replace(`import styles from "./${name}.module.css";`, `import "./${name}.css";`)
    .replace(/className=\{styles\.(\w+)\}/g, (_, key) => `className="${plainName(name, key)}"`)
    .replace(/className=\{`((?:\$\{styles\.\w+\} ?)+)`\}/g, (_, list) => {
      const classes = list.replace(/\$\{styles\.(\w+)\}/g, (_: string, key: string) =>
        plainName(name, key),
      );
      return `className="${classes}"`;
    })
    .replace(/\$\{styles\.(\w+)\}/g, (_, key) => plainName(name, key))
    .replace(/styles\.(\w+)/g, (_, key) => `"${plainName(name, key)}"`);
}

export function plainStyles(source: string, name: string): string {
  return source.replace(/\.([a-z]\w*)/gi, (_, key) => `.${plainName(name, key)}`);
}
