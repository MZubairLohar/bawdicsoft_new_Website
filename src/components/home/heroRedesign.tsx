// "use client";

// import React, { FC, useState } from "react";
// import { useRouter } from "next/navigation";
// import ContactModal from "./ContactModal";

// const HeroRedesign: FC = () => {
//   const router = useRouter();
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   return (
//     <>
//       <section className="relative -mt-20 min-h-[650px] overflow-hidden bg-[linear-gradient(135deg,#091829_0%,#10294a_58%,#145172_100%)] text-white sm:min-h-[700px] lg:min-h-[760px]">
//         <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_12%,rgba(56,189,248,0.28),transparent_34%),radial-gradient(circle_at_18%_82%,rgba(37,99,235,0.14),transparent_30%)]" />
//         <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:64px_64px]" />

//         <div className="relative mx-auto grid min-h-[650px] w-full max-w-[1500px] items-center gap-5 px-5 pb-16 pt-24 sm:min-h-[700px] sm:px-8 sm:pb-12 lg:min-h-[760px] lg:grid-cols-[1.22fr_.78fr] lg:px-8 lg:pb-12 lg:pt-28 xl:px-12">
//           <div className="relative z-10 max-w-none">
//             <span className="mb-4 inline-flex items-center rounded-full border border-blue-300/25 bg-blue-300/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-blue-100 sm:text-sm">
//               AI · Blockchain · SaaS engineering partner
//             </span>
//             <h1 className="max-w-none text-[26px] font-extrabold leading-[1.03] tracking-[-0.035em] text-white [text-wrap:balance] sm:text-[32px] sm:leading-[1.02] lg:text-[38px] xl:text-[42px]">
//               We Build AI Solutions, Blockchain Platforms &amp; Scalable Software Products.
//             </h1>
//             <p className="mt-5 max-w-[610px] text-[15px] leading-6 text-slate-200 [text-wrap:pretty] sm:mt-7 sm:text-[16px] sm:leading-8">
//               From intelligent automation and Web3 ecosystems to SaaS platforms and MVPs, we turn ambitious business ideas into production-ready technology.
//             </p>

//             <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
//               <button
//                 type="button"
//                 onClick={() => setIsModalOpen(true)}
//                 className="inline-flex min-h-12 items-center justify-center rounded-xl bg-blue-600 px-7 py-3.5 text-base font-bold text-white shadow-[0_16px_40px_rgba(37,99,235,.24)] transition hover:-translate-y-0.5 hover:bg-blue-700"
//               >
//                 Book a Free Call
//               </button>
//               <button
//                 type="button"
//                 onClick={() => router.push("/casestudies")}
//                 className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/25 bg-white/[0.04] px-7 py-3.5 text-base font-bold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/10"
//               >
//                 Explore Our Work
//               </button>
//             </div>

//             <div className="mt-6 hidden flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-200 sm:flex">
//               <span className="flex items-center gap-2"><i className="h-1.5 w-1.5 rounded-full bg-sky-300" />Fixed quote before we start</span>
//               <span className="flex items-center gap-2"><i className="h-1.5 w-1.5 rounded-full bg-sky-300" />Weekly live demos</span>
//               <span className="flex items-center gap-2"><i className="h-1.5 w-1.5 rounded-full bg-sky-300" />US-overlap hours</span>
//             </div>
//           </div>

//           <div className="home-float relative mx-auto w-full max-w-[620px]" aria-label="AI, blockchain and software product platform illustration">
//             <svg viewBox="0 0 660 520" className="block h-auto w-full" role="img" aria-hidden="true">
//               <ellipse cx="330" cy="476" rx="240" ry="28" fill="#020617" opacity=".34" />

//               {/* Bottom product plate */}
//               <g transform="translate(0,300)">
//                 <path d="M280 20 500 120 280 220 60 120Z" fill="#eaf4ff" />
//                 <path d="M60 120v18l220 100v-18Z" fill="#9bb2cd" />
//                 <path d="M500 120v18L280 238v-18Z" fill="#c8dbea" />
//                 <g fill="none" stroke="#183656" strokeWidth="2" opacity=".78">
//                   <path d="M170 108 280 58l110 50-110 50Z" />
//                   <path d="M200 108l80-36 80 36" />
//                 </g>
//                 <path d="M190 135 280 175 370 135" stroke="#2563eb" strokeWidth="5" fill="none" strokeLinecap="round" />
//                 <rect x="236" y="96" width="18" height="18" rx="3" transform="skewY(25) translate(-20 -118)" fill="#38bdf8" />
//               </g>

//               {/* Middle smart contract plate */}
//               <g transform="translate(0,160)">
//                 <path d="M280 20 500 120 280 220 60 120Z" fill="#102b4a" />
//                 <path d="M60 120v18l220 100v-18Z" fill="#091b30" />
//                 <path d="M500 120v18L280 238v-18Z" fill="#0c2440" />
//                 <g fill="#7dd3fc">
//                   <path d="M150 120l30-14 30 14-30 14Z" />
//                   <path d="M220 88l30-14 30 14-30 14Z" />
//                   <path d="M290 120l30-14 30 14-30 14Z" />
//                   <path d="M360 88l30-14 30 14-30 14Z" />
//                   <path d="M220 152l30-14 30 14-30 14Z" opacity=".55" />
//                 </g>
//                 <path className="home-flow" d="M180 120 250 88 320 120 390 88" stroke="#38bdf8" strokeWidth="3" fill="none" />
//               </g>

//               {/* Top AI agent plate */}
//               <g>
//                 <path d="M280 40 500 140 280 240 60 140Z" fill="#090f1d" />
//                 <path d="M60 140v18l220 100v-18Z" fill="#030712" />
//                 <path d="M500 140v18L280 258v-18Z" fill="#080d18" />
//                 <g stroke="#65758a" strokeWidth="1.5">
//                   <path d="M160 140 230 110 300 150 370 118 420 140M230 110 280 90 370 118M230 170 300 150 280 90M160 140 230 170 340 175 420 140" />
//                 </g>
//                 <g fill="#e2e8f0">
//                   <circle cx="160" cy="140" r="6" /><circle cx="280" cy="90" r="6" />
//                   <circle cx="300" cy="150" r="6" /><circle cx="420" cy="140" r="6" />
//                   <circle cx="230" cy="170" r="6" /><circle cx="340" cy="175" r="6" />
//                 </g>
//                 <circle className="home-pulse" cx="230" cy="110" r="9" fill="#38bdf8" />
//                 <circle className="home-pulse" cx="370" cy="118" r="9" fill="#38bdf8" style={{ animationDelay: "1.2s" }} />
//               </g>

//               <g stroke="#dbeafe" strokeWidth="1.5" strokeDasharray="3 5" opacity=".58">
//                 <path d="M60 158v122M500 158v122M280 258v42" />
//               </g>
//               <g fontFamily="Inter, sans-serif" fontSize="15" fontWeight="700" fill="#eff6ff">
//                 <text x="512" y="132">AI agents</text>
//                 <text x="512" y="282">Smart contracts</text>
//                 <text x="512" y="422">Your product</text>
//               </g>
//               <g stroke="#dbeafe" strokeWidth="1.2">
//                 <path d="M470 128h38M470 278h38M470 418h38" />
//               </g>
//             </svg>
//           </div>
//         </div>
//       </section>

//       <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
//     </>
//   );
// };

// export default HeroRedesign;


"use client";

import React, { FC, useState } from "react";
import { useRouter } from "next/navigation";
import ContactModal from "./ContactModal";

const HeroRedesign: FC = () => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#091829_0%,#10294a_58%,#145172_100%)] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_12%,rgba(56,189,248,0.28),transparent_34%),radial-gradient(circle_at_18%_82%,rgba(37,99,235,0.14),transparent_30%)]" />

        <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:64px_64px]" />

      <div className="relative mx-auto grid w-full max-w-[1500px] items-start gap-8 px-5 pt-10 pb-10 sm:gap-10 sm:px-8 sm:pt-10 sm:pb-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-8 lg:px-10 lg:pt-20 lg:pb-20 xl:px-12">
          
          {/* Content */}
          <div className="relative z-10 max-w-[680px]">
            <span className="mb-6 inline-flex items-center rounded-full border border-blue-300/25 bg-blue-300/10 px-3 py-1.5 text-[8px] font-semibold tracking-wide text-blue-100 sm:text-xs lg:text-sm">
              AI · Blockchain · SaaS engineering partner
            </span>

            <h1 className="max-w-[700px] text-[26px] font-extrabold leading-[1.06] tracking-[-0.035em] text-white [text-wrap:balance] sm:text-[32px] sm:leading-[1.04] lg:text-[40px] xl:text-[44px]">
              We Build AI Solutions, Blockchain Platforms &amp; Scalable Software Products.
            </h1>

            <p className="mt-4 max-w-[610px] text-[14px] leading-6 text-slate-200 [text-wrap:pretty] sm:mt-5 sm:text-[15px] sm:leading-7 lg:text-[16px] lg:leading-7">
              From intelligent automation and Web3 ecosystems to SaaS platforms and MVPs, we turn ambitious business ideas into production-ready technology.
            </p>

           <div className="mt-5 mb-6 flex flex-row flex-wrap gap-2 sm:mt-6 sm:gap-2.5">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
              className="inline-flex min-h-9 items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-[13px] font-bold text-white shadow-[0_10px_24px_rgba(37,99,235,.22)] transition hover:-translate-y-0.5 hover:bg-blue-700 sm:min-h-10 sm:px-4.5 sm:text-[13px]"
              >
                Book a Free Call
              </button>

              <button
                type="button"
                onClick={() => router.push("/casestudies")}
                className="inline-flex min-h-9 items-center justify-center rounded-lg border border-white/25 bg-white/[0.04] px-4 py-2 text-[13px] font-bold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/10 sm:min-h-10 sm:px-4.5 sm:text-[13px]"
              >
                Explore Our Work
              </button>
            </div>

            <div className="mt-5 mb-5 hidden flex-wrap gap-x-5 gap-y-2.5 text-xs font-medium text-slate-200 sm:flex lg:text-sm">
              <span className="flex items-center gap-2">
                <i className="h-1.5 w-1.5 rounded-full bg-sky-300" />
                Fixed quote before we start
              </span>

              <span className="flex items-center gap-2">
                <i className="h-1.5 w-1.5 rounded-full bg-sky-300" />
                Weekly live demos
              </span>

              <span className="flex items-center gap-2">
                <i className="h-1.5 w-1.5 rounded-full bg-sky-300" />
                US-overlap hours
              </span>
            </div>
          </div>

          {/* Illustration */}
          <div
            className="relative mx-auto flex w-full max-w-[560px] items-center justify-center lg:max-w-[600px]"
            aria-label="AI, blockchain and software product platform illustration"
          >
            <svg
              viewBox="0 0 660 520"
              className="block h-auto w-full"
              role="img"
              aria-hidden="true"
            >
              <ellipse
                cx="330"
                cy="476"
                rx="240"
                ry="28"
                fill="#020617"
                opacity=".34"
              />

              {/* Bottom product plate */}
              <g transform="translate(0,300)">
                <path d="M280 20 500 120 280 220 60 120Z" fill="#eaf4ff" />
                <path d="M60 120v18l220 100v-18Z" fill="#9bb2cd" />
                <path d="M500 120v18L280 238v-18Z" fill="#c8dbea" />

                <g
                  fill="none"
                  stroke="#183656"
                  strokeWidth="2"
                  opacity=".78"
                >
                  <path d="M170 108 280 58l110 50-110 50Z" />
                  <path d="M200 108l80-36 80 36" />
                </g>

                <path
                  d="M190 135 280 175 370 135"
                  stroke="#2563eb"
                  strokeWidth="5"
                  fill="none"
                  strokeLinecap="round"
                />

                <rect
                  x="236"
                  y="96"
                  width="18"
                  height="18"
                  rx="3"
                  transform="skewY(25) translate(-20 -118)"
                  fill="#38bdf8"
                />
              </g>

              {/* Middle smart contract plate */}
              <g transform="translate(0,160)">
                <path d="M280 20 500 120 280 220 60 120Z" fill="#102b4a" />
                <path d="M60 120v18l220 100v-18Z" fill="#091b30" />
                <path d="M500 120v18L280 238v-18Z" fill="#0c2440" />

                <g fill="#7dd3fc">
                  <path d="M150 120l30-14 30 14-30 14Z" />
                  <path d="M220 88l30-14 30 14-30 14Z" />
                  <path d="M290 120l30-14 30 14-30 14Z" />
                  <path d="M360 88l30-14 30 14-30 14Z" />
                  <path d="M220 152l30-14 30 14-30 14Z" opacity=".55" />
                </g>

                <path
                  className="home-flow"
                  d="M180 120 250 88 320 120 390 88"
                  stroke="#38bdf8"
                  strokeWidth="3"
                  fill="none"
                />
              </g>

              {/* Top AI agent plate */}
              <g>
                <path d="M280 40 500 140 280 240 60 140Z" fill="#090f1d" />
                <path d="M60 140v18l220 100v-18Z" fill="#030712" />
                <path d="M500 140v18L280 258v-18Z" fill="#080d18" />

                <g stroke="#65758a" strokeWidth="1.5">
                  <path d="M160 140 230 110 300 150 370 118 420 140M230 110 280 90 370 118M230 170 300 150 280 90M160 140 230 170 340 175 420 140" />
                </g>

                <g fill="#e2e8f0">
                  <circle cx="160" cy="140" r="6" />
                  <circle cx="280" cy="90" r="6" />
                  <circle cx="300" cy="150" r="6" />
                  <circle cx="420" cy="140" r="6" />
                  <circle cx="230" cy="170" r="6" />
                  <circle cx="340" cy="175" r="6" />
                </g>

                <circle
                  className="home-pulse"
                  cx="230"
                  cy="110"
                  r="9"
                  fill="#38bdf8"
                />

                <circle
                  className="home-pulse"
                  cx="370"
                  cy="118"
                  r="9"
                  fill="#38bdf8"
                  style={{ animationDelay: "1.2s" }}
                />
              </g>

              <g
                stroke="#dbeafe"
                strokeWidth="1.5"
                strokeDasharray="3 5"
                opacity=".58"
              >
                <path d="M60 158v122M500 158v122M280 258v42" />
              </g>

              <g
                fontFamily="Inter, sans-serif"
                fontSize="15"
                fontWeight="700"
                fill="#eff6ff"
              >
                <text x="512" y="132">
                  AI agents
                </text>

                <text x="512" y="282">
                  Smart contracts
                </text>

                <text x="512" y="422">
                  Your product
                </text>
              </g>

              <g stroke="#dbeafe" strokeWidth="1.2">
                <path d="M470 128h38M470 278h38M470 418h38" />
              </g>
            </svg>
          </div>
        </div>
      </section>

      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default HeroRedesign;