"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { allData, ProjectData } from "@/components/allData";

export default function ProjectsSection() {
  const reduceMotion = useReducedMotion();
  const [mongoProjects, setMongoProjects] = useState<ProjectData[]>([]);

  useEffect(() => {
    let cancelled = false;

    async function loadProjects() {
      try {
        const response = await fetch("/api/admin/projects");
        const data = await response.json();
        if (!cancelled && data.success && Array.isArray(data.data)) {
          const projects = data.data.map((project: Record<string, unknown>) => ({
            id: String(project._id),
            category: (project.category as ProjectData["category"]) || "design",
            projectName: String(project.projectName || "Untitled Project"),
            projectImage: typeof project.projectImage === "string"
              ? project.projectImage.replace("public/", "/")
              : "/assets/placeholder.png",
            alternate: String(project.alternate || project.projectName || "Project"),
            href: String(project.href || "#"),
            projectDesc: String(project.projectDesc || ""),
            technologies: Array.isArray(project.technologies) ? project.technologies.map(String) : [],
          })) as ProjectData[];
          setMongoProjects(projects);
        }
      } catch {
        // Existing static portfolio remains available if the projects API is offline.
      }
    }

    loadProjects();
    return () => {
      cancelled = true;
    };
  }, []);

  const allProjects = [...allData, ...mongoProjects];

  const visibleProjects = allProjects.slice(0, 4);

  return (
    <section className="bg-[#0B1530] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-blue-600">Selected work</p>
            <h2 className="text-[38px] font-extrabold leading-none tracking-[-0.04em] sm:text-[48px]">
              Projects we have built.
            </h2>
          </div>
        </motion.div>

        <motion.div layout className="grid gap-5 md:grid-cols-12">
          {visibleProjects.map((project, index) => {
            const isWide = index === 0 || index === 3 || index === 4;
            const spanClass = isWide ? "md:col-span-7" : "md:col-span-5";
            const heightClass = index < 2 ? "h-[360px] sm:h-[420px]" : "h-[320px] sm:h-[360px]";

            return (
              <motion.article
                layout
                key={String(project.id)}
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, delay: reduceMotion ? 0 : (index % 4) * 0.07 }}
                className={`${spanClass} group relative overflow-hidden rounded-[18px] bg-slate-900 shadow-[0_16px_45px_rgba(15,23,42,.08)] ${heightClass}`}
              >
                {project.href && project.href !== "#" ? (
                  <Link
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 z-30 rounded-[18px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 focus-visible:ring-inset"
                    aria-label={`Open ${project.projectName} live project`}
                  />
                ) : (
                  <Link
                    href="/portfolio"
                    className="absolute inset-0 z-30 rounded-[18px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 focus-visible:ring-inset"
                    aria-label={`View ${project.projectName} in the portfolio`}
                  />
                )}

                <Image
                  src={project.projectImage}
                  alt={project.alternate}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.045]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071225] via-[#071225]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-7">
                  <div className="mb-3 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((technology) => (
                      <span key={technology} className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md">
                        {technology}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <h3 className="text-[24px] font-extrabold leading-tight text-white sm:text-[30px]">
                        {project.projectName}
                      </h3>
                      <p className="mt-2 max-w-[520px] line-clamp-2 text-sm leading-6 text-slate-200">
                        {project.projectDesc}
                      </p>
                    </div>
                    <span className="mb-1 flex h-11 w-11 flex-none items-center justify-center rounded-full border border-white/30 bg-white/10 text-lg text-white backdrop-blur-md transition duration-300 group-hover:rotate-[-45deg] group-hover:border-blue-400 group-hover:bg-blue-600">
                      ↗
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {allProjects.length > 4 && (
          <div className="mt-9 flex justify-center">
            <Link
              href="/portfolio"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-blue-600 px-7 text-sm font-bold text-blue-700 transition hover:-translate-y-0.5 hover:bg-blue-600 hover:text-white"
            >
              See more projects
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
