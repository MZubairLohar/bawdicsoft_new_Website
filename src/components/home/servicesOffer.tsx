//Services 
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ContactModal from "./ContactModal";

const serviceGroups = [
  {
    name: "AI",
    items: [
      ["Custom AI Solutions", "AI features and products built around your idea.", "/services/ai/custom"],
      ["AI Agents and Automation", "Agents that handle sales, support and daily workflows.", "/services/ai/agents"],
      ["Chatbots and Voice Agents", "Text and real-time voice assistants for your users.", "/services/ai/chat"],
      ["Machine Learning and NLP", "Models for search, analysis and recommendations.", "/services/ai/ml-nlp"],
    ],
  },
  {
    name: "Blockchain",
    items: [
      ["Token and DAO Development", "Launch a token and the governance around it.", "/services/blockchain/token"],
      ["DeFi and Staking Platforms", "Staking, yield and swap products.", "/services/blockchain/defi"],
      ["Wallets and Payments", "Custody, transfers and settlement flows.", "/services/blockchain/wallet"],
      ["Smart Contracts", "Written, tested and ready to deploy.", "/services/blockchain/contracts"],
    ],
  },
  {
    name: "SaaS MVPs and Mobile applications",
    items: [
      ["SaaS MVP Development", "The smallest product that proves your idea.", "/services/saas/mvp"],
      ["Custom Web Apps", "Full-stack apps built to scale.", "/services/saas/web"],
      ["Mobile Apps (iOS and Android)", "One build for both stores.", "/services/saas/mobile"],
      ["Dashboards and Admin Panels", "Data and control for your team.", "/services/saas/dashboard"],
    ],
  },
];

const steps = [
  ["Free call", "Tell us the idea. 30 minutes."],
  ["Scope and quote", "Fixed scope, clear timeline."],
  ["Build", "Weekly demos you can click."],
  ["Launch", "Live, with support after."],
];

const slugify = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const pad = (n: number) => String(n).padStart(2, "0");

function ServiceCard({
  title,
  description,
  href,
  index,
  reduceMotion,
}: {
  title: string;
  description: string;
  href: string;
  index: number;
  reduceMotion: boolean | null;
}) {
  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.08, ease: "easeOut" }}
      className="h-full"
    >
      <Link
        href={href}
        onMouseMove={handleMove}
        className="group relative flex h-full min-h-[220px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#112D4E]/50 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#195077] hover:shadow-[0_24px_60px_-24px_rgba(25,80,119,0.8)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400/50"
      >
        {/* Mouse spotlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(25,80,119,0.55), transparent 65%)",
          }}
        />
        {/* Top accent line */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#195077] via-sky-300 to-white transition-transform duration-500 group-hover:scale-x-100"
        />

        <span
          aria-hidden="true"
          className="absolute right-6 top-5 text-3xl font-extrabold tabular-nums text-white/10 transition-colors duration-300 group-hover:text-white/25"
        >
          {pad(index + 1)}
        </span>

        <h3 className="relative pr-12 text-xl font-bold leading-snug text-white">{title}</h3>
        <p className="relative mt-3 text-sm leading-6 text-slate-300">{description}</p>

        <span className="relative mt-auto inline-flex items-center pt-7 text-sm font-semibold text-sky-200">
          <span className="inline-flex items-center gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-2 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#0B1530]">
            Learn more
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        </span>
      </Link>
    </motion.div>
  );
}

