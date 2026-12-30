import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/case-studies";
import { SITE_URL } from "@/content/company";
import { projects } from "@/content/projects";
import { servicePath, services } from "@/content/services";
import { getPosts } from "@/lib/server/blogs";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  const entry = (path: string, priority: number) => ({ url: `${SITE_URL}${path}`, priority });
  return [
    entry("", 1),
    entry("/services", 0.9),
    ...services.map((service) => entry(servicePath(service), 0.9)),
    entry("/portfolio", 0.8),
    ...projects.map((project) => entry(`/portfolio/${project.slug}`, 0.7)),
    entry("/casestudies", 0.8),
    ...caseStudies.map((study) => entry(`/casestudies/${study.slug}`, 0.7)),
    entry("/about-us", 0.7),
    entry("/careers", 0.6),
    entry("/contact-us", 0.8),
    entry("/blogs", 0.5),
    ...posts.map((post) => entry(`/blogs/${post.slug}`, 0.5)),
    entry("/privacy", 0.2),
  ];
}
