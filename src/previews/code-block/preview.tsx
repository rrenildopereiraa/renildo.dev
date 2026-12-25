import { Demo, type Move } from "../demo.tsx";
import { CodeBlock } from "./stylecent.tsx";

const POSTS = `export async function getPosts() {
  const response = await fetch("/api/posts");

  if (!response.ok) {
    throw new Error("Could not load the posts");
  }

  return response.json();
}`;

const PAGE = `import { getPosts } from "./posts";

// newest first
export async function getLatest() {
  const posts = await getPosts();

  return posts
    .toSorted((a, b) => b.date - a.date)
    .slice(0, 3);
}`;

const FILES = [
  { name: "posts.ts", code: `${POSTS}\n`, highlight: [4, 5, 6] },
  { name: "latest.ts", code: PAGE, highlight: [7, 8, 9] },
];

const SCRIPT: Move[] = [
  { to: "[role=tab]", at: 1, press: true, wait: 1800 },
  { to: "[role=tab]", at: 0, press: true, wait: 1800 },
];

export default function Preview() {
  return (
    <Demo script={SCRIPT} hint="Switch files">
      <div className="w:min(26rem,calc(100vw-4.75rem))">
        <CodeBlock files={FILES} />
      </div>
    </Demo>
  );
}
