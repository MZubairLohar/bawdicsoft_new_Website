import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import FinalCta from "@/components/site/FinalCta";
import { SITE_URL } from "@/content/company";
import { formatDate, getPost } from "@/lib/server/blogs";
import { JsonLd, pageMeta } from "@/lib/seo";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

const load = cache(getPost);

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await load((await params).slug);
  if (!post) return {};
  return pageMeta({ title: post.title, description: post.excerpt, path: `/blogs/${post.slug}`, image: post.image || undefined });
}

/* Posts are plain text with simple marks: # headings, bullets and paragraphs. */
function Body({ content }: { content: string }) {
  const blocks: { type: "h2" | "h3" | "p" | "ul"; text: string[] }[] = [];
  for (const raw of content.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const bullet = line.match(/^[-•*]\s+(.*)/);
    const heading = line.match(/^(#{1,4})\s+(.*)/);
    if (bullet) {
      const last = blocks.at(-1);
      if (last?.type === "ul") last.text.push(bullet[1]);
      else blocks.push({ type: "ul", text: [bullet[1]] });
    } else if (heading) blocks.push({ type: heading[1].length < 3 ? "h2" : "h3", text: [heading[2]] });
    else blocks.push({ type: "p", text: [line] });
  }
  return (
    <div className="grid gap-6 text-[1.1875rem] leading-[1.65]">
      {blocks.map((block, index) => {
        if (block.type === "h2") return <h2 key={index} className="type-title mt-6 !text-[clamp(1.625rem,2.6vw,2.25rem)]">{block.text[0]}</h2>;
        if (block.type === "h3") return <h3 key={index} className="type-sub mt-4">{block.text[0]}</h3>;
        if (block.type === "ul")
          return (
            <ul key={index} className="border-t border-line">
              {block.text.map((item) => (
                <li key={item} className="border-b border-line py-3">
                  {item}
                </li>
              ))}
            </ul>
          );
        return <p key={index}>{block.text[0]}</p>;
      })}
    </div>
  );
}

export default async function PostPage({ params }: Props) {
  const post = await load((await params).slug);
  if (!post) notFound();
  const url = `${SITE_URL}/blogs/${post.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          author: { "@type": "Organization", name: post.author },
          publisher: { "@id": `${SITE_URL}/#organization` },
          mainEntityOfPage: url,
        }}
      />
      <article data-hero="paper" className="on-paper bg-paper">
        <div className="wrap pb-[clamp(4rem,8vw,7rem)] pt-[calc(var(--header-h)+clamp(1.75rem,3.4vw,3.25rem))]">
          <Breadcrumbs
            items={[
              { name: "Insights", href: "/blogs" },
              { name: post.title, href: `/blogs/${post.slug}` },
            ]}
          />
          <h1 className="type-page mt-8 max-w-[64rem] lg:mt-12">{post.title}</h1>
          <p className="mt-6 text-muted">
            {post.author}, {formatDate(post.date)}, {post.readTime}
          </p>
          {post.image && (
            <div className="relative mt-10 aspect-[16/8] overflow-hidden rounded-[4px]">
              <Image src={post.image} alt="" fill priority sizes="94vw" className="object-cover" />
            </div>
          )}
          <div className="mt-12 grid gap-x-16 gap-y-10 border-t border-ink-900 pt-10 lg:grid-cols-[1fr_minmax(0,44rem)_1fr]">
            <aside className="grid content-start justify-items-start gap-2">
              <p className="text-muted">Share</p>
              <a className="link" target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}>
                LinkedIn
              </a>
              <a className="link" target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(url)}`}>
                X
              </a>
              <Link href="/blogs" className="link mt-4">
                All insights
              </Link>
            </aside>
            <Body content={post.content} />
          </div>
        </div>
      </article>
      <FinalCta title="Working on something like this?" text="We would like to hear about it." topic={post.title} />
    </>
  );
}
