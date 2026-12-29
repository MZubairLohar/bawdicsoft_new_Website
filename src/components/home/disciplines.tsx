// // "use client";

// // import Link from "next/link";
// // import { motion, useReducedMotion } from "framer-motion";

// // const disciplines = [
// //   {
// //     title: "AI & intelligent automation",
// //     href: "/artificial-intelligence",
// //     icon: (
// //       <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
// //         <path
// //           d="M10 42 27 19l12 14 15-17M27 19l2 29 10-15"
// //           stroke="currentColor"
// //           strokeWidth="3"
// //           strokeLinecap="round"
// //           strokeLinejoin="round"
// //         />
// //         <circle cx="10" cy="42" r="4" fill="currentColor" />
// //         <circle cx="27" cy="19" r="4" fill="currentColor" />
// //         <circle cx="39" cy="33" r="5" fill="currentColor" />
// //         <circle cx="54" cy="16" r="4" fill="currentColor" />
// //         <circle cx="29" cy="48" r="4" fill="currentColor" />
// //       </svg>
// //     ),
// //     intro:
// //       "Put models to work on real workflows: support, sales operations, document handling and search.",
// //     items: [
// //       "AI agents and workflow automation",
// //       "LLM integration and generative AI",
// //       "Chatbots and real-time voice agents",
// //       "Machine learning, NLP and custom models",
// //     ],
// //     outcome:
// //       "Fewer manual hours, faster customer answers and AI features that differentiate your product.",
// //     cta: "Explore AI services",
// //   },
// //   {
// //     title: "Blockchain & Web3",
// //     href: "/services/blockchain",
// //     icon: (
// //       <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
// //         <path
// //           d="m8 22 12-6 12 6-12 6L8 22Zm24 0 12-6 12 6-12 6-12-6ZM20 42l12-6 12 6-12 6-12-6Zm-12-20v10l12 6m36-16v10l-12 6M20 28v14m24-14v14"
// //           stroke="currentColor"
// //           strokeWidth="2.5"
// //           strokeLinejoin="round"
// //         />
// //       </svg>
// //     ),
// //     intro:
// //       "On-chain systems that move real value: tokens, DeFi protocols, wallets and enterprise integrations.",
// //     items: [
// //       "Smart contract development and testing",
// //       "DeFi, staking and swap platforms",
// //       "Tokenization, token launches and DAOs",
// //       "Wallets, payments and enterprise integration",
// //     ],
// //     outcome:
// //       "Contracts ready for audit and deployment, transparent on-chain logic and Web3 products users trust.",
// //     cta: "Explore blockchain services",
// //   },
// //   {
// //     title: "SaaS & MVP development",
// //     href: "/web-application",
// //     icon: (
// //       <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
// //         <rect
// //           x="7"
// //           y="13"
// //           width="50"
// //           height="38"
// //           rx="5"
// //           stroke="currentColor"
// //           strokeWidth="2.5"
// //         />
// //         <path
// //           d="M7 23h50M17 33h14M17 41h22"
// //           stroke="currentColor"
// //           strokeWidth="2.5"
// //           strokeLinecap="round"
// //         />
// //         <rect
// //           x="40"
// //           y="31"
// //           width="9"
// //           height="12"
// //           rx="2"
// //           fill="currentColor"
// //         />
// //       </svg>
// //     ),
// //     intro:
// //       "From the smallest product that proves your idea to a platform built for thousands of users.",
// //     items: [
// //       "Startup MVPs and SaaS products",
// //       "Custom web applications",
// //       "iOS and Android apps from one codebase",
// //       "Dashboards, admin panels and modernization",
// //     ],
// //     outcome:
// //       "A launch-ready product on a fixed quote, real user feedback sooner and a codebase that scales with you.",
// //     cta: "Explore SaaS & MVP services",
// //   },
// // ];

// // export default function DisciplinesSection() {
// //   const reduceMotion = useReducedMotion();

