import { CodeBlock } from "./stylecent.tsx";

const CODE = `export async function getPosts() {
  const response = await fetch("/api/posts");

  if (!response.ok) {
    throw new Error("Could not load the posts");
  }

  return response.json();
}`;

export default function Preview() {
  return (
    <div className="w:min(26rem,calc(100vw-4.75rem))">
      <CodeBlock title="posts.ts" code={CODE} highlight={[4, 5, 6]} />
    </div>
  );
}
