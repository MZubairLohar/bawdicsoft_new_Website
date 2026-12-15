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

export default function TechnologySection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#0B1530] py-16 text-white sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_15%,rgba(14,165,233,.08),transparent_24%),radial-gradient(circle_at_5%_90%,rgba(37,99,235,.07),transparent_28%)]" />
      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
            Built with proven tools
          </p>
          <h2 className="text-[38px] font-extrabold leading-tight tracking-[-0.04em] sm:text-[48px] lg:text-[52px]">
            Our technology stack
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-8 border-t border-slate-700/60 pt-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {technologyGroups.map((group, groupIndex) => (
            <motion.article
              key={group.title}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: reduceMotion ? 0 : groupIndex * 0.08 }}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              className="min-w-0"
            >
              <h3 className="text-[15px] font-bold uppercase tracking-[0.04em] text-white">
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item, itemIndex) => (
                  <motion.span
                    key={item}
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
                    whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.28,
                      delay: reduceMotion ? 0 : groupIndex * 0.08 + itemIndex * 0.018,
                    }}
                    whileHover={reduceMotion ? undefined : { y: -3, borderColor: "#2563eb", color: "#1d4ed8" }}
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
    </section>
  );
}
