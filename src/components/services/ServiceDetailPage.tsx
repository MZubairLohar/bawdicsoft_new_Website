// "use client";

// import Link from "next/link";
// import Image from "next/image";
// import { useState } from "react";
// import ContactModal from "@/components/home/ContactModal";

// export type ServiceDetail = {
//   slug: string;
//   title: string;
//   description: string;
//   bestFor: string;
//   included: string[];
//   project?: {
//     name: string;
//     description: string;
//     image?: string;
//   };
// };

// const processSteps = [
//   ["Free call", "Tell us the idea. 15 minutes."],
//   ["Scope and quote", "Fixed scope, fixed price."],
//   ["Build", "Weekly demos you can click."],
//   ["Launch", "Live, with support after."],
// ];

// type ServiceDetailPageProps = {
//   category: string;
//   basePath: string;
//   heroBackground?: string;
//   service: ServiceDetail;
//   services: ServiceDetail[];
// };

// export default function ServiceDetailPage({
//   category,
//   basePath,
//   heroBackground,
//   service,
//   services,
// }: ServiceDetailPageProps) {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const relatedServices = services.filter(
//     (relatedService) => relatedService.slug !== service.slug
//   );

//   const openBookingModal = () => setIsModalOpen(true);

//   return (
//     <>
//       <main className="bg-white text-slate-900">
//         <section className="relative isolate overflow-hidden bg-slate-900 px-6 py-16 text-center text-white md:py-20">
//           {heroBackground && (
//             <div aria-hidden="true" className="absolute inset-0">
//               <Image
//                 src={heroBackground}
//                 alt=""
//                 fill
//                 sizes="100vw"
//                 fetchPriority="high"
//                 className="object-cover object-center opacity-60"
//               />
//               <div className="absolute inset-0 bg-slate-950/45" />
//             </div>
//           )}

//           <div className="relative z-10">
//             <nav
//               aria-label="Breadcrumb"
//               className="mb-5 text-xs text-slate-300"
//             >
//               <Link href="/services" className="text-blue-300 hover:text-white">
//                 Services
//               </Link>
//               <span className="mx-2" aria-hidden="true">
//                 /
//               </span>
//               <span>{category}</span>
//             </nav>

//             <div className="mx-auto max-w-4xl">
//               <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-400">
//                 {category}
//               </p>
//               <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-bold leading-tight md:text-5xl">
//                 {service.title}
//               </h1>
//               <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
//                 {service.description}
//               </p>
//               <button
//                 type="button"
//                 onClick={openBookingModal}
//                 className="mt-7 inline-flex rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/50"
//               >
//                 Book a free call
//               </button>
//             </div>
//           </div>
//         </section>

//         <section className="px-5 py-14 md:px-8 md:py-16">
//           <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.35fr_1fr] md:gap-16">
//             <div>
//               <h2 className="text-2xl font-bold md:text-3xl">
//                 What is included
//               </h2>
//               <ul className="mt-5">
//                 {service.included.map((item) => (
//                   <li
//                     key={item}
//                     className="flex items-center gap-3 border-b border-slate-200 py-3 text-sm leading-6 text-slate-700"
//                   >
//                     <span
//                       aria-hidden="true"
//                       className="h-2.5 w-2.5 shrink-0 rounded-sm bg-blue-600"
//                     />
//                     {item}
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <aside className="rounded-2xl bg-slate-50 p-6 md:p-7">
//               <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
//                 Best for
//               </p>
//               <p className="mt-2 text-sm leading-6 text-slate-700">
//                 {service.bestFor}
//               </p>

//               <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
//                 Also in {category}
//               </p>
//               <ul className="mt-2 space-y-1.5">
//                 {relatedServices.map((relatedService) => (
//                   <li key={relatedService.slug}>
//                     <Link
//                       href={`${basePath}/${relatedService.slug}`}
//                       className="text-sm text-blue-700 hover:text-blue-900 hover:underline"
//                     >
//                       {relatedService.title}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </aside>
//           </div>
//         </section>

