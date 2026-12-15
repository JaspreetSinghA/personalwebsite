import { getCollection, type CollectionEntry } from "astro:content";

export const ACTIVITY_TAG = "activity";

export async function getPosts() {
  const posts = await getCollection("blog", ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const isActivity = (post: CollectionEntry<"blog">) => post.data.tags.includes(ACTIVITY_TAG);

/** Hand-written posts, excluding automated GitHub activity roundups. */
export async function getWriting() {
  return (await getPosts()).filter((p) => !isActivity(p));
}

export type Kind = CollectionEntry<"blog">["data"]["kind"];

/** Labels and URLs for each kind of post, in the order the blog's filter shows them. */
export const KINDS: { kind: Kind; label: string; path: string; description: string }[] = [
  { kind: "deep", label: "Deep dives", path: "deep-dives", description: "Full write-ups of a project: the problem, what I tried, and what I learned." },
  { kind: "recap", label: "Recaps", path: "recaps", description: "Every few weeks: what changed in a project, what I decided, and what's next." },
  { kind: "note", label: "Notes", path: "notes", description: "Short notes after a work session: one thing I learned or got wrong." },
];

export const kindLabel = (kind: Kind) => ({ note: "note", recap: "recap", deep: "deep dive" })[kind];

export async function getActivity() {
  return (await getPosts()).filter(isActivity);
}

export function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}

export function readingMinutes(body = "") {
  const words = body.replace(/<!--[\s\S]*?-->/g, "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}
