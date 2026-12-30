import type { Metadata } from "next";
import { redirect } from "next/navigation";
import PostEditor from "@/components/site/forms/PostEditor";
import { isAdmin } from "@/lib/server/adminAuth";

export const metadata: Metadata = { title: "Write an article", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function CreatePostPage() {
  if (!(await isAdmin())) redirect("/admin/login");
  return (
    <section data-hero="paper" className="on-paper bg-paper">
      <div className="wrap max-w-[56rem] pb-24 pt-[calc(var(--header-h)+3rem)]">
        <h1 className="type-title">Write an article</h1>
        <PostEditor />
      </div>
    </section>
  );
}
