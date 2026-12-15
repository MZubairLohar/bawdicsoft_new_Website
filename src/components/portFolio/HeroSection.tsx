
// "use client";

// import Image from "next/image";
// import { motion, useReducedMotion } from "framer-motion";

// const BG_IMAGE = "/portfolio-bg.jpeg";

// const HeroSection = () => {
//   const reduceMotion = useReducedMotion();

//   const lineReveal = (delay: number) => ({
//     initial: reduceMotion ? false : { y: "110%" },
//     animate: reduceMotion ? undefined : { y: "0%" },
//     transition: {
//       duration: 0.7,
//       delay,
//       ease: [0.22, 0.8, 0.24, 1] as const,
//     },
//   });

//   return (
//     <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden bg-[#0B1530] px-5 py-14 text-white sm:min-h-[82vh] sm:px-8 sm:py-16 md:px-12">
//       {/* Background */}
//       <motion.div
//         aria-hidden="true"
//         className="absolute inset-0 -z-10"
//         initial={reduceMotion ? false : { scale: 1.08 }}
//         animate={reduceMotion ? undefined : { scale: 1 }}
//         transition={{ duration: 2, ease: "easeOut" }}
//       >
//         <Image
//           src={BG_IMAGE}
//           alt=""
//           fill
//           priority
//           sizes="100vw"
//           className="object-cover object-center"
//         />
//       </motion.div>

//       {/* Overlays */}
//       <div
//         aria-hidden="true"
//         className="absolute inset-0 -z-10 bg-[#0B1530]/60"
//       />

//       <div
//         aria-hidden="true"
//         className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1530]/90 via-[#0B1530]/65 to-[#0B1530]/40"
//       />

//       <div
//         aria-hidden="true"
//         className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-[#0B1530] to-transparent"
//       />

//       {/* Content */}
//       <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
//         <h1 className="text-[clamp(2.8rem,8vw,5.8rem)] font-bold leading-[0.95] tracking-[-0.045em]">
//           <span className="">
//               Crafting Digital
//                <br />Futures
//           </span>

//         </h1>

//         {/* Accent line */}
//         <motion.span
//           aria-hidden="true"
//           className="mx-auto mt-6 block h-px w-16 bg-sky-300 sm:mt-7"
//           initial={reduceMotion ? false : { scaleX: 0 }}
//           animate={reduceMotion ? undefined : { scaleX: 1 }}
//           transition={{
//             duration: 0.7,
//             delay: 0.65,
//             ease: "easeOut",
//           }}
//         />

//         <motion.p
//           initial={reduceMotion ? false : { opacity: 0, y: 18 }}
//           animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
//           transition={{ duration: 0.65, delay: 0.75 }}
//           className="mx-auto mt-5 max-w-xl text-sm leading-6 text-slate-200 sm:text-base sm:leading-7 md:text-lg"
//         >
//           We engineer robust, high-performance web, Web3, and AI solutions.
//           Security-by-design, built for scale.
//         </motion.p>

//         {/* Buttons */}
//         <motion.div
//           initial={reduceMotion ? false : { opacity: 0, y: 18 }}
//           animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
//           transition={{ duration: 0.65, delay: 0.9 }}
//           className="mt-6 flex flex-col items-center justify-center gap-2.5 sm:mt-7 sm:flex-row"
//         >
//           <a
//             href="#portfolio-grid"
//             className="group inline-flex min-w-[165px] items-center justify-center gap-2 rounded-md bg-white px-5 py-2.5 text-xs font-bold text-[#0B1530] transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300/50"
//           >
//             Explore our work
//             <span
//               aria-hidden="true"
//               className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
//             >
//               ↗
//             </span>
//           </a>

//           <a
//             href="#case-studies"
//             className="group inline-flex min-w-[165px] items-center justify-center gap-2 rounded-md border border-white/35 bg-white/5 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300/50"
//           >
//             Explore case studies
//             <span
//               aria-hidden="true"
//               className="transition-transform duration-300 group-hover:translate-x-1"
//             >
//               →
//             </span>
//           </a>
//         </motion.div>
//       </div>