// //   return (
// //     <section className="bg-[#0B1530] py-14 text-white sm:py-16 lg:py-20">
// //       <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
// //         <motion.div
// //           initial={reduceMotion ? false : { opacity: 0, y: 20 }}
// //           whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
// //           viewport={{ once: true, amount: 0.35 }}
// //           transition={{ duration: 0.5, ease: "easeOut" }}
// //           className="mb-8 grid gap-4 lg:grid-cols-[1fr_.78fr] lg:items-end lg:gap-10"
// //         >
// //           <h2 className="text-[32px] font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-[38px] lg:text-[42px]">
// //             Three disciplines.
// //             <br />
// //             One accountable team.
// //           </h2>

// //           <p className="max-w-[600px] text-[14px] leading-6 text-slate-300 sm:text-[15px] sm:leading-7 lg:pb-1">
// //             Most products now need more than one of these. We keep AI,
// //             blockchain and product engineers under one roof, so nothing gets
// //             lost between vendors.
// //           </p>
// //         </motion.div>

// //         <div className="grid gap-5 lg:grid-cols-3">
// //           {disciplines.map((item, index) => (
// //             <motion.article
// //               key={item.title}
// //               initial={reduceMotion ? false : { opacity: 0, y: 30 }}
// //               whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
// //               viewport={{ once: true, amount: 0.18 }}
// //               transition={{
// //                 duration: 0.5,
// //                 delay: reduceMotion ? 0 : index * 0.1,
// //                 ease: "easeOut",
// //               }}
// //               whileHover={
// //                 reduceMotion ? undefined : { y: -6, scale: 1.01 }
// //               }
// //               className={[
// //                 "group flex min-h-[470px] flex-col rounded-[18px] p-6 transition-[box-shadow] duration-300 sm:p-7",
// //                 index === 0
// //                   ? "bg-blue-600 text-white"
// //                   : index === 1
// //                     ? "bg-[#0b1120] text-slate-100"
// //                     : "border border-white/10 bg-[#111C32] text-white shadow-[0_14px_40px_rgba(15,23,42,.16)]",
// //               ].join(" ")}
// //             >
// //               <motion.div
// //                 className="h-12 w-12"
// //                 animate={
// //                   reduceMotion ? undefined : { y: [0, -4, 0] }
// //                 }
// //                 transition={{
// //                   duration: 4.2,
// //                   delay: index * 0.35,
// //                   repeat: Infinity,
// //                   ease: "easeInOut",
// //                 }}
// //               >
// //                 {item.icon}
// //               </motion.div>

// //               <h3 className="mt-6 text-[20px] font-bold leading-tight sm:text-[21px]">
// //                 {item.title}
// //               </h3>

// //               <p
// //                 className={
// //                   index === 2
// //                     ? "mt-3 text-[14px] leading-6 text-slate-300"
// //                     : "mt-3 text-[14px] leading-6 text-slate-100/90"
// //                 }
// //               >
// //                 {item.intro}
// //               </p>

// //               <ul className="mt-4 space-y-2 text-[13px] leading-5.5">
// //                 {item.items.map((detail) => (
// //                   <li key={detail} className="flex gap-3">
// //                     <span className="mt-[7px] h-1.5 w-1.5 flex-none rounded-full bg-current opacity-60" />
// //                     <span>{detail}</span>
// //                   </li>
// //                 ))}
// //               </ul>

// //               <div
// //                 className={`mt-auto pt-4 ${
// //                   index === 2
// //                     ? "border-t border-white/15"
// //                     : "border-t border-white/20"
// //                 }`}
// //               >
// //                 <p className="text-[11px] font-bold uppercase tracking-wide">
// //                   What you get
// //                 </p>

// //                 <p
// //                   className={
// //                     index === 2
// //                       ? "mt-1 text-[13px] leading-5.5 text-slate-300"
// //                       : "mt-1 text-[13px] leading-5.5 text-slate-100/90"
// //                   }
// //                 >
// //                   {item.outcome}
// //                 </p>
// //               </div>

// //               <Link
// //                 href={item.href}
// //                 className="mt-5 flex items-center justify-between text-[14px] font-bold"
// //               >
// //                 <span>{item.cta}</span>

