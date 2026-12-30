import Image from "next/image";
import Link from "next/link";
import { BookCallButton } from "@/components/site/Button";
import { formatDate, getPosts } from "@/lib/server/blogs";
import { pageMeta } from "@/lib/seo";

export const revalidate = 300;

export const metadata = pageMeta({
  title: "Insights on AI, Blockchain and Software",
  description: "Notes from the BawdicSoft team on building AI systems, blockchain platforms and web applications.",
  path: "/blogs",
});

export default async function InsightsPage() {
  const posts = await getPosts();
  return (
    <section data-hero="paper" className="on-paper bg-paper">
      <div className="wrap min-h-[70vh] pb-[clamp(4.5rem,9vw,8rem)] pt-[calc(var(--header-h)+clamp(2.5rem,6vw,5.5rem))]">
        <h1 className="type-page">Insights</h1>
        <p className="type-lead mt-6 max-w-[34rem]">Notes from the team on building AI systems, blockchain platforms and web applications.</p>

        {posts.length ? (
          <ul className="mt-14 border-t border-ink-900">
            {posts.map((post) => (
              <li key={post.slug} className="border-b border-line">
                <Link href={`/blogs/${post.slug}`} className="group grid items-center gap-x-12 gap-y-6 py-9 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
                  <div>
                    <p className="text-muted">
                      {post.category}, {formatDate(post.date)}, {post.readTime}
                    </p>
                    <h2 className="type-title mt-2 transition-colors group-hover:text-volt">{post.title}</h2>
                    <p className="mt-4 max-w-[40rem] text-[1.125rem] text-muted">{post.excerpt}</p>
                  </div>
                  {post.image && (
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[4px]">
                      <Image src={post.image} alt="" fill sizes="(min-width: 768px) 35vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                    </div>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-14 border-t border-ink-900 pt-8">
            <p className="type-sub">The first articles are being written.</p>
            <p className="mt-2 max-w-[34rem] text-muted">If you have a question in the meantime, a call is quicker than an article.</p>
            <div className="mt-7">
              <BookCallButton topic="Insights" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
