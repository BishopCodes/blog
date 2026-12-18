import { readFile } from "node:fs/promises";
import type { ImageMetadata } from "astro";
import type { Post } from "@/types/collections";

// Eager import so Astro emits each asset and we know its hashed build URL.
const assets = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/*",
  { eager: true },
);

const assetUrls = new Map(
  Object.entries(assets).map(([path, mod]) => [
    path.split("/").pop()!,
    mod.default.src,
  ]),
);

export const markdownPath = (id: string) => `/posts/${id}.md`;

/**
 * The post's source file, verbatim, for LLMs and other plain-text readers.
 * Only relative asset links are rewritten, since those paths don't exist on
 * the built site.
 */
export const toMarkdown = async (post: Post, site: URL) => {
  const source = await readFile(post.filePath!, "utf-8");

  return source.replace(
    /\]\((?:\.\.\/)+assets\/([^)\s]+)\)/g,
    (match, file: string) => {
      const url = assetUrls.get(file);
      return url ? `](${new URL(url, site).href})` : match;
    },
  );
};