// //                 <motion.span
// //                   aria-hidden="true"
// //                   className="inline-block"
// //                   whileHover={
// //                     reduceMotion ? undefined : { x: 4 }
// //                   }
// //                   transition={{ duration: 0.18 }}
// //                 >
// //                   →
// //                 </motion.span>
// //               </Link>
// //             </motion.article>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }


// "use client";

// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";

// const disciplines = [
//   {
//     title: "AI & intelligent automation",
//     href: "/artificial-intelligence",
//     icon: (
//       <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="h-full w-full">
//         <path
//           d="M10 42 27 19l12 14 15-17M27 19l2 29 10-15"
//           stroke="currentColor"
//           strokeWidth="3"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//         />
//         <circle cx="10" cy="42" r="4" fill="currentColor" />
//         <circle cx="27" cy="19" r="4" fill="currentColor" />
//         <circle cx="39" cy="33" r="5" fill="currentColor" />
//         <circle cx="54" cy="16" r="4" fill="currentColor" />
//         <circle cx="29" cy="48" r="4" fill="currentColor" />
//       </svg>
//     ),
//     intro:
//       "Put models to work on real workflows: support, sales operations, document handling and search.",
//     items: [
//       "AI agents and workflow automation",
//       "LLM integration and generative AI",
//       "Chatbots and real-time voice agents",
//       "Machine learning, NLP and custom models",
//     ],
//     outcome:
//       "Fewer manual hours, faster customer answers and AI features that differentiate your product.",
//     cta: "Explore AI services",
//   },
//   {
//     title: "Blockchain & Web3",
//     href: "/services/blockchain",
//     icon: (
//       <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="h-full w-full">
//         <path
//           d="m8 22 12-6 12 6-12 6L8 22Zm24 0 12-6 12 6-12 6-12-6ZM20 42l12-6 12 6-12 6-12-6Zm-12-20v10l12 6m36-16v10l-12 6M20 28v14m24-14v14"
//           stroke="currentColor"
//           strokeWidth="2.5"
//           strokeLinejoin="round"
//         />
//       </svg>
//     ),
//     intro:
//       "On-chain systems that move real value: tokens, DeFi protocols, wallets and enterprise integrations.",
//     items: [
//       "Smart contract development and testing",
//       "DeFi, staking and swap platforms",
//       "Tokenization, token launches and DAOs",
//       "Wallets, payments and enterprise integration",
//     ],
//     outcome:
//       "Contracts ready for audit and deployment, transparent on-chain logic and Web3 products users trust.",
//     cta: "Explore blockchain services",
//   },
//   {
//     title: "SaaS & MVP development",
//     href: "/web-application",
//     icon: (
//       <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="h-full w-full">
//         <rect
//           x="7"
//           y="13"
//           width="50"
//           height="38"
//           rx="5"
//           stroke="currentColor"
//           strokeWidth="2.5"
//         />
//         <path
//           d="M7 23h50M17 33h14M17 41h22"
//           stroke="currentColor"
//           strokeWidth="2.5"
//           strokeLinecap="round"
//         />
//         <rect
//           x="40"
//           y="31"
//           width="9"
//           height="12"
//           rx="2"
//           fill="currentColor"
//         />
//       </svg>
//     ),
//     intro:
//       "From the smallest product that proves your idea to a platform built for thousands of users.",
//     items: [
//       "Startup MVPs and SaaS products",
//       "Custom web applications",
//       "iOS and Android apps from one codebase",
//       "Dashboards, admin panels and modernization",
//     ],
//     outcome:
//       "A launch-ready product on a fixed quote, real user feedback sooner and a codebase that scales with you.",
//     cta: "Explore SaaS & MVP services",
//   },
// ];

// export default function DisciplinesSection() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <section className="bg-[#0B1530] py-14 text-white sm:py-16 lg:py-20">
//       <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
//         {/* Header (centered) */}
//         <motion.div
//           initial={reduceMotion ? false : { opacity: 0, y: 20 }}
//           whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.35 }}
//           transition={{ duration: 0.5, ease: "easeOut" }}
//           className="mb-10 flex flex-col items-center text-center lg:mb-12"
//         >
//           <h2 className="text-[32px] font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-[38px] lg:text-[44px]">
//             Three disciplines.
//             <br />
//             One accountable team.
//           </h2>

