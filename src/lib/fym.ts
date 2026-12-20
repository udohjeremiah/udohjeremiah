import { type CollectionEntry, getCollection } from "astro:content";

export type FymIssue = CollectionEntry<"fym">;

export async function getPublishedFymIssues() {
  const issues = await getCollection("fym", ({ data }) => !data.draft);

  return issues.toSorted(
    (a, b) => b.data.publishedOn.getTime() - a.data.publishedOn.getTime(),
  );
}

export function getFymIssuePath(issue: FymIssue) {
  return `/fym/${issue.id}`;
}
