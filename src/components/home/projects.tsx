// // "use client";

// // import Image from "next/image";
// // import Link from "next/link";
// // import { useEffect, useState } from "react";
// // import { motion, useReducedMotion } from "framer-motion";
// // import { allData, ProjectData } from "@/components/allData";

// // export default function ProjectsSection() {
// //   const reduceMotion = useReducedMotion();
// //   const [mongoProjects, setMongoProjects] = useState<ProjectData[]>([]);

// //   useEffect(() => {
// //     let cancelled = false;

// //     async function loadProjects() {
// //       try {
// //         const response = await fetch("/api/admin/projects");
// //         const data = await response.json();
// //         if (!cancelled && data.success && Array.isArray(data.data)) {
// //           const projects = data.data.map((project: Record<string, unknown>) => ({
// //             id: String(project._id),
// //             category: (project.category as ProjectData["category"]) || "design",
// //             projectName: String(project.projectName || "Untitled Project"),
// //             projectImage: typeof project.projectImage === "string"
// //               ? project.projectImage.replace("public/", "/")
// //               : "/assets/placeholder.png",
// //             alternate: String(project.alternate || project.projectName || "Project"),
// //             href: String(project.href || "#"),
// //             projectDesc: String(project.projectDesc || ""),
// //             technologies: Array.isArray(project.technologies) ? project.technologies.map(String) : [],
// //           })) as ProjectData[];
// //           setMongoProjects(projects);
// //         }
// //       } catch {
// //         // Existing static portfolio remains available if the projects API is offline.
// //       }
// //     }

// //     loadProjects();
// //     return () => {
// //       cancelled = true;
// //     };
// //   }, []);

// //   const allProjects = [...allData, ...mongoProjects];

// //   const visibleProjects = allProjects.slice(0, 4);

// //   return (
// //     <section className="bg-[#0B1530] py-16 text-white sm:py-20 lg:py-24">
// //       <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
// //         <motion.div
// //           initial={reduceMotion ? false : { opacity: 0, y: 20 }}
// //           whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
// //           viewport={{ once: true, amount: 0.4 }}
// //           transition={{ duration: 0.5 }}
// //           className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
// //         >
// //           <div>
// //             <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-blue-600">Selected work</p>
// //             <h2 className="text-[38px] font-extrabold leading-none tracking-[-0.04em] sm:text-[48px]">
// //               Projects we have built.
// //             </h2>
// //           </div>
// //         </motion.div>

// //         <motion.div layout className="grid gap-5 md:grid-cols-12">
// //           {visibleProjects.map((project, index) => {
// //             const isWide = index === 0 || index === 3 || index === 4;
// //             const spanClass = isWide ? "md:col-span-7" : "md:col-span-5";
// //             const heightClass = index < 2 ? "h-[360px] sm:h-[420px]" : "h-[320px] sm:h-[360px]";

// //             return (
// //               <motion.article
// //                 layout
// //                 key={String(project.id)}
// //                 initial={reduceMotion ? false : { opacity: 0, y: 28 }}
// //                 whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
// //                 viewport={{ once: true, amount: 0.15 }}
// //                 transition={{ duration: 0.48, delay: reduceMotion ? 0 : (index % 4) * 0.07 }}
// //                 className={`${spanClass} group relative overflow-hidden rounded-[18px] bg-slate-900 shadow-[0_16px_45px_rgba(15,23,42,.08)] ${heightClass}`}
// //               >
// //                 {project.href && project.href !== "#" ? (
// //                   <Link
// //                     href={project.href}
// //                     target="_blank"
// //                     rel="noopener noreferrer"
// //                     className="absolute inset-0 z-30 rounded-[18px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 focus-visible:ring-inset"
// //                     aria-label={`Open ${project.projectName} live project`}
// //                   />
// //                 ) : (
// //                   <Link
// //                     href="/portfolio"
// //                     className="absolute inset-0 z-30 rounded-[18px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 focus-visible:ring-inset"
// //                     aria-label={`View ${project.projectName} in the portfolio`}
// //                   />
// //                 )}

