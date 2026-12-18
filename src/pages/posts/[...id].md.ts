import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { toMarkdown } from "@/lib/markdown";
import type { Post } from "@/types/collections";

export const getStaticPaths = (async () => {
  const posts = await getCollection("blog");
  return posts.map((post) => ({
    params: { id: post.id },
    props: { post },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ post: Post }> = async ({ props, site }) =>
  new Response(await toMarkdown(props.post, site!), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