//       {/* Scroll cue */}
//       <motion.div
//         aria-hidden="true"
//         className="absolute bottom-5 left-5 hidden h-12 w-px bg-white/20 sm:left-8 sm:block md:left-12"
//         initial={reduceMotion ? false : { opacity: 0 }}
//         animate={reduceMotion ? undefined : { opacity: 1 }}
//         transition={{ delay: 1.3, duration: 0.5 }}
//       >
//         {!reduceMotion && (
//           <motion.span
//             className="absolute -left-[2px] h-1 w-1 rounded-full bg-sky-300"
//             animate={{
//               top: ["0%", "100%"],
//               opacity: [0, 1, 0],
//             }}
//             transition={{
//               duration: 2,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//           />
//         )}
//       </motion.div>
//     </section>
//   );
// };

// export default HeroSection;



"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const BG_IMAGE = "/portfolio-bg.jpeg";

const HeroSection = () => {
  const reduceMotion = useReducedMotion();

  const lineReveal = (delay: number) => ({
    initial: reduceMotion ? false : { y: "110%" },
    animate: reduceMotion ? undefined : { y: "0%" },
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 0.8, 0.24, 1] as const,
    },
  });

  return (
    <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden bg-[#0B1530] px-5 py-12 text-white sm:min-h-[82vh] sm:px-8 md:px-10">
      {/* Background */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
        initial={reduceMotion ? false : { scale: 1.06 }}
        animate={reduceMotion ? undefined : { scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <Image
          src={BG_IMAGE}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Background overlays */}
      <div className="absolute inset-0 -z-10 bg-[#0B1530]/65" />

      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.10),transparent_45%)]" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0B1530]/55 via-[#0B1530]/55 to-[#0B1530]" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        {/* Small label */}
        {/* <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-200">
            Digital Solutions Agency
          </span>
        </motion.div> */}

        {/* Heading */}
        <h1 className="text-[clamp(2.7rem,6vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.05em]">
          <span>
            <motion.span className="block text-white"
              {...lineReveal(0.28)}>
              Crafting Digital
            </motion.span>
          </span>

          <span >
            <motion.span
              className="block text-sky-300"
              {...lineReveal(0.28)}
            >
              Futures.
            </motion.span>
          </span>
        </h1>

        {/* Accent */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scaleX: 0 }}
          animate={reduceMotion ? undefined : { opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.65, delay: 0.55 }}
          className="mx-auto mt-5 h-px w-14 origin-center bg-sky-300"
        />

        {/* Description */}
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mx-auto mt-5 max-w-lg text-sm leading-6 text-slate-200 sm:text-base sm:leading-7"
        >
          We build high-performance Web, Web3, and AI solutions designed for
          security, scalability, and real-world impact.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-6 flex flex-col items-center justify-center gap-2.5 sm:flex-row"
        >
          <a
            href="#portfolio-grid"
            className="group inline-flex h-10 min-w-[150px] items-center justify-center gap-2 rounded-lg bg-white px-5 text-xs font-bold text-[#0B1530] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300/30"
          >
            Explore our work
            <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>

          <a
            href="#case-studies"
            className="group inline-flex h-10 min-w-[150px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.06] px-5 text-xs font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-300/50 hover:bg-white/[0.10] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300/30"
          >
            Case studies
            <span className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </a>
        </motion.div>

        {/* Mini stats */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={reduceMotion ? undefined : { opacity: 1 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="mx-auto mt-8 flex max-w-md items-center justify-center divide-x divide-white/10"
        >
          <div className="px-5 text-center">
            <p className="text-base font-bold text-white">250+</p>
            <p className="mt-0.5 text-[9px] uppercase tracking-wider text-slate-400">
              Projects
            </p>
          </div>

          <div className="px-5 text-center">
            <p className="text-base font-bold text-white">15+</p>
            <p className="mt-0.5 text-[9px] uppercase tracking-wider text-slate-400">
              Countries
            </p>
          </div>

          <div className="px-5 text-center">
            <p className="text-base font-bold text-white">2018</p>
            <p className="mt-0.5 text-[9px] uppercase tracking-wider text-slate-400">
              Since
            </p>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      {/* <motion.div
        aria-hidden="true"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={reduceMotion ? undefined : { opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.5 }}
      >
        <span className="text-[8px] font-semibold uppercase tracking-[0.25em] text-white/40">
          Scroll
        </span>

        <div className="relative h-7 w-px overflow-hidden bg-white/15">
          {!reduceMotion && (
            <motion.span
              className="absolute left-0 h-2 w-px bg-sky-300"
              animate={{
                top: ["0%", "100%"],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}
        </div>
      </motion.div> */}
    </section>
  );
};

export default HeroSection;
