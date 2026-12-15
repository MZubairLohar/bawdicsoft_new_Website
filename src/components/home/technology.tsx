//STACKS
"use client";

import { motion, useReducedMotion } from "framer-motion";

const technologyGroups = [
  {
    title: "Product & web",
    items: [
      "Next.js", "React.js", "Node.js", "Express.js", "JavaScript", "TypeScript",
      "HTML5", "CSS3", "Tailwind CSS", "Framer Motion", "GSAP", "Redux Toolkit",
      "WordPress", "Shopify", "Figma", "REST APIs",
    ],
  },
  {
    title: "AI & data",
    items: [
      "Python", "TensorFlow", "Machine Learning", "Deep Learning",
      "LLM Integration", "Generative AI", "NLP", "OpenAI API",
      "Gemini API", "LangChain", "NumPy", "Pandas", "Data Visualization",
    ],
  },
  {
    title: "Blockchain & infra",
    items: [
      "Solidity", "Ethereum", "Web3.js", "Ethers.js", "Smart Contracts",
      "DeFi Protocols", "MetaMask", "Hardhat", "IPFS", "Stripe API",
      "Docker", "Git", "GitHub", "CI/CD",
    ],
  },
  {
    title: "Database & backend",
    items: [
      "MongoDB", "PostgreSQL", "MySQL", "Supabase", "Prisma ORM",
      "Firebase", "JWT Authentication", "OAuth", "Redis", "FastAPI",
    ],
  },
];

// Extra padding on the side/edge facing the center circle (desktop only)
const innerPadding = [
  "lg:pr-24 lg:pb-14", // top-left
  "lg:pl-24 lg:pb-14", // top-right
  "lg:pr-24 lg:pt-14", // bottom-left
  "lg:pl-24 lg:pt-14", // bottom-right
];

// Direction each box slides in from
const slideFrom = [
  { x: -40, y: -30 },
  { x: 40, y: -30 },
  { x: -40, y: 30 },
  { x: 40, y: 30 },
];

export default function TechnologySection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#0B1530] py-16 text-white sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_15%,rgba(14,165,233,.08),transparent_24%),radial-gradient(circle_at_5%_90%,rgba(37,99,235,.07),transparent_28%)]" />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="relative">
          {/* Heading: plain block on mobile/tablet, center circle on desktop */}
          <div className="relative mb-10 text-center lg:absolute lg:left-1/2 lg:top-1/2 lg:z-20 lg:mb-0 lg:h-[220px] lg:w-[220px] lg:-translate-x-1/2 lg:-translate-y-1/2">
            {/* Decorative rings (desktop only) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 hidden rounded-full border border-white/10 lg:block"
            />
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 hidden rounded-full border border-dashed border-sky-400/30 lg:block"
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            />

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col items-center justify-center lg:h-full lg:w-full lg:rounded-full lg:border lg:border-white/25 lg:bg-[#0B1530] lg:px-5 lg:shadow-[0_0_60px_rgba(14,165,233,.15)]"
            >
              {/* <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-sky-400 lg:mb-2 lg:text-[9px] lg:tracking-[0.12em]">
                Built with proven tools
              </p> */}
              <h2 className="text-[38px] font-extrabold leading-tight tracking-[-0.04em] sm:text-[48px] lg:text-[26px] lg:leading-[1.1]">
                Our Technology Stack
              </h2>
            </motion.div>
          </div>

          {/* Boxes */}
          <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:gap-y-10">
            {technologyGroups.map((group, groupIndex) => (
              <motion.article
                key={group.title}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, x: slideFrom[groupIndex].x, y: slideFrom[groupIndex].y }
                }
                whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: reduceMotion ? 0 : groupIndex * 0.1, ease: "easeOut" }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                className={`group relative min-w-0 rounded-[22px] border border-white/20 bg-white/[0.03] px-5 pb-7 pt-10 transition-colors duration-300 hover:border-sky-400/50 sm:px-7 lg:pt-11 ${innerPadding[groupIndex]}`}
              >
                {/* Pill label on the top border */}
                <h3 className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-sky-400/60 bg-[#0B1530] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white">
                  {group.title}
                </h3>

                <div className="flex flex-wrap justify-center gap-2">
                  {group.items.map((item, itemIndex) => (
                    <motion.span
                      key={item}
                      initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
                      whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.28,
                        delay: reduceMotion ? 0 : groupIndex * 0.08 + itemIndex * 0.02,
                      }}
                      whileHover={
                        reduceMotion
                          ? undefined
                          : { y: -3, borderColor: "#38bdf8", color: "#ffffff" }
                      }
                      className="cursor-default rounded-md border border-white/10 bg-white/[0.05] px-3 py-2 text-[12px] font-semibold text-slate-200 transition-colors duration-200 sm:text-[13px]"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}