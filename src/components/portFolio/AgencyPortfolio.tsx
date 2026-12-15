
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { allData, ProjectData } from "../allData";

type ProjectFilter = "All" | "Blockchain" | "Web" | "AI" | "Education";

interface EnterpriseCaseStudy {
  id: string;
  industry: string;
  title: string;
  challenge: string;
  solution: string;
  results: string[];
  metrics: Array<{ value: string; label: string }>;
  technologies: string[];
  client: string;
  description: string;
}

const enterpriseCaseStudies: EnterpriseCaseStudy[] = [
  {
    id: "saas",
    industry: "SaaS",
    title: "Scaling a SaaS Platform with a Dedicated Engineering Team",
    challenge:
      "The client was experiencing rapid customer growth but faced engineering capacity bottlenecks, delayed feature releases, increasing pressure on the in-house team, and difficulty hiring senior engineers quickly.",
    solution:
      "BawdicSoft deployed a dedicated senior engineering team that integrated directly with the client's internal processes. Senior full-stack engineers aligned with the client's agile delivery, sprint planning, reporting, code reviews and enterprise standards.",
    results: [
      "Feature release velocity increased by 2x",
      "Reduced development backlog by 40%",
      "Enabled the internal team to focus on core architecture",
      "Lowered overall development cost compared to local hiring",
    ],
    metrics: [
      { value: "2x", label: "Release velocity" },
      { value: "40%", label: "Backlog reduced" },
      { value: "100%", label: "Enterprise alignment" },
      { value: "200+", label: "Company size" },
    ],
    technologies: [
      "Agile Delivery",
      "Full-Stack Engineering",
      "Code Reviews",
      "Enterprise Standards",
      "Team Integration",
    ],
    client: "Confidential B2B SaaS Company",
    description: "US-based SaaS company with approximately 200 employees",
  },
  {
    id: "fintech",
    industry: "FinTech",
    title: "Modernizing a Legacy Platform for a FinTech Company",
    challenge:
      "The client's legacy platform struggled with poor scalability during peak usage, slow transaction processing, increasing maintenance costs, and limited flexibility.",
    solution:
      "BawdicSoft led a modernization initiative focused on performance, security and future scalability through architecture assessment, modular services, performance optimization and CI/CD.",
    results: [
      "Improved system performance",
      "Reduced production incidents",
      "Strengthened security posture",
      "Prepared the platform for future growth",
    ],
    metrics: [
      { value: "45%", label: "Performance gain" },
      { value: "70%", label: "Incidents reduced" },
      { value: "99.9%", label: "Security compliance" },
      { value: "24/7", label: "Operations" },
    ],
    technologies: [
      "Architecture Assessment",
      "Performance Optimization",
      "Security",
      "CI/CD",
      "Risk Management",
    ],
    client: "Confidential Financial Technology Provider",
    description: "Financial technology provider in the Middle East",
  },
  {
    id: "automation",
    industry: "SaaS / Operations",
    title: "AI Automation to Reduce Operational Costs",
    challenge:
      "The client relied heavily on manual processes for data processing, internal reporting and customer operations. These workflows were time-consuming, inconsistent and expensive.",
    solution:
      "BawdicSoft designed AI-driven automation workflows, automated data classification and processing, and integrated the solution with the client's existing systems.",
    results: [
      "Reduced operational costs by 30%+",
      "Cut manual processing time by over 50%",
      "Improved accuracy and reporting consistency",
      "Freed internal teams for higher-value work",
    ],
    metrics: [
      { value: "30%+", label: "Cost reduction" },
      { value: "50%+", label: "Time reduction" },
      { value: "99.5%", label: "Accuracy" },
      { value: "150+", label: "Employees" },
    ],
    technologies: [
      "AI Automation",
      "Data Processing",
      "System Integration",
      "Workflow Optimization",
      "Monitoring",
    ],
    client: "Confidential Operations Platform",
    description: "Operations platform with approximately 150 employees",
  },
  {
    id: "blockchain",
    industry: "FinTech / Digital Assets",
    title: "Secure Blockchain Infrastructure for a Digital Asset Platform",
    challenge:
      "The client required secure, scalable blockchain infrastructure to support digital asset transactions while ensuring system integrity, smart contract security and long-term maintainability.",
    solution:
      "BawdicSoft delivered enterprise-grade distributed systems with audit-ready smart contracts, blockchain-integrated backends, monitoring, logging and failure handling.",
    results: [
      "Secure and reliable transaction processing",
      "Platform scaled as usage increased",
      "Reduced operational risk",
      "Enabled confident commercialization",
    ],
    metrics: [
      { value: "100%", label: "Secure processing" },
      { value: "99.99%", label: "System reliability" },
      { value: "Zero", label: "Critical incidents" },
      { value: "24/7", label: "Monitoring" },
    ],
    technologies: [
      "Blockchain",
      "Smart Contract Security",
      "Distributed Systems",
      "Monitoring",
      "Web3 Infrastructure",
    ],
    client: "Stealth Web3 Infrastructure Company",
    description: "Web3 infrastructure company in Europe",
  },
];