//         {service.project && (
//           <section className="bg-slate-50 px-5 py-14 md:px-8 md:py-16">
//             <div className="mx-auto max-w-6xl">
//               <h2 className="text-2xl font-bold md:text-3xl">Built by us</h2>
//               <article className="mt-6 max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white">
//                 <div className="relative aspect-[16/7] overflow-hidden bg-slate-200">
//                   {service.project.image ? (
//                     <Image
//                       src={service.project.image}
//                       alt={`${service.project.name} website homepage`}
//                       fill
//                       sizes="(max-width: 448px) 100vw, 448px"
//                       className="object-cover"
//                     />
//                   ) : (
//                     <div className="flex h-full items-center justify-center">
//                       <span className="text-xs font-medium text-slate-400">
//                         Project screenshot
//                       </span>
//                     </div>
//                   )}
//                 </div>
//                 <div className="p-4">
//                   <h3 className="font-bold">{service.project.name}</h3>
//                   <p className="mt-1 text-sm leading-6 text-slate-600">
//                     {service.project.description}
//                   </p>
//                 </div>
//               </article>
//             </div>
//           </section>
//         )}

//         <section className="px-5 py-14 md:px-8 md:py-16">
//           <div className="mx-auto max-w-6xl">
//             <h2 className="text-2xl font-bold md:text-3xl">How it works</h2>
//             <ol className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
//               {processSteps.map(([title, description], index) => (
//                 <li key={title}>
//                   <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
//                     {index + 1}
//                   </span>
//                   <h3 className="mt-3 font-bold">{title}</h3>
//                   <p className="mt-1 text-sm leading-6 text-slate-600">
//                     {description}
//                   </p>
//                 </li>
//               ))}
//             </ol>
//           </div>
//         </section>

//         {/* <section className="bg-blue-600 px-5 py-12 text-center text-white md:px-8 md:py-14">
//           <h2 className="mx-auto max-w-3xl text-2xl font-bold md:text-3xl">
//             Have an idea for {service.title}? Let&apos;s build it.
//           </h2>
//           <button
//             type="button"
//             onClick={openBookingModal}
//             className="mt-6 inline-flex rounded-lg bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow transition hover:bg-blue-50 focus:outline-none focus:ring-4 focus:ring-white/40"
//           >
//             Book a free call
//           </button>
//         </section> */}
//       </main>

//       <ContactModal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//       />
//     </>
//   );
// }

"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import {
  motion,
  MotionConfig,
} from "framer-motion";
import ContactModal from "@/components/home/ContactModal";

export type ServiceDetail = {
  slug: string;
  title: string;
  description: string;
  bestFor: string;
  included: string[];
  project?: {
    name: string;
    description: string;
    image?: string;
  };
};

const processSteps = [
  ["Free call", "Tell us the idea. 15 minutes."],
  ["Scope and quote", "Fixed scope, fixed price."],
  ["Build", "Weekly demos you can click."],
  ["Launch", "Live, with support after."],
];

type ServiceDetailPageProps = {
  category: string;
  basePath: string;
  heroBackground?: string;
  service: ServiceDetail;
  services: ServiceDetail[];
};

const heading =
  "text-center text-2xl font-semibold tracking-[-0.03em] sm:text-3xl";
const wrap = "mx-auto w-full max-w-5xl px-5";

const rise = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6 },
};

const loop = (delay = 0) => ({
  duration: 3,
  delay,
  repeat: Infinity,
  ease: "easeInOut" as const,
});

