"use client";

import React, { FC } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import HerSectionimg from "../../../public/images/aboutImages/aboutusHerosectionImg.jpg";

interface HeroSectionProps {}

const metrics = [
  ["2018", "Founded in Karachi, Pakistan, as a software development studio."],
  ["22+", "Professionals building AI, blockchain and SaaS products."],
  ["ISO", "ISO 27001 certified, with an NDA on every project."],
] as const;

const HeroSection: FC<HeroSectionProps> = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate min-h-[620px] overflow-hidden bg-[#0B1530] px-5 py-16 text-white sm:px-8 sm:py-20 lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center lg:px-12 lg:py-24">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-30"
        initial={reduceMotion ? false : { scale: 1.08 }}
        animate={reduceMotion ? undefined : { scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <Image
          src={HerSectionimg}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      <div className="absolute inset-0 -z-20 bg-[#0B1530]/75" />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_78%_35%,rgba(14,165,233,0.18),transparent_32%),linear-gradient(90deg,rgba(11,21,48,0.98)_0%,rgba(11,21,48,0.78)_58%,rgba(11,21,48,0.38)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-[#0B1530] to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-[1240px]">
        <div className="max-w-[820px]">
          <h1 className="max-w-[820px] overflow-hidden text-[42px] font-extrabold leading-[1.02] tracking-[-0.045em] sm:text-[56px] lg:text-[72px]">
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
            className="mt-6 block h-px w-20 origin-left bg-gradient-to-r from-sky-300 to-transparent"
            initial={reduceMotion ? false : { scaleX: 0 }}
            animate={reduceMotion ? undefined : { scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.72, ease: "easeOut" }}
          />

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.78, ease: "easeOut" }}
            className="mt-6 max-w-[680px] text-[16px] leading-7 text-slate-200 sm:text-[18px] sm:leading-8"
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
          className="mt-10 grid max-w-[780px] grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {metrics.map(([value, description], index) => (
            <motion.div
              key={value}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 1 + index * 0.12, ease: "easeOut" }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className="rounded-[14px] border border-white/10 bg-[#111C32]/70 p-4 backdrop-blur-md transition-colors duration-300 hover:border-sky-400/35"
            >
              <p className="text-[24px] font-extrabold text-sky-300">{value}</p>
              <p className="mt-2 text-[13px] leading-5 text-slate-300">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        aria-hidden="true"
        className="absolute bottom-5 left-5 hidden h-12 w-px bg-white/20 sm:left-8 sm:block md:left-12"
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
