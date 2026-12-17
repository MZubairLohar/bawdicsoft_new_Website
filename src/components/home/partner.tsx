//hero section 
"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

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

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: "h-full w-full",
};

const icons: ReactNode[] = [
  // team
  <svg key="team" {...iconProps}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6" />
  </svg>,

  // clock
  <svg key="clock" {...iconProps}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>,

  // budget
  <svg key="budget" {...iconProps}>
    <circle cx="12" cy="12" r="9" />
    <path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.4 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6v2m0 8v2" />
  </svg>,

  // target
  <svg key="target" {...iconProps}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1" />
  </svg>,

  // shield
  <svg key="shield" {...iconProps}>
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z" />
    <path d="m8.5 12 2.5 2.5 4.5-5" />
  </svg>,

  // link / partnership
  <svg key="link" {...iconProps}>
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </svg>,
];

const startAngles = [-90, 20, 150, -30, 90, 200];

function Node({
  index,
  className,
  reduceMotion,
  active,
  onClick,
}: {
  index: number;
  className: string;
  reduceMotion: boolean | null;
  active: boolean;
  onClick: () => void;
}) {
  const start = startAngles[index % startAngles.length];

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={`Select step ${index + 1}: ${benefits[index].title}`}
      aria-pressed={active}
      className={`relative shrink-0 rounded-full outline-none transition-all duration-300 ${
        active
          ? "drop-shadow-[0_0_22px_rgba(255,255,255,0.3)]"
          : ""
      } ${className}`}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{
        duration: 0.5,
        delay: reduceMotion ? 0 : index * 0.12,
        ease: "easeOut",
      }}
      whileHover={reduceMotion ? undefined : { scale: 1.08 }}
      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
    >
      {/* Outer rotating ring */}
      <motion.svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        style={{ rotate: start }}
        animate={
          reduceMotion ? undefined : { rotate: [start, start + 360] }
        }
        transition={{
          duration: 16 + index * 2,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <circle
          cx="50"
          cy="50"
          r="47"
          fill="none"
          stroke={active ? "#195077" : "#143B5E"}
          strokeWidth={active ? "5" : "4"}
        />

        <motion.circle
          cx="50"
          cy="50"
          r="47"
          fill="none"
          stroke="white"
          strokeWidth={active ? "6" : "5"}
          strokeLinecap="round"
          initial={reduceMotion ? false : { pathLength: 0 }}
          whileInView={
            reduceMotion
              ? undefined
              : { pathLength: active ? 0.85 : 0.55 }
          }
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: reduceMotion ? 0 : 0.3 + index * 0.12,
            ease: "easeOut",
          }}
          pathLength={reduceMotion ? (active ? 0.85 : 0.55) : undefined}
        />
      </motion.svg>

      {/* Inner icon */}
      <div
        className={`absolute inset-[9%] flex items-center justify-center rounded-full text-white transition-all duration-300 ${
          active
            ? "bg-[#195077] ring-2 ring-white/70 shadow-[0_0_28px_rgba(25,80,119,0.65)]"
            : "bg-[#112D4E] ring-1 ring-[#143B5E] shadow-[0_12px_30px_rgba(0,0,0,.35)]"
        }`}
      >
        <motion.div
          className="h-[38%] w-[38%]"
          animate={
            reduceMotion
              ? undefined
              : {
                  y: [0, -3, 0],
                }
          }
          transition={{
            duration: 3.6,
            delay: index * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {icons[index]}
        </motion.div>
      </div>

      {/* Active indicator */}
      {active && (
        <motion.span
          initial={reduceMotion ? false : { scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-[#0B1530] bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]"
        />
      )}
    </motion.button>
  );
}

function Label({
  index,
  title,
  description,
  reduceMotion,
  align = "center",
  active,
}: {
  index: number;
  title: string;
  description: string;
  reduceMotion: boolean | null;
  align?: "center" | "left";
  active: boolean;
}) {
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{
        duration: 0.5,
        delay: reduceMotion ? 0 : 0.2 + index * 0.12,
        ease: "easeOut",
      }}
      className={`max-w-[210px] transition-all duration-300 ${
        align === "center" ? "text-center" : "text-left"
      } ${active ? "scale-[1.03]" : ""}`}
    >
      {/* <span
        className={`text-[11px] font-bold tracking-[0.18em] transition-colors duration-300 ${
          active ? "text-white" : "text-white/50"
        }`}
      >
        {String(index + 1).padStart(2, "0")}
      </span> */}
<div
  className={`mb-2 inline-flex items-center gap-2 rounded-full border px-2.5 py-1 transition-all duration-300 ${
    active
      ? "border-white/40 bg-white/10 text-white shadow-[0_0_18px_rgba(255,255,255,0.12)]"
      : "border-white/10 bg-white/[0.03] text-white/45"
  }`}
>
  <span
    className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
      active ? "bg-white shadow-[0_0_8px_white]" : "bg-white/30"
    }`}
  />

  <span className="text-[9px] font-bold tracking-[0.16em]">
    STEP {String(index + 1).padStart(2, "0")}
  </span>
</div>
      <h3
        className={`mt-1 text-[15px] font-bold leading-snug transition-colors duration-300 ${
          active ? "text-white" : "text-white/90"
        }`}
      >
        {title}
      </h3>

      <p
        className={`mt-1.5 text-[13px] leading-5 transition-colors duration-300 ${
          active ? "text-white/80" : "text-white/60"
        }`}
      >
        {description}
      </p>
    </motion.div>
  );
}

export default function PartnerSection() {
  const reduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="bg-[#0B1530] py-10 text-white sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

        {/* Header */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto flex max-w-[720px] flex-col items-center text-center"
        >
          <h2 className="text-[28px] font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-[34px] lg:text-[40px]">
            Not Another Dev Shop.
            <br />
            A Partner That Owns The Outcome.
          </h2>

          <p className="mt-4 max-w-[570px] text-[14px] leading-6 text-white/70 sm:text-[15px] sm:leading-7">
            Agencies sell hours. We take responsibility for whether the
            product works for your business, before, during and long after
            launch.
          </p>

          {/* How we work button */}
          <Link
            href="/about-us"
            className="mt-5 inline-flex w-fit shrink-0 items-center gap-2 rounded-lg border border-white/20 bg-[#0B1530] px-4 py-2.5 text-[12px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white hover:text-[#0B1530] hover:shadow-[0_8px_22px_rgba(0,0,0,0.2)] sm:px-5 sm:py-2.5 sm:text-[13px]"
          >
            <span>How we work</span>
            <span aria-hidden="true">→</span>
          </Link>
        </motion.div>

        {/* Desktop timeline */}
        <div className="relative mt-10 hidden lg:block">
          {/* Timeline line */}
          <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2">
            <motion.div
              className="h-[6px] rounded-full bg-[#112D4E]"
              style={{ transformOrigin: "left" }}
              initial={reduceMotion ? false : { scaleX: 0 }}
              whileInView={reduceMotion ? undefined : { scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
            />

            <div className="absolute inset-x-0 top-1/2 h-px bg-[#143B5E]" />

            {!reduceMotion && (
              <motion.span
                className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_white]"
                animate={{ left: ["0%", "100%"] }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            )}
          </div>

          <div className="relative grid grid-cols-6 gap-3">
            {benefits.map((benefit, index) => {
              const up = index % 2 === 1;

              return (
                <div
                  key={benefit.title}
                  className="flex flex-col items-center"
                >
                  {/* Top content */}
                  <div className="flex h-[115px] items-end justify-center pb-2">
                    {up && (
                      <Label
                        index={index}
                        title={benefit.title}
                        description={benefit.description}
                        reduceMotion={reduceMotion}
                        active={activeStep === index}
                      />
                    )}
                  </div>

                  {/* Icon */}
                  <div className="flex h-[180px] items-center justify-center">
                    <Node
                      index={index}
                      reduceMotion={reduceMotion}
                      active={activeStep === index}
                      onClick={() => setActiveStep(index)}
                      className={`h-[100px] w-[100px] ${
                        up ? "-translate-y-8" : "translate-y-8"
                      }`}
                    />
                  </div>

                  {/* Bottom content */}
                  <div className="flex h-[115px] items-start justify-center pt-2">
                    {!up && (
                      <Label
                        index={index}
                        title={benefit.title}
                        description={benefit.description}
                        reduceMotion={reduceMotion}
                        active={activeStep === index}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile / tablet timeline */}
        <div className="relative mx-auto mt-8 max-w-[560px] lg:hidden">
          <motion.div
            className="absolute bottom-0 left-[35px] top-0 w-[5px] rounded-full bg-[#112D4E]"
            style={{ transformOrigin: "top" }}
            initial={reduceMotion ? false : { scaleY: 0 }}
            whileInView={reduceMotion ? undefined : { scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          />

          <ol className="relative flex flex-col gap-7">
            {benefits.map((benefit, index) => (
              <motion.li
                key={benefit.title}
                className="flex items-center gap-4"
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, x: -15 }
                }
                whileInView={
                  reduceMotion
                    ? undefined
                    : { opacity: 1, x: 0 }
                }
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: reduceMotion ? 0 : index * 0.08,
                }}
              >
                <Node
                  index={index}
                  reduceMotion={reduceMotion}
                  active={activeStep === index}
                  onClick={() => setActiveStep(index)}
                  className="h-[70px] w-[70px]"
                />

                <Label
                  index={index}
                  title={benefit.title}
                  description={benefit.description}
                  reduceMotion={reduceMotion}
                  align="left"
                  active={activeStep === index}
                />
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
