import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { markdownPath } from "@/lib/markdown";

// https://llmstxt.org — an index of the site's content in plain markdown.
export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection("blog")).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  const lines = [
    "# BishopCodes",
    "",
    "> Code, architecture, opinions, and the occasional rant.",
    "",
    "Every post is available as its raw markdown source by replacing the trailing slash of its URL with `.md`.",
    "",
    "## Posts",
    "",
    ...posts.map(
      (post) =>
        `- [${post.data.title}](${new URL(markdownPath(post.id), site).href}): ${post.data.description}`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
