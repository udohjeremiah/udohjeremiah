import type { APIContext } from "astro";

import rss from "@astrojs/rss";

import { FYM_DESCRIPTION, FYM_TITLE } from "@/constants";
import { getFymIssuePath, getPublishedFymIssues } from "@/lib/fym";

export async function GET(context: APIContext) {
  const issues = await getPublishedFymIssues();
  const siteUrl = context.site ?? "https://udohjeremiah.com";

  return rss({
    title: FYM_TITLE,
    description: FYM_DESCRIPTION,
    site: new URL("/fym", siteUrl).toString(),
    items: issues.map((issue) => ({
      title: issue.data.title,
      description: issue.data.description,
      pubDate: issue.data.publishedOn,
      link: getFymIssuePath(issue),
    })),
    customData: "<language>en-GB</language>",
  });
}
