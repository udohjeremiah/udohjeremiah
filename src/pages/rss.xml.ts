import type { APIContext } from "astro";

import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

import { SITE_DESCRIPTION, SITE_TITLE } from "@/constants";

export async function GET(context: APIContext) {
  const posts = await getCollection("blog");
  const notes = await getCollection("notes");

  const items = [
    ...posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedOn,
      link: `/blog/${post.id}`,
    })),
    ...notes.map((note) => ({
      title: note.data.title,
      description: note.data.description,
      pubDate: note.data.publishedOn,
      link: `/notes/${note.id}`,
    })),
  ].toSorted((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site ?? "https://udohjeremiah.com",
    items,
  });
}