//           <p className="mt-4 max-w-[620px] text-[14px] leading-6 text-slate-300 sm:text-[15px] sm:leading-7">
//             Most products now need more than one of these. We keep AI,
//             blockchain and product engineers under one roof, so nothing gets
//             lost between vendors.
//           </p>
//         </motion.div>

//         {/* Stacked, staggered rows */}
//         <div className="flex flex-col gap-5">
//           {disciplines.map((item, index) => {
//             const isOdd = index % 2 === 1;
//             const isLast = index === 2;

//             return (
//               <motion.article
//                 key={item.title}
//                 initial={
//                   reduceMotion ? false : { opacity: 0, x: isOdd ? 40 : -40 }
//                 }
//                 whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
//                 viewport={{ once: true, amount: 0.18 }}
//                 transition={{
//                   duration: 0.55,
//                   delay: reduceMotion ? 0 : index * 0.1,
//                   ease: "easeOut",
//                 }}
//                 whileHover={reduceMotion ? undefined : { y: -4, scale: 1.005 }}
//                 className={[
//                   "group flex w-full flex-col gap-5 rounded-[18px] p-5 transition-[box-shadow] duration-300 sm:p-6 lg:w-[92%] lg:flex-row lg:items-stretch lg:gap-7 lg:p-7",
//                   isOdd ? "lg:ml-auto" : "lg:mr-auto",
//                   index === 0
//                     ? "bg-blue-600 text-white"
//                     : index === 1
//                       ? "border border-white/10 bg-[#0b1120] text-slate-100"
//                       : "border border-white/10 bg-[#111C32] text-white shadow-[0_14px_40px_rgba(15,23,42,.16)]",
//                 ].join(" ")}
//               >
//                 {/* Big icon block (replaces the big letters in the reference) */}
//                 <div className="flex shrink-0 items-start lg:items-center">
//                   <motion.div
//                     className="h-20 w-20 rounded-2xl bg-white/10 p-4 sm:h-24 sm:w-24 sm:p-5 lg:h-32 lg:w-32 lg:p-7"
//                     animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
//                     transition={{
//                       duration: 4.2,
//                       delay: index * 0.35,
//                       repeat: Infinity,
//                       ease: "easeInOut",
//                     }}
//                   >
//                     {item.icon}
//                   </motion.div>
//                 </div>

//                 {/* Title, intro and list */}
//                 <div className="flex min-w-0 flex-1 flex-col justify-center">
//                   <h3 className="text-[20px] font-bold leading-tight sm:text-[22px]">
//                     {item.title}
//                   </h3>

//                   <p
//                     className={
//                       isLast
//                         ? "mt-2 text-[14px] leading-6 text-slate-300"
//                         : "mt-2 text-[14px] leading-6 text-slate-100/90"
//                     }
//                   >
//                     {item.intro}
//                   </p>

//                   <ul className="mt-4 grid gap-x-6 gap-y-2 text-[13px] leading-6 sm:grid-cols-2">
//                     {item.items.map((detail) => (
//                       <li key={detail} className="flex gap-3">
//                         <span className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-current opacity-60" />
//                         <span>{detail}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>

//                 {/* Outcome + CTA */}
//                 <div
//                   className={`flex flex-col justify-between gap-4 border-t pt-4 lg:w-[250px] lg:shrink-0 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0 ${
//                     isLast ? "border-white/15" : "border-white/20"
//                   }`}
//                 >
//                   <div>
//                     <p className="text-[11px] font-bold uppercase tracking-wide">
//                       What you get
//                     </p>

//                     <p
//                       className={
//                         isLast
//                           ? "mt-1 text-[13px] leading-6 text-slate-300"
//                           : "mt-1 text-[13px] leading-6 text-slate-100/90"
//                       }
//                     >
//                       {item.outcome}
//                     </p>
//                   </div>

//                   <Link
//                     href={item.href}
//                     className="flex items-center justify-between text-[14px] font-bold"
//                   >
//                     <span>{item.cta}</span>

