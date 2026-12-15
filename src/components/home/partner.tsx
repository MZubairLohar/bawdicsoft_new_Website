"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const benefits = [
  {
    title: "No in-house engineers",
    description: "A complete senior team from day one.",
  },
  {
    title: "Launches that keep slipping",
    description: "Weekly demos, visible progress.",
  },
  {
    title: "Budgets that balloon",
    description: "Scope, timeline and pricing agreed before the first sprint.",
  },
  {
    title: "Building the wrong thing",
    description: "Discovery starts with your users and revenue model.",
  },
  {
    title: "Security as an afterthought",
    description: "Secure architecture, peer reviews and controlled delivery.",
  },
  {
    title: "Partners who vanish after launch",
    description: "Long-term technical partnership as your product grows.",
  },
];

export default function PartnerSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-[#0B1530] text-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1500px] gap-12 px-5 sm:px-8 lg:grid-cols-[.72fr_1.28fr] lg:gap-16 lg:px-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -24 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <h2 className="max-w-[520px] text-[38px] font-extrabold leading-[1.04] tracking-[-0.04em] sm:text-[48px] lg:text-[54px]">
            Not another dev shop.
            <br />
            A partner that owns the outcome.
          </h2>
          <p className="mt-7 max-w-[500px] text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            Agencies sell hours. We take responsibility for whether the product works for your business, before, during and long after launch.
          </p>
          <Link
            href="/about-us"
            className="mt-8 inline-flex min-h-12 items-center rounded-full border border-white/25 px-6 text-sm font-bold transition duration-300 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
          >
            How we work
          </Link>
        </motion.div>

        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:gap-x-10 lg:gap-y-10">
          {benefits.map((benefit, index) => (
            <motion.article
              key={benefit.title}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.07, ease: "easeOut" }}
              whileHover={reduceMotion ? undefined : { x: 6 }}
              className="group border-t border-sky-300/20 pt-5"
            >
              <motion.span
                className="mb-3 block h-1 w-8 rounded-full bg-sky-400"
                initial={reduceMotion ? false : { scaleX: 0 }}
                whileInView={reduceMotion ? undefined : { scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.07 }}
                style={{ transformOrigin: "left" }}
              />
              <h3 className="text-[16px] font-bold text-sky-200">{benefit.title}</h3>
              <p className="mt-2 text-[14px] leading-6 text-slate-300">{benefit.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