// Night landscape behind the hero
function Scene() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 -z-10 h-full w-full"
    >
      <defs>
        <radialGradient id="moon">
          <stop offset="0" stopColor="white" />
          <stop offset=".2" stopColor="white" stopOpacity=".7" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="trail" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#143B5E" />
          <stop offset="1" stopColor="#0B1530" />
        </linearGradient>
      </defs>
      {Array.from({ length: 60 }, (_, i) => (
        <circle key={i} cx={(i * 197) % 1200} cy={(i * 83) % 360} r={i % 7 === 0 ? 2 : 1} fill="white" opacity=".55" />
      ))}
      <motion.g animate={{ x: [0, -18, 0], y: [0, 14, 0], opacity: [0.75, 1, 0.75] }} transition={{ duration: 6, repeat: Infinity }}>
        <path d="M790 250 1080 60" stroke="url(#trail)" strokeWidth="16" strokeLinecap="round" />
        <circle cx="790" cy="250" r="90" fill="url(#moon)" />
      </motion.g>
      <path d="M0 430 180 330 330 400 520 300 720 420 900 340 1060 400 1200 320V640H0Z" fill="#143B5E" opacity=".75" />
      <path d="M0 480 160 420 340 470 560 430 780 490 1000 430 1200 470V640H0Z" fill="#112D4E" />
      <rect y="500" width="1200" height="140" fill="url(#water)" />
      {[520, 545, 575, 610].map((y, i) => (
        <motion.path
          key={y}
          d={`M${730 - i * 35} ${y}h${120 + i * 70}`}
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          animate={{ opacity: [0.1, 0.55, 0.1] }}
          transition={{ duration: 3, delay: i * 0.4, repeat: Infinity }}
        />
      ))}
    </svg>
  );
}

// Card with a light that travels around its border
function BeamCard({
  children,
  tone = "bg-[#112D4E]",
  className = "",
}: {
  children: ReactNode;
  tone?: string;
  className?: string;
}) {
  return (
    <div className={`relative isolate h-full overflow-hidden rounded-[28px] bg-white/10 p-[1.5px] ${className}`}>
      <motion.span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[180%] bg-[conic-gradient(transparent_0_78%,white_92%,transparent_100%)]"
        style={{ x: "-50%", y: "-50%" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
      />
      <div className={`h-full rounded-[27px] text-center ${tone}`}>{children}</div>
    </div>
  );
}

// Small decorative interface scenes for the "included" cards
function Visual({ type }: { type: number }) {
  if (type === 0) {
    return (
      <div className="flex w-56 flex-col gap-2.5">
        {["w-36 self-start bg-white/15", "w-44 self-end bg-white", "w-28 self-start bg-white/15"].map(
          (style, i) => (
            <motion.span
              key={style}
              className={`h-8 rounded-2xl ${style}`}
              animate={{ y: [0, -5, 0] }}
              transition={loop(i * 0.4)}
            />
          )
        )}
      </div>
    );
  }
  if (type === 1) {
    return (
      <svg viewBox="0 0 220 120" className="w-60" fill="none" stroke="white">
        <path d="M30 60 90 25 150 60 195 30M30 60l60 35 60-35 45 35M90 25v70" strokeOpacity=".3" />
        {[[30, 60], [90, 25], [90, 95], [150, 60], [195, 30], [195, 95]].map(([cx, cy], i) => (
          <motion.circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="7"
            fill="white"
            animate={{ opacity: [0.25, 1, 0.25] }}
            transition={loop(i * 0.35)}
          />
        ))}
      </svg>
    );
  }
  if (type === 2) {
    return (
      <div className="flex h-24 items-end gap-2.5">
        {[40, 70, 52, 88, 64, 100].map((height, i) => (
          <motion.span
            key={height}
            style={{ height: `${height}%` }}
            className="w-6 origin-bottom rounded-t-md bg-gradient-to-t from-[#143B5E] to-white"
            animate={{ scaleY: [1, 0.6, 1] }}
            transition={loop(i * 0.25)}
          />
        ))}
      </div>
    );
  }
  return (
    <div className="relative h-24 w-56">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          style={{ top: i * 18, left: i * 16 }}
          className="absolute h-14 w-44 rounded-xl border border-white/25 bg-[#112D4E] p-3 shadow-xl"
          animate={{ x: [0, 8, 0] }}
          transition={loop(i * 0.3)}
        >
          <span className="block h-1.5 w-20 rounded-full bg-white" />
          <span className="mt-2 block h-1.5 w-32 rounded-full bg-white/30" />
        </motion.div>
      ))}
    </div>
  );
}