const SevicesOffer = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const handlePrimaryCTA = () => {
    setIsModalOpen(true);
  };

  return (
    <main className="bg-[#0B1530] text-white">
      {/* HERO */}
      <section className="relative isolate overflow-hidden px-6 py-24 text-center md:py-32">
        <Image
          src="/services-bg.jpeg"
          alt=""
          fill
          sizes="100vw"
          fetchPriority="high"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1530]/85 via-[#0B1530]/55 to-[#0B1530]" />

        {/* Grid pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse at 50% 40%, black 15%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse at 50% 40%, black 15%, transparent 70%)",
          }}
        />

        {/* Glowing orbs */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-[#195077] opacity-40 blur-[130px]"
          animate={reduceMotion ? undefined : { x: [0, 60, 0], y: [0, 40, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-[#143B5E] opacity-70 blur-[130px]"
          animate={reduceMotion ? undefined : { x: [0, -60, 0], y: [0, -40, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10">
          {/* <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-sky-300 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
            </span>
            Services
          </motion.p> */}

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-[-0.03em] text-white md:text-6xl"
          >
            What We Build For{" "}
            <span className="bg-gradient-to-r from-sky-200 to-sky-400 bg-clip-text text-transparent">
              Founders.
            </span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-300 md:text-lg"
          >
            AI products, Blockchain platforms and SaaS MVPs and Mobile Applications. Pick an area to see what we deliver.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-col items-center justify-center gap-4 px-4 sm:flex-row md:px-0"
          >
            <button
              onClick={handlePrimaryCTA}
              className="group relative w-full overflow-hidden rounded-lg bg-white px-8 py-4 text-lg font-semibold text-[#0B1530] shadow-[0_10px_40px_-10px_rgba(255,255,255,0.4)] transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-sky-100 focus:outline-none focus:ring-4 focus:ring-sky-400/50 sm:w-auto"
            >
              <span className="relative z-10">Book a Free Call</span>
              <span
                aria-hidden="true"
                className="absolute inset-y-0 -left-full z-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#195077]/25 to-transparent transition-all duration-700 group-hover:left-[150%]"
              />
            </button>
          </motion.div>

          {/* Jump links */}
          <motion.nav
            aria-label="Service areas"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            {serviceGroups.map((group, index) => (
              <a
                key={group.name}
                href={`#${slugify(group.name)}`}
                className="group inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-300/60 hover:bg-[#143B5E] hover:text-white"
              >
                <span className="text-xs font-bold tabular-nums text-sky-300">{pad(index + 1)}</span>
                {group.name}
              </a>
            ))}
          </motion.nav>
        </div>
      </section>

      {/* SERVICE GROUPS */}
      {serviceGroups.map((group, groupIndex) => (
        <section
          key={group.name}
          id={slugify(group.name)}
          className={`relative scroll-mt-6 overflow-clip border-t border-white/10 py-16 md:py-20 ${
            groupIndex % 2 === 1 ? "bg-[#0E2142]" : "bg-[#0B1530]"
          }`}
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-[#143B5E] opacity-30 blur-[120px] ${
              groupIndex % 2 === 1 ? "-left-40" : "-right-40"
            }`}
          />

          <div className="relative mx-auto grid max-w-7xl gap-10 px-5 md:px-10 lg:grid-cols-[0.55fr_1.45fr] lg:gap-14">
            {/* Sticky group header */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: -30 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="lg:sticky lg:top-28 lg:self-start"
            >
              <span
                aria-hidden="true"
                className="block text-[88px] font-extrabold leading-none tracking-[-0.04em] text-transparent sm:text-[120px] lg:text-[140px]"
                style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.2)" }}
              >
                {pad(groupIndex + 1)}
              </span>
              <h2 className="-mt-3 text-3xl font-bold text-white md:text-4xl lg:-mt-5">
                {group.name}
              </h2>
              <motion.span
                aria-hidden="true"
                className="mt-5 block h-1 w-20 origin-left rounded-full bg-gradient-to-r from-[#195077] to-sky-300"
                initial={reduceMotion ? false : { scaleX: 0 }}
                whileInView={reduceMotion ? undefined : { scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
              />
            </motion.div>

            {/* Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {group.items.map(([title, description, href], index) => (
                <ServiceCard
                  key={title}
                  title={title}
                  description={description}
                  href={href}
                  index={index}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* HOW IT WORKS */}
      <section className="relative overflow-hidden bg-#0B1530 py-16 text-[#0B1530] md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage: "radial-gradient(ellipse at 50% 50%, black 10%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse at 50% 50%, black 10%, transparent 70%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-5 md:px-10">
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            className="text-center text-3xl font-bold text-white md:text-4xl"
          >
            How It Works
          </motion.h2>

          <div className="relative mt-14">
            {/* Connecting line (desktop) */}
            <div
              aria-hidden="true"
              className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-[3px] rounded-full bg-slate-200 lg:block"
            >
              <motion.div
                className="h-full origin-left rounded-full bg-gradient-to-r from-[#0B1530] via-[#143B5E] to-[#195077]"
                initial={reduceMotion ? false : { scaleX: 0 }}
                whileInView={reduceMotion ? undefined : { scaleX: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
              />
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {steps.map(([title, description], index) => (
                <motion.div
                  key={title}
                  initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.15, ease: "easeOut" }}
                  className="group relative flex gap-5 lg:flex-col lg:items-center lg:text-center"
                >
                  <div className="relative z-10 flex h-14 w-14 flex-none items-center justify-center rounded-full bg-[#0B1530] text-lg font-bold text-white ring-[6px] ring-white transition-all duration-300 group-hover:scale-110 group-hover:bg-[#195077]">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-[#195077]/40 transition-transform duration-500 group-hover:scale-[1.35] group-hover:opacity-0"
                    />
                    {index + 1}
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-[0_10px_30px_-18px_rgba(11,21,48,0.35)] backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#195077]/40 group-hover:shadow-[0_20px_40px_-20px_rgba(25,80,119,0.5)] lg:mt-6 lg:w-full">
                    <h3 className="font-bold text-[#0B1530]">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* <section className="bg-blue-600 px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-bold md:text-4xl">Not sure where to start? Book a free call.</h2>
        <Link
          href="/contact-us"
          className="mt-7 inline-flex rounded-lg bg-white px-6 py-3 font-semibold text-blue-600 transition hover:bg-slate-100"
        >
          Book a free call
        </Link>
      </section> */}
      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </main>
  );
};

export default SevicesOffer;