//                     <motion.span
//                       aria-hidden="true"
//                       className="inline-block"
//                       whileHover={reduceMotion ? undefined : { x: 4 }}
//                       transition={{ duration: 0.18 }}
//                     >
//                       →
//                     </motion.span>
//                   </Link>
//                 </div>
//               </motion.article>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const disciplines = [
  {
    title: "AI & intelligent automation",
    href: "/services/ai/custom",
    icon: (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="h-full w-full"
      >
        <path
          d="M10 42 27 19l12 14 15-17M27 19l2 29 10-15"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="10" cy="42" r="4" fill="currentColor" />
        <circle cx="27" cy="19" r="4" fill="currentColor" />
        <circle cx="39" cy="33" r="5" fill="currentColor" />
        <circle cx="54" cy="16" r="4" fill="currentColor" />
        <circle cx="29" cy="48" r="4" fill="currentColor" />
      </svg>
    ),
    intro:
      "Put models to work on real workflows: support, sales operations, document handling and search.",
    items: [
      "AI agents and workflow automation",
      "LLM integration and generative AI",
      "Chatbots and real-time voice agents",
      "Machine learning, NLP and custom models",
    ],
    outcome:
      "Fewer manual hours, faster customer answers and AI features that differentiate your product.",
    cta: "Explore AI services",
  },
  {
    title: "Blockchain & Web3",
    href: "/services/blockchain/token",
    icon: (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="h-full w-full"
      >
        <path
          d="m8 22 12-6 12 6-12 6L8 22Zm24 0 12-6 12 6-12 6-12-6ZM20 42l12-6 12 6-12 6-12-6Zm-12-20v10l12 6m36-16v10l-12 6M20 28v14m24-14v14"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
    intro:
      "On-chain systems that move real value: tokens, DeFi protocols, wallets and enterprise integrations.",
    items: [
      "Smart contract development and testing",
      "DeFi, staking and swap platforms",
      "Tokenization, token launches and DAOs",
      "Wallets, payments and enterprise integration",
    ],
    outcome:
      "Contracts ready for audit and deployment, transparent on-chain logic and Web3 products users trust.",
    cta: "Explore blockchain services",
  },
  {
    title: "SaaS & MVP development",
    href: "/services/saas/mvp",
    icon: (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="h-full w-full"
      >
        <rect
          x="7"
          y="13"
          width="50"
          height="38"
          rx="5"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M7 23h50M17 33h14M17 41h22"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <rect
          x="40"
          y="31"
          width="9"
          height="12"
          rx="2"
          fill="currentColor"
        />
      </svg>
    ),
    intro:
      "From the smallest product that proves your idea to a platform built for thousands of users.",
    items: [
      "Startup MVPs and SaaS products",
      "Custom web applications",
      "iOS and Android apps from one codebase",
      "Dashboards, admin panels and modernization",
    ],
    outcome:
      "A launch-ready product on a fixed quote, real user feedback sooner and a codebase that scales with you.",
    cta: "Explore SaaS & MVP services",
  },
];

