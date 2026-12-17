"use client";

import React, { FC } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ourSevicesProps {}

const OurSevices: FC<ourSevicesProps> = () => {
  const reduceMotion = useReducedMotion();
  const reveal = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.25 },
        transition: { duration: 0.65, ease: [0.2, 0, 0, 1] as const },
      };

  return (
    <div className="bg-[#0B1530]">
      <section className="relative flex justify-center px-5 py-12 text-white sm:px-8 sm:py-14 lg:px-12 lg:py-16">
        <div className="mx-auto w-full max-w-[1100px]">
          <div className="flex flex-col items-center text-center">
            <h4 className="text-[24px] font-extrabold leading-tight tracking-[-0.035em] sm:text-[30px]">
              Get in touch with us.
            </h4>

            <p className="mt-3 max-w-[700px] text-[14px] leading-6 text-slate-300">
              Ready to transform your ideas into reality? Partner with BawdicSoft
              to leverage the power of AI, blockchain, web, and mobile
              technologies. Contact us today to discuss your project and take the
              first step toward a brighter, tech-driven future.
            </p>
          </div>

          <div className="mx-auto mt-7 grid w-full max-w-[1000px] grid-cols-1 gap-3 md:grid-cols-3">
            {/* Head Office */}
            <div className="flex items-center justify-center rounded-[16px] border border-white/10 bg-[#111C32] p-4 text-center transition hover:-translate-y-1 hover:border-blue-500/40">
              <div className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-blue-600">
                <svg
                  className="h-5 w-5 text-white"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 17 21"
                >
                  <g
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  >
                    <path d="M8 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                    <path d="M13.8 12.938h-.01a7 7 0 1 0-11.465.144h-.016l.141.17c.1.128.2.252.3.372L8 20l5.13-6.248c.193-.209.373-.429.54-.66l.13-.154Z" />
                  </g>
                </svg>
              </div>

              <div className="pl-3">
                <h2 className="text-[15px] font-bold text-white">
                  Head office
                </h2>

                <p className="mt-1 text-[13px] leading-5 text-slate-300">
                  Farzana Building Karachi, Pakistan
                </p>
              </div>
            </div>

            {/* Call Us */}
            <div className="flex items-center justify-center rounded-[16px] border border-white/10 bg-[#111C32] p-4 text-center transition hover:-translate-y-1 hover:border-blue-500/40">
              <div className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-blue-600">
                <svg
                  className="h-5 w-5 text-white"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 18 18"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m16.344 12.168-1.4-1.4a1.98 1.98 0 0 0-2.8 0l-.7.7a1.98 1.98 0 0 1-2.8 0l-2.1-2.1a1.98 1.98 0 0 1 0-2.8l.7-.7a1.981 1.981 0 0 0 0-2.8l-1.4-1.4a1.828 1.828 0 0 0-2.8 0C-.638 5.323 1.1 9.542 4.78 13.22c3.68 3.678 7.9 5.418 11.564 1.752a1.828 1.828 0 0 0 0-2.804Z"
                  />
                </svg>
              </div>

              <div className="pl-3">
                <h2 className="text-[15px] font-bold text-white">
                  Call us
                </h2>

                <p className="mt-1 text-[13px] text-slate-300">
                  +92317-8866631
                </p>
              </div>
            </div>

            {/* Email Us */}
            <div className="flex items-center justify-center rounded-[16px] border border-white/10 bg-[#111C32] p-4 text-center transition hover:-translate-y-1 hover:border-blue-500/40">
              <div className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-blue-600">
                <svg
                  className="h-5 w-5 text-white"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 20 16"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m19 2-8.4 7.05a1 1 0 0 1-1.2 0L1 2m18 0a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1m18 0v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2"
                  />
                </svg>
              </div>

              <div className="pl-3">
                <h2 className="text-[15px] font-bold text-white">
                  Email us
                </h2>

                <p className="mt-1 text-[13px] text-slate-300">
                  info@bawdicsoft.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
   
  );
};
export default OurSevices;
