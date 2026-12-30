import "server-only";
import { blogs as localPosts } from "@/data/blogs";
import connectDB from "@/lib/db";
import { Blog, type IBlog } from "@/models/Blog";

export type Post = Pick<IBlog, "title" | "slug" | "excerpt" | "content" | "category" | "date" | "readTime" | "author" | "image">;

/* Two of the built-in posts were never written. They stay hidden until they are. */
const unfinished = /^Yahan /;
const fallback: Post[] = localPosts.filter((post) => !unfinished.test(post.content));

const fields = "title slug excerpt category date readTime author image";

async function fromDatabase<T>(query: () => Promise<T>): Promise<T | null> {
  if (!process.env.MONGODB_URI) return null;
  try {
    await connectDB();
    return await query();
  } catch (error) {
    console.error("[blogs] database unavailable:", (error as Error).message);
    return null;
  }
}

/** Published posts, newest first. Built-in posts fill in when the database has none. */
export async function getPosts(): Promise<Post[]> {
  const saved = await fromDatabase(() => Blog.find().select(fields).sort({ date: -1 }).lean<Post[]>());
  return saved?.length ? saved : fallback;
}

export async function getPost(slug: string): Promise<Post | null> {
  const saved = await fromDatabase(() => Blog.findOne({ slug }).lean<Post>());
  return saved ?? fallback.find((post) => post.slug === slug) ?? null;
}

export function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
