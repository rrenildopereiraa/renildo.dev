/** Last non-empty path segment of a URL, if it matches `pattern`. */
export function lastPathSegment(url: string, pattern: RegExp): string | undefined {
  const last = url.replace(/\/+$/, "").split("/").pop();
  return last && pattern.test(last) ? last : undefined;
}
