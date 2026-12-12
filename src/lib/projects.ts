import { readdir } from "node:fs/promises";
import path from "node:path";
import type { ComponentType } from "react";

export type ProjectMeta = {
  title: string;
  /** Fallback for the card when GitHub cannot be reached at build time. */
  description?: string;
  /** The GitHub repository whose description and metadata the card uses. */
  repository: string;
  createdAt: string;
  published?: boolean;
  /** The project's own site. Its favicon is the card's icon. */
  site: string;
  /** Rendered below the creation date on the project page. */
  ogImage?: string;
  favorite?: boolean;
};

export type Project = Omit<ProjectMeta, "description"> & {
  slug: string;
  description: string;
  /** The project site's favicon URL, read from the site itself. */
  favicon: string;
};

export type LoadedProject = Project & { Content: ComponentType };

const PROJECTS_DIR = path.join(process.cwd(), "src/content/projects");
const GITHUB_REPO = /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/?$/;

async function slugs(): Promise<string[]> {
  const entries = await readdir(PROJECTS_DIR);
  return entries
    .filter((entry) => entry.endsWith(".mdx"))
    .map((entry) => entry.replace(/\.mdx$/, ""));
}

const favicons = new Map<string, Promise<string>>();

/** The project site's favicon, without storing a copy in this repository. */
async function resolveFavicon(site: string): Promise<string> {
  const base = /^https?:\/\//.test(site) ? site : `https://${site}`;
  const cached = favicons.get(base);
  if (cached) return cached;

  const request = (async () => {
    try {
      const response = await fetch(base, {
        next: { revalidate: 86400 },
        signal: AbortSignal.timeout(5000),
      });
      if (response.ok) {
        const html = await response.text();
        const tag = html.match(/<link[^>]+rel=["'][^"']*icon[^"']*["'][^>]*>/i)?.[0];
        const href = tag?.match(/href=["']([^"']+)["']/i)?.[1];
        if (href) return new URL(href, base).href;
      }
    } catch {
      // fall through to the favicon service
    }

    return `https://www.google.com/s2/favicons?domain_url=${encodeURIComponent(base)}&sz=128`;
  })();

  favicons.set(base, request);
  return request;
}

const descriptions = new Map<string, Promise<string | undefined>>();

async function githubDescription(repository: string): Promise<string | undefined> {
  const cached = descriptions.get(repository);
  if (cached) return cached;

  const request = (async () => {
    const match = repository.match(GITHUB_REPO);
    if (!match) return undefined;

    try {
      const response = await fetch(`https://api.github.com/repos/${match[1]}/${match[2]}`, {
        headers: {
          Accept: "application/vnd.github+json",
          ...(process.env.GITHUB_TOKEN
            ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
            : {}),
        },
        next: { revalidate: 3600 },
      });
      if (!response.ok) return undefined;

      const repo = (await response.json()) as { description?: string | null };
      return repo.description ?? undefined;
    } catch {
      return undefined;
    }
  })();

  descriptions.set(repository, request);
  return request;
}

/** Turns a remote favicon into a data URI, so Satori can draw it. */
export async function faviconData(url: string): Promise<string | undefined> {
  try {
    const response = await fetch(url, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return undefined;

    const type = response.headers.get("content-type")?.split(";")[0] ?? "image/png";
    const data = Buffer.from(await response.arrayBuffer());
    return `data:${type};base64,${data.toString("base64")}`;
  } catch {
    return undefined;
  }
}

export async function loadProject(slug: string): Promise<LoadedProject | undefined> {
  // `slug` comes from the URL; reject anything that could reach the module context.
  if (!/^[a-z0-9-]+$/.test(slug)) return undefined;
  if (!(await slugs()).includes(slug)) return undefined;

  const loaded = await import(`../content/projects/${slug}.mdx`);
  if (!loaded.meta) {
    throw new Error(`src/content/projects/${slug}.mdx is missing its \`meta\` export.`);
  }

  const meta = loaded.meta as ProjectMeta;
  const description = (await githubDescription(meta.repository)) ?? meta.description ?? "";

  return {
    ...meta,
    description,
    slug,
    favicon: await resolveFavicon(meta.site),
    Content: loaded.default,
  };
}

export async function getProjects(): Promise<Project[]> {
  const all = await Promise.all(
    (await slugs()).map(async (slug) => {
      const project = await loadProject(slug);
      if (!project) return undefined;
      const { Content: _Content, ...rest } = project;
      return rest;
    }),
  );

  return (
    all
      .filter((project): project is Project => project !== undefined)
      .filter((project) => project.published !== false)
      // newest first
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  );
}
