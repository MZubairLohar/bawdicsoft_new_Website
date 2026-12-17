//About Us page
"use client";

import React, { FC } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

interface HeroSectionProps {}

const metrics = [
  ["2018", "Founded in Karachi, Pakistan, as a software development studio."],
  ["22+", "Professionals building AI, blockchain and SaaS products."],
  ["ISO", "ISO 27001 certified, with an NDA on every project."],
] as const;

// Circle that shows the sharp image (centre x in %, radius in px)
const CIRCLE_X = "80%";
const CIRCLE_R = 250;

const HeroSection: FC<HeroSectionProps> = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#0B1530] px-5 py-10 text-white sm:px-8 sm:py-10 lg:flex lg:min-h-[540px] lg:items-center lg:px-12 lg:py-14">
      {/* Image layers (all inside one wrapper so they animate together) */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-30"
        initial={reduceMotion ? false : { scale: 1.06 }}
        animate={reduceMotion ? undefined : { scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        {/* 1. Lightly blurred background image */}
        <Image
          src="/about-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-105 object-cover object-center blur-[3px] grayscale"
        />

        {/* 2. Dark navy shade: strongest on the text side, lighter to the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1530]/95 via-[#0F2644]/80 to-[#143B5E]/40" />

        {/* 3. Sharp image, visible only inside the circle (desktop) */}
        <div
          className="absolute inset-0 hidden lg:block"
          style={{ clipPath: `circle(${CIRCLE_R}px at ${CIRCLE_X} 50%)` }}
        >
          <Image
            src="/about-bg.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center grayscale"
          />
          <div className="absolute inset-0 bg-[#0B1530]/25" />
        </div>

        {/* 4. Concentric rings around the sharp circle */}
        <div
          className="absolute top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
          style={{ left: CIRCLE_X }}
        >
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/70"
            style={{ width: CIRCLE_R * 2, height: CIRCLE_R * 2 }}
          />
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40 bg-[#112D4E]/20"
            style={{ width: CIRCLE_R * 2 + 60, height: CIRCLE_R * 2 + 60 }}
          />
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25"
            style={{ width: CIRCLE_R * 2 + 130, height: CIRCLE_R * 2 + 130 }}
          />
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15"
            style={{ width: CIRCLE_R * 2 + 210, height: CIRCLE_R * 2 + 210 }}
          />
        </div>
      </motion.div>

      {/* Mobile / tablet: extra dark shade for readability */}
      <div className="absolute inset-0 -z-20 bg-[#0B1530]/55 lg:hidden" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-20 bg-gradient-to-t from-[#0B1530] to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-[1240px]">
        <div className="max-w-[520px]">
          <h1 className="overflow-hidden text-[30px] font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-[38px] lg:text-[46px]">
            <motion.span
              className="block"
              initial={reduceMotion ? false : { y: "115%" }}
              animate={reduceMotion ? undefined : { y: "0%" }}
              transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 0.8, 0.24, 1] }}
            >
              Welcome to
            </motion.span>
            <motion.span
              className="block text-sky-200"
              initial={reduceMotion ? false : { y: "115%" }}
              animate={reduceMotion ? undefined : { y: "0%" }}
              transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 0.8, 0.24, 1] }}
            >
              BawdicSoft
            </motion.span>
          </h1>

          <motion.span
            aria-hidden="true"
            className="mt-4 block h-px w-16 origin-left bg-gradient-to-r from-sky-300 to-transparent"
            initial={reduceMotion ? false : { scaleX: 0 }}
            animate={reduceMotion ? undefined : { scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.72, ease: "easeOut" }}
          />

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.78, ease: "easeOut" }}
            className="mt-4 max-w-[520px] text-[14px] leading-6 text-slate-200 sm:text-[15px]"
          >
            Welcome to BawdicSoft, a trailblazing technology company dedicated to
            delivering innovative and transformative digital solutions. At
            BawdicSoft, we specialize in a wide array of cutting-edge services,
            empowering businesses and individuals to thrive in the digital age.
          </motion.p>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.92, ease: "easeOut" }}
          className="mt-6 grid max-w-[520px] grid-cols-1 gap-2.5 sm:grid-cols-3"
        >
          {metrics.map(([value, description], index) => (
            <motion.div
              key={value}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 1 + index * 0.12, ease: "easeOut" }}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              className="rounded-xl border border-white/10 bg-[#0F2644]/75 p-3 backdrop-blur-md transition-colors duration-300 hover:border-sky-300/40"
            >
              <p className="text-[20px] font-extrabold text-sky-200">{value}</p>
              <p className="mt-1 text-[12px] leading-[18px] text-slate-300">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        aria-hidden="true"
        className="absolute bottom-4 left-5 hidden h-10 w-px bg-white/20 sm:left-8 sm:block md:left-12"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={reduceMotion ? undefined : { opacity: 1 }}
        transition={{ delay: 1.35, duration: 0.5 }}
      >
        {!reduceMotion && (
          <motion.span
            className="absolute -left-[2px] h-1 w-1 rounded-full bg-sky-300"
            animate={{ top: ["0%", "100%"], opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </motion.div>
    </section>
  );
};

export default HeroSection;