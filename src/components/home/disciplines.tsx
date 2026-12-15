"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const disciplines = [
  {
    title: "AI & intelligent automation",
    href: "/artificial-intelligence",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M10 42 27 19l12 14 15-17M27 19l2 29 10-15" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="10" cy="42" r="4" fill="currentColor" />
        <circle cx="27" cy="19" r="4" fill="currentColor" />
        <circle cx="39" cy="33" r="5" fill="currentColor" />
        <circle cx="54" cy="16" r="4" fill="currentColor" />
        <circle cx="29" cy="48" r="4" fill="currentColor" />
      </svg>
    ),
    intro: "Put models to work on real workflows: support, sales operations, document handling and search.",
    items: [
      "AI agents and workflow automation",
      "LLM integration and generative AI",
      "Chatbots and real-time voice agents",
      "Machine learning, NLP and custom models",
    ],
    outcome: "Fewer manual hours, faster customer answers and AI features that differentiate your product.",
    cta: "Explore AI services",
  },
  {
    title: "Blockchain & Web3",
    href: "/services/blockchain",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="m8 22 12-6 12 6-12 6L8 22Zm24 0 12-6 12 6-12 6-12-6ZM20 42l12-6 12 6-12 6-12-6Zm-12-20v10l12 6m36-16v10l-12 6M20 28v14m24-14v14" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    ),
    intro: "On-chain systems that move real value: tokens, DeFi protocols, wallets and enterprise integrations.",
    items: [
      "Smart contract development and testing",
      "DeFi, staking and swap platforms",
      "Tokenization, token launches and DAOs",
      "Wallets, payments and enterprise integration",
    ],
    outcome: "Contracts ready for audit and deployment, transparent on-chain logic and Web3 products users trust.",
    cta: "Explore blockchain services",
  },
  {
    title: "SaaS & MVP development",
    href: "/web-application",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="7" y="13" width="50" height="38" rx="5" stroke="currentColor" strokeWidth="2.5" />
        <path d="M7 23h50M17 33h14M17 41h22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="40" y="31" width="9" height="12" rx="2" fill="currentColor" />
      </svg>
    ),
    intro: "From the smallest product that proves your idea to a platform built for thousands of users.",
    items: [
      "Startup MVPs and SaaS products",
      "Custom web applications",
      "iOS and Android apps from one codebase",
      "Dashboards, admin panels and modernization",
    ],
    outcome: "A launch-ready product on a fixed quote, real user feedback sooner and a codebase that scales with you.",
    cta: "Explore SaaS & MVP services",
  },
];

export default function DisciplinesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-[#0B1530] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-10 grid gap-5 lg:grid-cols-[1fr_.78fr] lg:items-end lg:gap-12"
        >
          <h2 className="text-[38px] font-extrabold leading-[1.04] tracking-[-0.04em] sm:text-[48px] lg:text-[52px]">
            Three disciplines.
            <br />
            One accountable team.
          </h2>
          <p className="max-w-[640px] text-base leading-7 text-slate-300 lg:pb-1 lg:text-lg lg:leading-8">
            Most products now need more than one of these. We keep AI, blockchain and product engineers under one roof, so nothing gets lost between vendors.
          </p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-3">
          {disciplines.map((item, index) => (
            <motion.article
              key={item.title}
              initial={reduceMotion ? false : { opacity: 0, y: 36 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.1, ease: "easeOut" }}
              whileHover={reduceMotion ? undefined : { y: -8, scale: 1.012 }}
              className={[
                "group flex min-h-[520px] flex-col rounded-[18px] p-7 transition-[box-shadow] duration-300 sm:p-8",
                index === 0
                  ? "bg-blue-600 text-white"
                  : index === 1
                    ? "bg-[#0b1120] text-slate-100"
                    : "border border-white/10 bg-[#111C32] text-white shadow-[0_14px_40px_rgba(15,23,42,.16)]",
              ].join(" ")}
            >
              <motion.div
                className="h-14 w-14"
                animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 4.2, delay: index * 0.35, repeat: Infinity, ease: "easeInOut" }}
              >
                {item.icon}
              </motion.div>
              <h3 className="mt-7 text-[23px] font-bold leading-tight">{item.title}</h3>
              <p className={index === 2 ? "mt-4 text-[15px] leading-6 text-slate-300" : "mt-4 text-[15px] leading-6 text-slate-100/90"}>
                {item.intro}
              </p>

              <ul className="mt-5 space-y-2.5 text-[14px] leading-6">
                {item.items.map((detail) => (
                  <li key={detail} className="flex gap-3">
                    <span className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-current opacity-60" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <div className={`mt-auto pt-5 ${index === 2 ? "border-t border-white/15" : "border-t border-white/20"}`}>
                <p className="text-xs font-bold">What you get</p>
                <p className={index === 2 ? "mt-1 text-[14px] leading-6 text-slate-300" : "mt-1 text-[14px] leading-6 text-slate-100/90"}>
                  {item.outcome}
                </p>
              </div>

              <Link
                href={item.href}
                className="mt-6 flex items-center justify-between text-[15px] font-bold"
              >
                <span>{item.cta}</span>
                <motion.span
                  aria-hidden="true"
                  className="inline-block"
                  whileHover={reduceMotion ? undefined : { x: 5 }}
                  transition={{ duration: 0.18 }}
                >
                  →
                </motion.span>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