// //                 <Image
// //                   src={project.projectImage}
// //                   alt={project.alternate}
// //                   fill
// //                   sizes="(max-width: 768px) 100vw, 55vw"
// //                   className="object-cover transition duration-700 ease-out group-hover:scale-[1.045]"
// //                 />
// //                 <div className="absolute inset-0 bg-gradient-to-t from-[#071225] via-[#071225]/20 to-transparent" />
// //                 <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-7">
// //                   <div className="mb-3 flex flex-wrap gap-2">
// //                     {project.technologies.slice(0, 3).map((technology) => (
// //                       <span key={technology} className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md">
// //                         {technology}
// //                       </span>
// //                     ))}
// //                   </div>
// //                   <div className="flex items-end justify-between gap-4">
// //                     <div>
// //                       <h3 className="text-[24px] font-extrabold leading-tight text-white sm:text-[30px]">
// //                         {project.projectName}
// //                       </h3>
// //                       <p className="mt-2 max-w-[520px] line-clamp-2 text-sm leading-6 text-slate-200">
// //                         {project.projectDesc}
// //                       </p>
// //                     </div>
// //                     <span className="mb-1 flex h-11 w-11 flex-none items-center justify-center rounded-full border border-white/30 bg-white/10 text-lg text-white backdrop-blur-md transition duration-300 group-hover:rotate-[-45deg] group-hover:border-blue-400 group-hover:bg-blue-600">
// //                       ↗
// //                     </span>
// //                   </div>
// //                 </div>
// //               </motion.article>
// //             );
// //           })}
// //         </motion.div>

// //         {allProjects.length > 4 && (
// //           <div className="mt-9 flex justify-center">
// //             <Link
// //               href="/portfolio"
// //               className="inline-flex min-h-12 items-center justify-center rounded-full border border-blue-600 px-7 text-sm font-bold text-blue-700 transition hover:-translate-y-0.5 hover:bg-blue-600 hover:text-white"
// //             >
// //               See more projects
// //             </Link>
// //           </div>
// //         )}
// //       </div>
// //     </section>
// //   );
// // }




// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useState } from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { allData, ProjectData } from "@/components/allData";

// const AUTOPLAY_SECONDS = 6;

// export default function ProjectsSection() {
//   const reduceMotion = useReducedMotion();
//   const [mongoProjects, setMongoProjects] = useState<ProjectData[]>([]);
//   const [active, setActive] = useState(0);
//   const [paused, setPaused] = useState(false);

//   useEffect(() => {
//     let cancelled = false;

//     async function loadProjects() {
//       try {
//         const response = await fetch("/api/admin/projects");
//         const data = await response.json();
//         if (!cancelled && data.success && Array.isArray(data.data)) {
//           const projects = data.data.map((project: Record<string, unknown>) => ({
//             id: String(project._id),
//             category: (project.category as ProjectData["category"]) || "design",
//             projectName: String(project.projectName || "Untitled Project"),
//             projectImage: typeof project.projectImage === "string"
//               ? project.projectImage.replace("public/", "/")
//               : "/assets/placeholder.png",
//             alternate: String(project.alternate || project.projectName || "Project"),
//             href: String(project.href || "#"),
//             projectDesc: String(project.projectDesc || ""),
//             technologies: Array.isArray(project.technologies) ? project.technologies.map(String) : [],
//           })) as ProjectData[];
//           setMongoProjects(projects);
//         }
//       } catch {
//         // Existing static portfolio remains available if the projects API is offline.
//       }
//     }

//     loadProjects();
//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   const allProjects = [...allData, ...mongoProjects];

//   const visibleProjects = allProjects.slice(0, 4);

//   const total = visibleProjects.length;
//   const current = total > 0 ? Math.min(active, total - 1) : 0;
//   const pad = (n: number) => String(n).padStart(2, "0");