export default function DisciplinesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="overflow-hidden bg-[#0B1530] py-14 text-white sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1250px] px-5 sm:px-8 lg:px-10">

        {/* LEFT ALIGNED SECTION INTRO */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -40 }}
          whileInView={
            reduceMotion
              ? undefined
              : {
                  opacity: 1,
                  x: 0,
                }
          }
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto mb-10 max-w-[720px] text-center sm:mb-12"
        >
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={
              reduceMotion
                ? undefined
                : {
                    opacity: 1,
                    y: 0,
                  }
            }
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.1,
              ease: "easeOut",
            }}
            className="text-center text-[32px] font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-[38px] lg:text-[44px]"
          >
            Three Disciplines.
            <br />
            One Accountable Team.
          </motion.h2>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={
              reduceMotion
                ? undefined
                : {
                    opacity: 1,
                    y: 0,
                  }
            }
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.2,
              ease: "easeOut",
            }}
            className="mt-4 max-w-[650px] text-center text-[14px] leading-6 text-white/70 sm:text-[15px] sm:leading-7"
          >
            Most products now need more than one of these. We keep AI,
            blockchain and product engineers under one roof, so nothing gets
            lost between vendors.
          </motion.p>
        </motion.div>

        {/* STAGGERED CARDS */}
        <div className="flex flex-col gap-4 sm:gap-5">
          {disciplines.map((item, index) => {
            const isRight = index % 2 === 1;

            return (
              <motion.article
                key={item.title}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        x: isRight ? 70 : -70,
                      }
                }
                whileInView={
                  reduceMotion
                    ? undefined
                    : {
                        opacity: 1,
                        x: 0,
                      }
                }
                viewport={{
                  once: true,
                  amount: 0.18,
                }}
                transition={{
                  duration: 0.65,
                  delay: reduceMotion ? 0 : index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : {
                        y: -6,
                        scale: 1.008,
                      }
                }
                className={[
                  "group relative flex w-full overflow-hidden rounded-[16px]",
                  "border border-white/10 bg-[#143B5E]",
                  "shadow-[0_14px_35px_rgba(0,0,0,0.18)]",
                  "transition-shadow duration-300",
                  "hover:border-white/20 hover:shadow-[0_20px_50px_rgba(0,0,0,0.28)]",
                  "lg:w-[88%]",
                  isRight ? "lg:ml-auto" : "lg:mr-auto",
                ].join(" ")}
              >
                {/* ICON */}
                <div className="flex w-[82px] shrink-0 items-center justify-center border-r border-white/15 bg-[#0B1530]/35 sm:w-[105px] lg:w-[125px]">
                  <motion.div
                    className="h-12 w-12 text-white sm:h-14 sm:w-14 lg:h-16 lg:w-16"
                    animate={
                      reduceMotion
                        ? undefined
                        : {
                            y: [0, -5, 0],
                          }
                    }
                    transition={{
                      duration: 4,
                      delay: index * 0.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    {item.icon}
                  </motion.div>
                </div>

                {/* MAIN CONTENT */}
                <div className="min-w-0 flex-1 px-5 py-5 sm:px-6 sm:py-6 lg:px-7 lg:py-6">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">

                    {/* TITLE + DESCRIPTION */}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[19px] font-bold leading-tight transition-transform duration-300 group-hover:translate-x-1 sm:text-[21px]">
                        {item.title}
                      </h3>

                      <p className="mt-2 max-w-[570px] text-[13px] leading-5.5 text-white/75 sm:text-[14px] sm:leading-6">
                        {item.intro}
                      </p>
                    </div>

                    {/* SERVICES */}
                    <div className="w-full shrink-0 lg:w-[330px]">
                      <div className="grid gap-x-5 gap-y-2 sm:grid-cols-2">
                        {item.items.map((detail) => (
                          <div
                            key={detail}
                            className="flex items-start gap-2 text-[12px] leading-5 text-white/85 transition-transform duration-200 group-hover:translate-x-0.5 sm:text-[13px]"
                          >
                            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-white/70" />
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* BOTTOM */}
                  <div className="mt-5 flex flex-col gap-4 border-t border-white/15 pt-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-[650px]">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/55">
                        What you get
                      </p>

                      <p className="mt-1 text-[12px] leading-5 text-white/70 sm:text-[13px]">
                        {item.outcome}
                      </p>
                    </div>

                    {/* BUTTON */}
                    <Link
                      href={item.href}
                      className="group/button inline-flex w-fit shrink-0 items-center gap-2 rounded-lg border border-white/20 bg-[#0B1530] px-4 py-2.5 text-[12px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white hover:text-[#0B1530] hover:shadow-[0_8px_22px_rgba(0,0,0,0.2)] sm:px-5 sm:py-2.5 sm:text-[13px]"
                    >
                      <span>{item.cta}</span>

                      <motion.span
                        aria-hidden="true"
                        className="inline-block"
                        whileHover={
                          reduceMotion
                            ? undefined
                            : {
                                x: 4,
                              }
                        }
                        transition={{
                          duration: 0.2,
                        }}
                      >
                        →
                      </motion.span>
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