const AgencyPortfolio = () => {
  const [mongoProjects, setMongoProjects] = useState<ProjectData[]>([]);
  const [selectedProject, setSelectedProject] =
    useState<ProjectData | null>(null);
  const [selectedCase, setSelectedCase] =
    useState<EnterpriseCaseStudy | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchProjects() {
      try {
        const response = await fetch("/api/admin/projects");
        const data = await response.json();

        if (data.success) {
          const formattedProjects: ProjectData[] = data.data.map(
            (project: Record<string, unknown>) => ({
              id: String(project._id),
              category:
                (project.category as ProjectData["category"]) || "design",
              projectName: String(
                project.projectName || "Untitled Project"
              ),
              projectImage:
                typeof project.projectImage === "string"
                  ? project.projectImage.replace("public/", "/")
                  : "/assets/placeholder.png",
              alternate: String(
                project.alternate || project.projectName || "Project"
              ),
              href: String(project.href || "#"),
              projectDesc: String(project.projectDesc || ""),
              technologies: Array.isArray(project.technologies)
                ? project.technologies.map(String)
                : [],
              detailDesc:
                typeof project.detailDesc === "string"
                  ? project.detailDesc
                  : undefined,
              challenge:
                typeof project.challenge === "string"
                  ? project.challenge
                  : undefined,
              solution:
                typeof project.solution === "string"
                  ? project.solution
                  : undefined,
              features: Array.isArray(project.features)
                ? project.features.map(String)
                : [],
              result:
                typeof project.result === "string"
                  ? project.result
                  : undefined,
              createdAt:
                typeof project.createdAt === "string"
                  ? project.createdAt
                  : undefined,
            })
          );

          setMongoProjects(formattedProjects);
        }
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
        setSelectedCase(null);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const allProjects = [...allData, ...mongoProjects].sort(
    (a, b) =>
      new Date(b.createdAt || "2000-01-01").getTime() -
      new Date(a.createdAt || "2000-01-01").getTime()
  );

  const getProjectFilter = (project: ProjectData): ProjectFilter => {
    const text =
      `${project.projectName} ${project.projectDesc} ${project.technologies.join(
        " "
      )}`.toLowerCase();

    if (
      text.includes("school") ||
      text.includes("education") ||
      text.includes("igcse")
    ) {
      return "Education";
    }

    if (
      text.includes("ai") ||
      text.includes("python") ||
      text.includes("tensorflow") ||
      text.includes("data")
    ) {
      return "AI";
    }

    if (
      text.includes("blockchain") ||
      text.includes("web3") ||
      text.includes("defi") ||
      text.includes("crypto") ||
      text.includes("solidity")
    ) {
      return "Blockchain";
    }

    return "Web";
  };

  const filteredProjects = allProjects.filter((project) => {
    const matchesFilter =
      activeFilter === "All" || getProjectFilter(project) === activeFilter;

    const query = search.trim().toLowerCase();

    const matchesSearch =
      !query ||
      `${project.projectName} ${project.projectDesc} ${project.technologies.join(
        " "
      )}`
        .toLowerCase()
        .includes(query);

    return matchesFilter && matchesSearch;
  });

  const closeModals = () => {
    setSelectedProject(null);
    setSelectedCase(null);
  };

  return (
    <>
      {/* Portfolio */}
      <section
        id="portfolio-grid"
        className="bg-[#0B1530] px-4 py-12 text-white sm:px-6 sm:py-16 md:px-10 md:py-18"
      >
        <div className="mx-auto max-w-6xl">
          {/* Section heading */}
          <div className="mb-7 text-center sm:mb-9">
            {/* <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-sky-300">
              Selected work
            </p> */}

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Projects Built For Impact.
            </h2>

            <p className="mx-auto mt-2 max-w-xl text-xs leading-5 text-slate-400 sm:text-sm">
              Explore digital products, platforms and solutions delivered by
              BawdicSoft.
            </p>
          </div>

          {/* Search + filters */}
          <div className="mx-auto mb-7 max-w-5xl rounded-xl border border-sky-200/10 bg-[#0E1F38] p-2.5 shadow-[0_10px_30px_rgba(0,0,0,.12)] sm:p-3">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap justify-center gap-1.5 lg:justify-start">
                {(
                  ["All", "Blockchain", "Web", "AI", "Education"] as ProjectFilter[]
                ).map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-md px-3 py-1.5 text-[10px] font-bold transition-all sm:text-[11px] ${
                      activeFilter === filter
                        ? "bg-sky-300 text-[#0B1530] shadow-sm shadow-sky-300/20"
                        : "text-slate-400 hover:bg-white/[0.07] hover:text-white"
                    }`}
                  >
                    {filter === "All"
                      ? "All"
                      : filter === "AI"
                      ? "AI & Data"
                      : filter}
                  </button>
                ))}
              </div>

              <div className="relative mx-auto w-full max-w-xs lg:mx-0 lg:w-56">
                <svg
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m21 21-4.35-4.35m1.35-5.4a6.75 6.75 0 1 1-13.5 0 6.75 6.75 0 0 1 13.5 0Z"
                  />
                </svg>

                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search projects..."
                  className="h-9 w-full rounded-md border border-white/[0.09] bg-[#081326] pl-9 pr-3 text-xs text-white outline-none placeholder:text-slate-600 transition focus:border-sky-300/40 focus:ring-2 focus:ring-sky-300/5"
                />
              </div>
            </div>
          </div>

          {/* Projects */}
          {loading ? (
            <div className="rounded-xl border border-white/[0.08] bg-[#112D4E] py-12 text-center">
              <div className="mx-auto mb-3 h-5 w-5 animate-spin rounded-full border-2 border-white/10 border-t-sky-300" />
              <p className="text-xs text-slate-400">Loading projects...</p>
            </div>
          ) : (
            <div className="mx-auto grid max-w-5xl min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group min-w-0 overflow-hidden rounded-xl border border-sky-200/10 bg-[#112D4E] shadow-[0_8px_25px_rgba(0,0,0,.12)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-300/35 hover:shadow-[0_16px_35px_rgba(0,0,0,.22)]"
                >
                  <div className="relative h-36 overflow-hidden bg-slate-100 sm:h-40">
                    <Image
                      src={project.projectImage}
                      alt={project.alternate}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                    />

                    <div className="absolute left-2.5 top-2.5">
                      <span className="rounded-md border border-black/5 bg-white/90 px-2 py-1 text-[8px] font-bold uppercase tracking-wider text-slate-700 shadow-sm">
                        {getProjectFilter(project)}
                      </span>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="min-w-0 break-words text-sm font-bold tracking-tight text-white sm:text-base">
                        {project.projectName}
                      </h3>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="shrink-0 text-sm text-sky-300 opacity-80 transition-all hover:scale-110 hover:opacity-100"
                        aria-label={`View ${project.projectName}`}
                      >
                        ↗
                      </button>
                    </div>

                    <p className="mt-1.5 line-clamp-2 text-[11px] leading-4.5 text-slate-300 sm:text-xs">
                      {project.projectDesc}
                    </p>

                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {project.technologies.slice(0, 3).map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md border border-white/[0.09] bg-[#173756] px-2 py-1 text-[8px] font-medium text-slate-300"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-white/[0.08] pt-2.5">
                      {project.href && project.href !== "#" ? (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[9px] font-semibold text-slate-400 transition-colors hover:text-white"
                        >
                          Live project ↗
                        </a>
                      ) : (
                        <span />
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-[9px] font-bold text-sky-300 transition-colors hover:text-sky-200"
                      >
                        Case study →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {!loading && filteredProjects.length === 0 && (
            <div className="mx-auto max-w-5xl rounded-xl border border-dashed border-white/10 bg-[#112D4E] py-10 text-center">
              <p className="text-sm font-semibold text-white">
                No projects found
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Try another search or category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Enterprise Case Studies */}
      <section
        id="case-studies"
        className="border-t border-white/[0.06] bg-[#091126] px-4 py-12 text-white sm:px-6 sm:py-16 md:px-10 md:py-18"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            {/* <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-sky-300">
              Enterprise work
            </p> */}

            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Enterprise Success Stories.
            </h2>

            <p className="mx-auto mt-2 max-w-xl text-xs leading-5 text-slate-400 sm:text-sm">
              Selected examples of how BawdicSoft solves complex technology
              challenges.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-2">
            {enterpriseCaseStudies.map((caseStudy) => (
              <article
                key={caseStudy.id}
                className="group flex min-w-0 flex-col rounded-xl border border-sky-200/10 bg-[#112D4E] p-4 shadow-[0_8px_25px_rgba(0,0,0,.12)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-300/35 hover:shadow-[0_16px_35px_rgba(0,0,0,.22)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-md border border-sky-300/15 bg-sky-300/[0.08] px-2 py-1 text-[8px] font-bold uppercase tracking-wider text-sky-300">
                    {caseStudy.industry}
                  </span>

                  <span className="text-[9px] font-medium text-slate-400">
                    {caseStudy.metrics[0]?.value}
                  </span>
                </div>

                <h3 className="mt-2.5 max-w-lg text-sm font-bold leading-snug text-white sm:text-base">
                  {caseStudy.title}
                </h3>

                <p className="mt-1.5 line-clamp-2 text-[11px] leading-4.5 text-slate-300">
                  {caseStudy.challenge}
                </p>

                <div className="mt-3 flex items-center justify-end border-t border-white/[0.08] pt-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedCase(caseStudy)}
                    className="rounded-md bg-white px-3 py-1.5 text-[9px] font-bold text-[#0B1530] transition-all hover:bg-sky-100"
                  >
                    Read case study →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-2 backdrop-blur-md sm:p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative my-auto max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0B1224] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-black/50 text-slate-300 backdrop-blur-md transition hover:bg-white/10 hover:text-white"
                aria-label="Close project case study"
              >
                ×
              </button>

              <div className="relative aspect-[4/3] w-full bg-[#070C18] sm:aspect-video">
                <Image
                  src={selectedProject.projectImage}
                  alt={selectedProject.projectName}
                  fill
                  className="object-contain p-5 sm:p-8"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1224] via-transparent to-transparent" />
              </div>

              <div className="relative z-10 -mt-8 px-5 pb-7 sm:-mt-14 sm:px-7 sm:pb-9">
                <div className="mb-3">
                  <span className="rounded-md bg-sky-300/10 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-sky-300">
                    Project case study
                  </span>
                </div>

                <h2 className="mb-5 break-words text-2xl font-bold text-white sm:text-3xl">
                  {selectedProject.projectName}
                </h2>

                <div className="space-y-5 text-sm leading-6 text-slate-300">
                  <p>
                    {selectedProject.detailDesc ||
                      selectedProject.projectDesc}
                  </p>

                  {selectedProject.challenge && (
                    <div>
                      <h4 className="mb-1.5 text-sm font-bold text-sky-300">
                        The Challenge
                      </h4>
                      <p className="text-slate-400">
                        {selectedProject.challenge}
                      </p>
                    </div>
                  )}

                  {selectedProject.solution && (
                    <div>
                      <h4 className="mb-1.5 text-sm font-bold text-sky-300">
                        Our Solution
                      </h4>
                      <p className="text-slate-400">
                        {selectedProject.solution}
                      </p>
                    </div>
                  )}

                  {selectedProject.features &&
                    selectedProject.features.length > 0 && (
                      <div>
                        <h4 className="mb-2 text-sm font-bold text-sky-300">
                          Key Features
                        </h4>

                        <ul className="space-y-1.5">
                          {selectedProject.features.map((feature, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-slate-400"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                  {selectedProject.result && (
                    <div>
                      <h4 className="mb-1.5 text-sm font-bold text-sky-300">
                        The Result
                      </h4>
                      <p className="text-slate-400">
                        {selectedProject.result}
                      </p>
                    </div>
                  )}

                  <div className="border-t border-white/[0.08] pt-5">
                    <h4 className="mb-3 text-sm font-bold text-white">
                      Technologies
                    </h4>

                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5 text-[10px] text-slate-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

     
      {/* <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/80 p-2 backdrop-blur-md sm:p-4"
            onClick={closeModals}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 15 }}
              className="relative my-auto max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="enterprise-case-title"
            >
              <div className="relative overflow-hidden bg-[#0B1530] px-5 py-7 text-white sm:px-7 sm:py-8">
                <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-sky-400/10 blur-3xl" />

                <button
                  type="button"
                  onClick={closeModals}
                  aria-label="Close case study"
                  className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-lg text-white transition hover:bg-white/10"
                >
                  ×
                </button>

                <span className="relative inline-flex rounded-md border border-sky-300/20 bg-sky-300/10 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-sky-200">
                  Enterprise case study
                </span>

                <h2
                  id="enterprise-case-title"
                  className="relative mt-3 max-w-3xl break-words pr-8 text-xl font-bold leading-tight sm:text-2xl md:text-3xl"
                >
                  {selectedCase.title}
                </h2>

                <p className="relative mt-2 text-xs text-slate-300">
                  {selectedCase.client} · {selectedCase.description}
                </p>
              </div>

              <div className="p-5 sm:p-7">
                {selectedCase.metrics.length > 0 && (
                  <div className="mb-7 grid grid-cols-2 gap-2.5 md:grid-cols-4">
                    {selectedCase.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-3 text-center"
                      >
                        <strong className="block text-xl font-bold text-blue-600">
                          {metric.value}
                        </strong>

                        <span className="mt-1 block text-[9px] leading-4 text-slate-500">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="grid gap-5 md:grid-cols-2">
                  <div className="rounded-xl border border-slate-100 p-4">
                    <h3 className="flex items-center text-xs font-bold text-slate-900">
                      <span className="mr-2 h-2 w-2 rounded-full bg-red-500" />
                      The Challenge
                    </h3>

                    <p className="mt-2.5 text-xs leading-5 text-slate-600">
                      {selectedCase.challenge}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-100 p-4">
                    <h3 className="flex items-center text-xs font-bold text-slate-900">
                      <span className="mr-2 h-2 w-2 rounded-full bg-blue-500" />
                      Our Approach
                    </h3>

                    <p className="mt-2.5 text-xs leading-5 text-slate-600">
                      {selectedCase.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-xs font-bold text-slate-900">
                    Key Results
                  </h3>

                  <ul className="mt-3 grid gap-2 md:grid-cols-2">
                    {selectedCase.results.map((result) => (
                      <li
                        key={result}
                        className="text-xs leading-5 text-slate-600"
                      >
                        <span className="mr-2 font-bold text-blue-600">
                          ✓
                        </span>
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-xl bg-sky-50 p-4">
                  <h3 className="text-xs font-bold text-slate-900">
                    Technologies &amp; Methodologies
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {selectedCase.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-sky-100 bg-white px-2.5 py-1.5 text-[10px] text-slate-600"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence> */}

      
      {/* Enterprise Modal */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/80 p-2 backdrop-blur-md sm:p-4"
            onClick={closeModals}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 15 }}
              className="relative my-auto max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0B1530] shadow-2xl"
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="enterprise-case-title"
            >
              {/* Header */}
              <div className="relative overflow-hidden bg-[#0B1530] px-5 py-7 text-white sm:px-7 sm:py-8">
                <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-sky-400/10 blur-3xl" />

                <button
                  type="button"
                  onClick={closeModals}
                  aria-label="Close case study"
                  className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-lg text-white transition hover:bg-white/10"
                >
                  ×
                </button>

                <span className="relative inline-flex rounded-md border border-sky-300/20 bg-sky-300/10 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-sky-200">
                  Enterprise case study
                </span>

                <h2
                  id="enterprise-case-title"
                  className="relative mt-3 max-w-3xl break-words pr-8 text-xl font-bold leading-tight text-white sm:text-2xl md:text-3xl"
                >
                  {selectedCase.title}
                </h2>

                <p className="relative mt-2 text-xs text-slate-300">
                  {selectedCase.client} · {selectedCase.description}
                </p>
              </div>

              {/* Content */}
              <div className="bg-[#0B1530] p-5 sm:p-7">
                {/* Metrics */}
                {selectedCase.metrics.length > 0 && (
                  <div className="mb-7 grid grid-cols-2 gap-2.5 md:grid-cols-4">
                    {selectedCase.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-white/10 bg-[#143B5E] px-3 py-3 text-center"
                      >
                        <strong className="block text-xl font-bold text-sky-300">
                          {metric.value}
                        </strong>

                        <span className="mt-1 block text-[9px] leading-4 text-slate-300">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Challenge + Approach */}
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-[#143B5E] p-4">
                    <h3 className="flex items-center text-xs font-bold text-white">
                      <span className="mr-2 h-2 w-2 rounded-full bg-red-400" />
                      The Challenge
                    </h3>

                    <p className="mt-2.5 text-xs leading-5 text-slate-300">
                      {selectedCase.challenge}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#143B5E] p-4">
                    <h3 className="flex items-center text-xs font-bold text-white">
                      <span className="mr-2 h-2 w-2 rounded-full bg-sky-300" />
                      Our Approach
                    </h3>

                    <p className="mt-2.5 text-xs leading-5 text-slate-300">
                      {selectedCase.solution}
                    </p>
                  </div>
                </div>

                {/* Results */}
                <div className="mt-6">
                  <h3 className="text-xs font-bold text-white">
                    Key Results
                  </h3>

                  <ul className="mt-3 grid gap-2 md:grid-cols-2">
                    {selectedCase.results.map((result) => (
                      <li
                        key={result}
                        className="rounded-lg border border-white/[0.07] bg-[#143B5E] px-3 py-2.5 text-xs leading-5 text-slate-300"
                      >
                        <span className="mr-2 font-bold text-sky-300">
                          ✓
                        </span>
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mt-6 rounded-xl border border-white/10 bg-[#143B5E] p-4">
                  <h3 className="text-xs font-bold text-white">
                    Technologies &amp; Methodologies
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {selectedCase.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/10 bg-[#0B1530] px-2.5 py-1.5 text-[10px] text-slate-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
`
    </>
  );
};

export default AgencyPortfolio;