export default function ServiceDetailPage({
  category,
  basePath,
  heroBackground,
  service,
  services,
}: ServiceDetailPageProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const relatedServices = services.filter(
    (relatedService) => relatedService.slug !== service.slug
  );

  const openBookingModal = () => setIsModalOpen(true);

  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-[#0B1530] text-white">
        {/* Hero */}
        <section className="relative isolate flex min-h-[640px] flex-col overflow-hidden">
          <Scene />
          {heroBackground && (
            <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-25 mix-blend-screen [mask-image:linear-gradient(to_bottom,black_40%,transparent)]">
              <Image src={heroBackground} alt="" fill sizes="100vw" fetchPriority="high" className="object-cover" />
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#0B1530] to-transparent" />

          <div className={`${wrap} pb-40 pt-10 text-center`}>
            <nav aria-label="Breadcrumb" className="text-xs text-white/60">
              <Link href="/services" className="text-white hover:underline">
                Services
              </Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span>{category}</span>
            </nav>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mx-auto mt-10 max-w-3xl">
              <p className="text-sm font-semibold text-white/70">{category}</p>
              <h1 className="mt-3 text-[34px] font-semibold leading-[1.05] tracking-[-0.045em] sm:text-[52px]">
                {service.title}
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/80 sm:text-base">
                {service.description}
              </p>
              <button
                type="button"
                onClick={openBookingModal}
                className="mt-6 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#0B1530] transition hover:shadow-[0_0_30px_rgba(255,255,255,.55)] focus:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
              >
                Book a free call
              </button>
            </motion.div>
          </div>

        </section>

        {/* Quiet moving strip */}
        <div aria-hidden="true" className={`${wrap} py-8`}>
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <motion.div
              className="flex w-max"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            >
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0">
                  {[...service.included, ...service.included].map((item, index) => (
                    <span key={index} className="whitespace-nowrap pr-14 text-sm font-semibold text-white/50">
                      {item}
                    </span>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* What is included + Best for */}
        <section className={`${wrap} py-10`}>
          <h2 className={heading}>What Is Included</h2>
          <div className="mx-auto mt-3 max-w-md text-center">
            <h3 className="text-xs font-semibold text-white/55">Best for</h3>
            <p className="mt-1 text-sm leading-6 text-white/80">{service.bestFor}</p>
          </div>
          <div className="relative mt-8">
            <ul className="grid gap-4 md:grid-cols-2">
              {service.included.map((item, index) => {
                const top = index < 2;
                const notch = [
                  "md:[mask-image:radial-gradient(circle_at_calc(100%+8px)_calc(100%+8px),transparent_76px,black_77px)]",
                  "md:[mask-image:radial-gradient(circle_at_-8px_calc(100%+8px),transparent_76px,black_77px)]",
                  "md:[mask-image:radial-gradient(circle_at_calc(100%+8px)_-8px,transparent_76px,black_77px)]",
                  "md:[mask-image:radial-gradient(circle_at_-8px_-8px,transparent_76px,black_77px)]",
                ][index % 4];
                return (
                  <motion.li key={item} {...rise} className={notch}>
                    <BeamCard tone={index === 0 || index === 3 ? "bg-[#143B5E]" : "bg-[#112D4E]"}>
                      <div className={`flex h-full items-center ${top ? "flex-col" : "flex-col-reverse"}`}>
                        <p className="max-w-[18rem] px-6 py-6 text-lg font-semibold leading-snug">{item}</p>
                        <div aria-hidden="true" className="flex h-48 w-full items-center justify-center">
                          <Visual type={index % 4} />
                        </div>
                      </div>
                    </BeamCard>
                  </motion.li>
                );
              })}
            </ul>
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
              <motion.div
                className="flex h-24 w-24 items-center justify-center rounded-full border border-dashed border-white/50"
                animate={{ rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              >
                <span className="h-10 w-10 rotate-45 rounded-lg bg-white shadow-[0_0_40px_rgba(255,255,255,.7)]" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Built by us */}
        {service.project && (
          <section className={`${wrap} py-10`}>
            <h2 className={heading}>Built By Us</h2>
            <motion.article {...rise} className="mt-6">
              <BeamCard>
              <div className="p-6">
                <h3 className="text-xl font-semibold">{service.project.name}</h3>
                <p className="mt-1 text-sm text-white/70">{service.project.description}</p>
              </div>
              <div className="relative mx-6 aspect-[16/8] overflow-hidden rounded-t-xl border border-b-0 border-white/20 bg-[#143B5E]">
                {service.project.image ? (
                  <Image
                    src={service.project.image}
                    alt={`${service.project.name} website homepage`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 940px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-white/60">
                    Project screenshot
                  </div>
                )}
              </div>
              </BeamCard>
            </motion.article>
          </section>
        )}

        {/* How it works */}
        <section className={`${wrap} py-10`}>
          <h2 className={heading}>How It Works</h2>
          <div className="relative mt-10">
            <svg aria-hidden="true" viewBox="0 0 1000 100" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-28 w-full lg:block">
              <motion.path
                d="M125 28 375 76 625 28 875 76"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="6 8"
                vectorEffect="non-scaling-stroke"
                animate={{ strokeDashoffset: [0, -28] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
              />
            </svg>
            <ol className="relative grid gap-5 text-center sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map(([title, description], index) => (
                <motion.li
                  key={title}
                  {...rise}
                  transition={{ delay: index * 0.12 }}
                  className={`flex flex-col items-center ${index % 2 ? "lg:pt-[54px]" : ""}`}
                >
                  <span className="flex h-14 w-14 items-center justify-center bg-white text-lg font-bold text-[#0B1530] [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]">
                    {index + 1}
                  </span>
                  <div className={`mt-4 w-full rounded-3xl border border-white/15 p-5 ${index % 2 ? "bg-[#143B5E]" : "bg-[#112D4E]"}`}>
                    <h3 className="text-base font-semibold">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-white/70">{description}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* Also in category */}
        <section className={`${wrap} pb-20 pt-10`}>
          <h2 className={heading}>Also In {category}</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {relatedServices.map((relatedService) => (
              <motion.li key={relatedService.slug} {...rise} whileHover={{ y: -5 }}>
                <BeamCard tone="bg-[#143B5E]">
                  <Link
                    href={`${basePath}/${relatedService.slug}`}
                    className="group flex h-full min-h-[170px] flex-col items-center justify-center gap-5 rounded-[27px] p-6 text-base font-semibold leading-snug"
                  >
                    {relatedService.title}
                    <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 transition group-hover:bg-white group-hover:text-[#0B1530]">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                        <path d="M7 17 17 7M8 7h9v9" />
                      </svg>
                    </span>
                  </Link>
                </BeamCard>
              </motion.li>
            ))}
          </ul>
        </section>

        {/* <section className="bg-blue-600 px-5 py-12 text-center text-white md:px-8 md:py-14">
          <h2 className="mx-auto max-w-3xl text-2xl font-bold md:text-3xl">
            Have an idea for {service.title}? Let&apos;s build it.
          </h2>
          <button
            type="button"
            onClick={openBookingModal}
            className="mt-6 inline-flex rounded-lg bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow transition hover:bg-blue-50 focus:outline-none focus:ring-4 focus:ring-white/40"
          >
            Book a free call
          </button>
        </section> */}
      </main>

      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </MotionConfig>
  );
}