//   return (
//     <section className="relative overflow-hidden bg-[#0B1530] py-16 text-white sm:py-20 lg:py-24">
//       {/* Background decoration */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 opacity-[0.07]"
//         style={{
//           backgroundImage:
//             "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
//           backgroundSize: "56px 56px",
//           maskImage: "radial-gradient(ellipse at 50% 30%, black 20%, transparent 75%)",
//           WebkitMaskImage: "radial-gradient(ellipse at 50% 30%, black 20%, transparent 75%)",
//         }}
//       />
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-[#143B5E] opacity-50 blur-[120px]"
//       />
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#112D4E] opacity-70 blur-[120px]"
//       />

//       <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
//         {/* Header */}
//         <motion.div
//           initial={reduceMotion ? false : { opacity: 0, y: 20 }}
//           whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.4 }}
//           transition={{ duration: 0.5 }}
//           className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
//         >
//           <div>
//             <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-sky-400">
//               <span className="h-px w-8 bg-sky-400" />
//               Selected work
//             </p>
//             <h2 className="text-[38px] font-extrabold leading-none tracking-[-0.04em] sm:text-[48px] lg:text-[56px]">
//               Projects we have built.
//             </h2>
//           </div>

//           {total > 0 && (
//             <div className="flex items-baseline gap-2 font-extrabold tabular-nums">
//               <span className="text-[40px] leading-none text-white sm:text-[48px]">
//                 {pad(current + 1)}
//               </span>
//               <span className="text-lg text-white/40">/ {pad(total)}</span>
//             </div>
//           )}
//         </motion.div>

//         {/* Expanding showcase */}
//         <div
//           className="flex flex-col gap-3 lg:h-[600px] lg:flex-row"
//           onMouseEnter={() => setPaused(true)}
//           onMouseLeave={() => setPaused(false)}
//           onFocus={() => setPaused(true)}
//           onBlur={() => setPaused(false)}
//         >
//           {visibleProjects.map((project, index) => {
//             const isActive = index === current;
//             const hasLink = project.href && project.href !== "#";

//             return (
//               <motion.article
//                 key={String(project.id)}
//                 initial={reduceMotion ? false : { opacity: 0, y: 30 }}
//                 whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.1 }}
//                 transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.08 }}
//                 onMouseEnter={() => setActive(index)}
//                 className={[
//                   "group relative overflow-hidden rounded-[22px] bg-[#112D4E] ring-1 ring-white/10",
//                   "transition-[flex-grow,height,box-shadow] duration-700 ease-[cubic-bezier(.22,.8,.24,1)]",
//                   isActive
//                     ? "h-[440px] shadow-[0_24px_70px_rgba(0,0,0,.45)] lg:h-auto lg:flex-[5_1_0%]"
//                     : "h-[92px] lg:h-auto lg:flex-[1_1_0%]",
//                 ].join(" ")}
//               >
//                 {/* Image */}
//                 <Image
//                   src={project.projectImage}
//                   alt={project.alternate}
//                   fill
//                   sizes="(max-width: 1024px) 100vw, 55vw"
//                   className={`object-cover transition duration-[900ms] ease-out ${
//                     isActive ? "scale-105 opacity-100" : "scale-100 opacity-40 grayscale"
//                   }`}
//                 />

//                 {/* Overlays */}
//                 <div
//                   className={`absolute inset-0 transition duration-700 ${
//                     isActive
//                       ? "bg-gradient-to-t from-[#071225] via-[#071225]/30 to-transparent"
//                       : "bg-[#0B1530]/60"
//                   }`}
//                 />

//                 {/* Collapsed label */}
//                 <div
//                   className={`pointer-events-none absolute inset-0 z-10 flex items-center gap-4 px-5 transition-opacity duration-500 lg:flex-col lg:items-start lg:justify-between lg:p-6 ${
//                     isActive ? "opacity-0" : "opacity-100 delay-300"
//                   }`}
//                 >
//                   <span className="text-sm font-extrabold tabular-nums text-sky-400">
//                     {pad(index + 1)}
//                   </span>
//                   <span className="truncate text-[18px] font-extrabold leading-tight text-white lg:text-[22px] lg:[writing-mode:vertical-rl] lg:rotate-180">
//                     {project.projectName}
//                   </span>
//                 </div>

//                 {/* Expanded content */}
//                 <div
//                   className={`absolute inset-x-0 bottom-0 z-10 p-5 transition-all duration-700 sm:p-8 ${
//                     isActive
//                       ? "translate-y-0 opacity-100 delay-300"
//                       : "pointer-events-none translate-y-6 opacity-0"
//                   }`}
//                 >
//                   <div className="mb-4 flex flex-wrap items-center gap-2">
//                     <span className="mr-1 text-sm font-extrabold tabular-nums text-sky-400">
//                       {pad(index + 1)}
//                     </span>
//                     {project.technologies.slice(0, 3).map((technology) => (
//                       <span
//                         key={technology}
//                         className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md"
//                       >
//                         {technology}
//                       </span>
//                     ))}
//                   </div>

//                   <div className="flex items-end justify-between gap-4">
//                     <div className="min-w-0">
//                       <h3 className="text-[26px] font-extrabold leading-tight text-white sm:text-[34px]">
//                         {project.projectName}
//                       </h3>
//                       <p className="mt-2 max-w-[520px] line-clamp-2 text-sm leading-6 text-slate-200">
//                         {project.projectDesc}
//                       </p>
//                     </div>
//                     <span className="mb-1 flex h-12 w-12 flex-none items-center justify-center rounded-full border border-white/30 bg-white/10 text-lg text-white backdrop-blur-md transition duration-300 group-hover:rotate-[-45deg] group-hover:border-white group-hover:bg-white group-hover:text-[#0B1530]">
//                       ↗
//                     </span>
//                   </div>
//                 </div>

//                 {/* Autoplay progress */}
//                 {isActive && !reduceMotion && !paused && total > 1 && (
//                   <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/15">
//                     <motion.div
//                       key={`progress-${current}`}
//                       className="h-full bg-white"
//                       initial={{ width: "0%" }}
//                       animate={{ width: "100%" }}
//                       transition={{ duration: AUTOPLAY_SECONDS, ease: "linear" }}
//                       onAnimationComplete={() => setActive((prev) => (prev + 1) % total)}
//                     />
//                   </div>
//                 )}

//                 {/* Click layer: opens the project when active, otherwise expands the panel */}
//                 {isActive ? (
//                   hasLink ? (
//                     <Link
//                       href={project.href}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="absolute inset-0 z-30 rounded-[22px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 focus-visible:ring-inset"
//                       aria-label={`Open ${project.projectName} live project`}
//                     />
//                   ) : (
//                     <Link
//                       href="/portfolio"
//                       className="absolute inset-0 z-30 rounded-[22px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 focus-visible:ring-inset"
//                       aria-label={`View ${project.projectName} in the portfolio`}
//                     />
//                   )
//                 ) : (
//                   <button
//                     type="button"
//                     onClick={() => setActive(index)}
//                     onFocus={() => setActive(index)}
//                     className="absolute inset-0 z-30 cursor-pointer rounded-[22px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 focus-visible:ring-inset"
//                     aria-label={`Show ${project.projectName}`}
//                   />
//                 )}
//               </motion.article>
//             );
//           })}
//         </div>

//         {allProjects.length > 4 && (
//           <div className="mt-10 flex justify-center">
//             <Link
//               href="/portfolio"
//               className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-7 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#0B1530]"
//             >
//               See more projects
//             </Link>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { allData, ProjectData } from "@/components/allData";

const AUTOPLAY_SECONDS = 6;

export default function ProjectsSection() {
  const reduceMotion = useReducedMotion();
  const [mongoProjects, setMongoProjects] = useState<ProjectData[]>([]);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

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

  const total = visibleProjects.length;
  const current = total > 0 ? Math.min(active, total - 1) : 0;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="relative overflow-hidden bg-[#0B1530] py-12 text-white sm:py-14 lg:py-16">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 50% 30%, black 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 30%, black 20%, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-[360px] w-[360px] rounded-full bg-[#143B5E] opacity-50 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-[360px] w-[360px] rounded-full bg-[#112D4E] opacity-70 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        {/* Header (centered) */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-col items-center text-center"
        >
          {/* <p className="mb-3 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-sky-400">
            <span className="h-px w-8 bg-sky-400" />
            Selected work
            <span className="h-px w-8 bg-sky-400" />
          </p> */}
           <h2 className="text-[28px] font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-[34px] lg:text-[40px]">
            Projects We Have Built.
          </h2>
        </motion.div>

        {/* Expanding showcase */}
        <div
          className="flex flex-col gap-3 lg:h-[440px] lg:flex-row"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {visibleProjects.map((project, index) => {
            const isActive = index === current;
            const hasLink = project.href && project.href !== "#";

            return (
              <motion.article
                key={String(project.id)}
                initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.08 }}
                onMouseEnter={() => setActive(index)}
                className={[
                  "group relative overflow-hidden rounded-[18px] bg-[#112D4E] ring-1 ring-white/10",
                  "transition-[flex-grow,height,box-shadow] duration-700 ease-[cubic-bezier(.22,.8,.24,1)]",
                  isActive
                    ? "h-[360px] shadow-[0_24px_70px_rgba(0,0,0,.45)] lg:h-auto lg:flex-[5_1_0%]"
                    : "h-[76px] lg:h-auto lg:flex-[1_1_0%]",
                ].join(" ")}
              >
                {/* Image */}
                <Image
                  src={project.projectImage}
                  alt={project.alternate}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className={`object-cover transition duration-[900ms] ease-out ${
                    isActive ? "scale-105 opacity-100" : "scale-100 opacity-40 grayscale"
                  }`}
                />

                {/* Overlays */}
                <div
                  className={`absolute inset-0 transition duration-700 ${
                    isActive
                      ? "bg-gradient-to-t from-[#071225] via-[#071225]/30 to-transparent"
                      : "bg-[#0B1530]/60"
                  }`}
                />

                {/* Collapsed label */}
                <div
                  className={`pointer-events-none absolute inset-0 z-10 flex items-center gap-4 px-5 transition-opacity duration-500 lg:flex-col lg:items-start lg:justify-between lg:p-5 ${
                    isActive ? "opacity-0" : "opacity-100 delay-300"
                  }`}
                >
                  <span className="text-sm font-extrabold tabular-nums text-sky-400">
                    {pad(index + 1)}
                  </span>
                  <span className="truncate text-[17px] font-extrabold leading-tight text-white lg:text-[20px] lg:[writing-mode:vertical-rl] lg:rotate-180">
                    {project.projectName}
                  </span>
                </div>

                {/* Expanded content */}
                <div
                  className={`absolute inset-x-0 bottom-0 z-20 p-5 transition-all duration-700 sm:p-6 ${
                    isActive
                      ? "translate-y-0 opacity-100 delay-300"
                      : "pointer-events-none translate-y-6 opacity-0"
                  }`}
                >
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="mr-1 text-sm font-extrabold tabular-nums text-sky-400">
                      {pad(index + 1)}
                    </span>
                    {project.technologies.slice(0, 3).map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="text-[24px] font-extrabold leading-tight text-white sm:text-[30px]">
                        {project.projectName}
                      </h3>
                      <p className="mt-2 max-w-[520px] line-clamp-2 text-sm leading-6 text-slate-200">
                        {project.projectDesc}
                      </p>
                    </div>

                    {/* Box button: the only way to open the project */}
                    {hasLink ? (
                      <Link
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 flex-none items-center justify-center gap-2 rounded-lg border border-white bg-white px-5 text-sm font-bold text-[#0B1530] transition duration-300 hover:-translate-y-0.5 hover:bg-transparent hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400"
                        aria-label={`Open ${project.projectName} live project`}
                      >
                        View project
                        <span aria-hidden="true">↗</span>
                      </Link>
                    ) : (
                      <Link
                        href="/portfolio"
                        className="inline-flex min-h-11 flex-none items-center justify-center gap-2 rounded-lg border border-white bg-white px-5 text-sm font-bold text-[#0B1530] transition duration-300 hover:-translate-y-0.5 hover:bg-transparent hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400"
                        aria-label={`View ${project.projectName} in the portfolio`}
                      >
                        View project
                        <span aria-hidden="true">↗</span>
                      </Link>
                    )}
                  </div>
                </div>

                {/* Autoplay progress */}
                {isActive && !reduceMotion && !paused && total > 1 && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[3px] bg-white/15">
                    <motion.div
                      key={`progress-${current}`}
                      className="h-full bg-white"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: AUTOPLAY_SECONDS, ease: "linear" }}
                      onAnimationComplete={() => setActive((prev) => (prev + 1) % total)}
                    />
                  </div>
                )}

                {/* Closed panels: clicking only expands them, it never navigates */}
                {!isActive && (
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    className="absolute inset-0 z-30 cursor-pointer rounded-[18px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 focus-visible:ring-inset"
                    aria-label={`Show ${project.projectName}`}
                  />
                )}
              </motion.article>
            );
          })}
        </div>

        {allProjects.length > 4 && (
          <div className="mt-7 flex justify-center">
            <Link
              href="/portfolio"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/30 px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#0B1530]"
            >
              See more projects
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}