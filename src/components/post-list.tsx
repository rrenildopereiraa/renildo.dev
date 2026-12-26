import Link from "next/link";
import { formatDate } from "@/lib/date.ts";
import { MONO_STYLE } from "@/lib/fonts.ts";
import { POSTS } from "@/lib/posts.ts";

/** Every post, newest first, in the same rows as the experience and the projects. */
export function PostList({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <div className="btw:1 bs:s bc:border">
      {POSTS.map((post) => (
        <article key={post.slug} className="bbw:1 bs:s bc:border">
          <Link
            href={`/blog/${post.slug}`}
            className="d:f ai:b jc:sb g:4 fw:w py:4 td:none c:text h:c:accent tp:c tdu:150 fv:os:s fv:ow:2 fv:oc:accent"
          >
            <Heading className="m:0 fw:600 ls:2 fs:sm">{post.title}</Heading>
            <time
              dateTime={post.createdAt}
              className="fs:xs lh:4 c:text-dim ws:nw"
              style={MONO_STYLE}
            >
              {formatDate(post.createdAt)}
            </time>
          </Link>
        </article>
      ))}
    </div>
  );
}
