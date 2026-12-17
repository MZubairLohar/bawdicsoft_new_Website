// //contact us 
// "use client";

// import { motion, useReducedMotion } from "framer-motion";
// import { Briefcase, FileText, Users } from "lucide-react";
// import { useState } from "react";

// const RecruitmentSection = () => {
//   const reduceMotion = useReducedMotion();
//   const [activeStep, setActiveStep] = useState(0);
//   const steps = [
//     {
//       icon: FileText,
//       title: "Application",
//       text: "Submit your resume and a cover letter highlighting your skills and passion for technology. Our team reviews applications carefully to identify candidates who align with our vision and values.",
//     },
//     {
//       icon: Users,
//       title: "Interview",
//       text: "If shortlisted, you’ll participate in a series of interviews, including technical assessments and discussions with our team. This is your chance to showcase your expertise and learn more about BawdicSoft.",
//     },
//     {
//       icon: Briefcase,
//       title: "Onboarding",
//       text: "Once selected, our comprehensive onboarding process ensures you integrate seamlessly into our team. You’ll receive training, resources, and support to kickstart your journey with BawdicSoft.",
//     },
//   ];

//   return (
//     <section className="border-y border-white/10 bg-[#0B1530] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
//       <div className="mx-auto max-w-[1240px]">
//         <motion.div
//           initial={reduceMotion ? false : { opacity: 0, y: 18 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}
//           className="mx-auto max-w-3xl text-center"
//         >
//           <h2 className="text-balance text-[26px] font-bold leading-tight tracking-[-0.035em] sm:text-[36px]">
//             Our Recruitment Process
//           </h2>
//           <p className="mt-4 text-[16px] leading-7 text-slate-300">
//             We’ve designed a streamlined hiring process to ensure a smooth and
//             transparent experience for our candidates:
//           </p>
//         </motion.div>

//         <div className="relative mt-12 hidden md:block">
//           <div className="pointer-events-none absolute inset-x-[16.66%] top-[127px]">
//             <motion.div
//               className="h-[6px] rounded-full bg-[#112D4E]"
//               style={{ transformOrigin: "left" }}
//               initial={reduceMotion ? false : { scaleX: 0 }}
//               whileInView={reduceMotion ? undefined : { scaleX: 1 }}
//               viewport={{ once: true }}
//               transition={{ duration: 1, ease: "easeOut" }}
//             />
//             <div className="absolute inset-x-0 top-1/2 h-px bg-[#143B5E]" />
//             {!reduceMotion && (
//               <motion.span
//                 className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_white]"
//                 animate={{ left: ["0%", "100%"] }}
//                 transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
//               />
//             )}
//           </div>

//           <div className="relative grid grid-cols-3 gap-8">
//             {steps.map((step, index) => {
//               const Icon = step.icon;
//               const active = activeStep === index;
//               const up = index % 2 === 1;
//               return (
//                 <div key={step.title} className="flex flex-col items-center">
//                   <div className="flex h-[115px] items-end justify-center pb-2">
//                     {up && (
//                       <motion.div
//                         initial={reduceMotion ? false : { opacity: 0, y: 16 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true, amount: 0.4 }}
//                         className={`max-w-[260px] text-center transition-all duration-300 ${active ? "scale-[1.03]" : ""}`}
//                       >
//                         <div className={`mb-2 inline-flex items-center gap-2 rounded-full border px-2.5 py-1 ${active ? "border-white/40 bg-white/10 text-white" : "border-white/10 bg-white/[0.03] text-white/45"}`}>
//                           <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-white shadow-[0_0_8px_white]" : "bg-white/30"}`} />
//                           <span className="text-[9px] font-bold tracking-[0.16em]">STEP {String(index + 1).padStart(2, "0")}</span>
//                         </div>
//                         <h3 className={`text-[15px] font-bold leading-snug ${active ? "text-white" : "text-white/90"}`}>{step.title}</h3>
//                         <p className={`mt-1.5 text-[13px] leading-5 ${active ? "text-white/80" : "text-white/60"}`}>{step.text}</p>
//                       </motion.div>
//                     )}
//                   </div>

//                   <div className="flex h-[180px] items-center justify-center">
//                     <motion.button
//                       type="button"
//                       aria-label={`Select step ${index + 1}: ${step.title}`}
//                       aria-pressed={active}
//                       onClick={() => setActiveStep(index)}
//                       initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
//                       whileInView={{ opacity: 1, scale: 1 }}
//                       viewport={{ once: true, amount: 0.4 }}
//                       transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.12 }}
//                       whileHover={reduceMotion ? undefined : { scale: 1.08 }}
//                       whileTap={reduceMotion ? undefined : { scale: 0.96 }}
//                       className={`relative h-[100px] w-[100px] rounded-full outline-none transition-all duration-300 ${up ? "-translate-y-8" : "translate-y-8"} ${active ? "drop-shadow-[0_0_22px_rgba(255,255,255,0.3)]" : ""}`}
//                     >
//                       <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 h-full w-full">
//                         <circle cx="50" cy="50" r="47" fill="none" stroke={active ? "#195077" : "#143B5E"} strokeWidth={active ? "5" : "4"} />
//                         <circle cx="50" cy="50" r="47" fill="none" stroke="white" strokeWidth={active ? "6" : "5"} strokeLinecap="round" strokeDasharray={active ? "270 30" : "180 120"} />
//                       </svg>
//                       <div className={`absolute inset-[9%] flex items-center justify-center rounded-full text-white transition-all duration-300 ${active ? "bg-[#195077] ring-2 ring-white/70 shadow-[0_0_28px_rgba(25,80,119,0.65)]" : "bg-[#112D4E] ring-1 ring-[#143B5E] shadow-[0_12px_30px_rgba(0,0,0,.35)]"}`}>
//                         <Icon className="h-8 w-8" strokeWidth={1.6} aria-hidden="true" />
//                       </div>
//                       {active && <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-[#0B1530] bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]" />}
//                     </motion.button>
//                   </div>

//                   <div className="flex h-[115px] items-start justify-center pt-2">
//                     {!up && (
//                       <motion.div
//                         initial={reduceMotion ? false : { opacity: 0, y: 16 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true, amount: 0.4 }}
//                         className={`max-w-[260px] text-center transition-all duration-300 ${active ? "scale-[1.03]" : ""}`}
//                       >
//                         <div className={`mb-2 inline-flex items-center gap-2 rounded-full border px-2.5 py-1 ${active ? "border-white/40 bg-white/10 text-white" : "border-white/10 bg-white/[0.03] text-white/45"}`}>
//                           <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-white shadow-[0_0_8px_white]" : "bg-white/30"}`} />
//                           <span className="text-[9px] font-bold tracking-[0.16em]">STEP {String(index + 1).padStart(2, "0")}</span>
//                         </div>
//                         <h3 className={`text-[15px] font-bold leading-snug ${active ? "text-white" : "text-white/90"}`}>{step.title}</h3>
//                         <p className={`mt-1.5 text-[13px] leading-5 ${active ? "text-white/80" : "text-white/60"}`}>{step.text}</p>
//                       </motion.div>
//                     )}
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         <div className="relative mx-auto mt-8 max-w-[560px] md:hidden">
//           <motion.div
//             className="absolute bottom-0 left-[35px] top-0 w-[5px] rounded-full bg-[#112D4E]"
//             style={{ transformOrigin: "top" }}
//             initial={reduceMotion ? false : { scaleY: 0 }}
//             whileInView={{ scaleY: 1 }}
//             viewport={{ once: true }}
//             transition={{ duration: 1 }}
//           />
//           <ol className="relative flex flex-col gap-7">
//             {steps.map((step, index) => {
//               const Icon = step.icon;
//               const active = activeStep === index;
//               return (
//                 <motion.li
//                   key={step.title}
//                   className="flex items-center gap-4"
//                   initial={reduceMotion ? false : { opacity: 0, x: -15 }}
//                   whileInView={{ opacity: 1, x: 0 }}
//                   viewport={{ once: true, amount: 0.2 }}
//                   transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.08 }}
//                 >
//                   <motion.button
//                     type="button"
//                     onClick={() => setActiveStep(index)}
//                     aria-label={`Select step ${index + 1}: ${step.title}`}
//                     aria-pressed={active}
//                     className="relative h-[70px] w-[70px] shrink-0 rounded-full"
//                   >
//                     <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 h-full w-full">
//                       <circle cx="50" cy="50" r="47" fill="none" stroke={active ? "#195077" : "#143B5E"} strokeWidth="5" />
//                       <circle cx="50" cy="50" r="47" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" strokeDasharray={active ? "270 30" : "180 120"} />
//                     </svg>
//                     <div className={`absolute inset-[9%] flex items-center justify-center rounded-full text-white ${active ? "bg-[#195077]" : "bg-[#112D4E]"}`}>
//                       <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
//                     </div>
//                   </motion.button>
//                   <div className={`max-w-[210px] text-left transition-all duration-300 ${active ? "scale-[1.03]" : ""}`}>
//                     <div className={`mb-2 inline-flex items-center gap-2 rounded-full border px-2.5 py-1 ${active ? "border-white/40 bg-white/10 text-white" : "border-white/10 bg-white/[0.03] text-white/45"}`}>
//                       <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-white" : "bg-white/30"}`} />
//                       <span className="text-[9px] font-bold tracking-[0.16em]">STEP {String(index + 1).padStart(2, "0")}</span>
//                     </div>
//                     <h3 className="text-[15px] font-bold leading-snug text-white">{step.title}</h3>
//                     <p className="mt-1.5 text-[13px] leading-5 text-white/60">{step.text}</p>
//                   </div>
//                 </motion.li>
//               );
//             })}
//           </ol>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default RecruitmentSection;


"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, FileText, Users } from "lucide-react";
import { useState } from "react";

const RecruitmentSection = () => {
  const reduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      icon: FileText,
      title: "Application",
      text: "Submit your resume and a cover letter highlighting your skills and passion for technology. Our team reviews applications carefully to identify candidates who align with our vision and values.",
    },
    {
      icon: Users,
      title: "Interview",
      text: "If shortlisted, you’ll participate in a series of interviews, including technical assessments and discussions with our team. This is your chance to showcase your expertise and learn more about BawdicSoft.",
    },
    {
      icon: Briefcase,
      title: "Onboarding",
      text: "Once selected, our comprehensive onboarding process ensures you integrate seamlessly into our team. You’ll receive training, resources, and support to kickstart your journey with BawdicSoft.",
    },
  ];

  const startAngles = [-90, 20, 150];

  return (
    <section className="border-y border-white/10 bg-[#0B1530] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1240px]">
        {/* Header */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-balance text-[26px] font-bold leading-tight tracking-[-0.035em] sm:text-[36px]">
            Our Recruitment Process
          </h2>

          <p className="mt-4 text-[16px] leading-7 text-slate-300">
            We’ve designed a streamlined hiring process to ensure a smooth and
            transparent experience for our candidates:
          </p>
        </motion.div>

        {/* Desktop */}
        <div className="relative mt-14 hidden md:block">
          {/* Horizontal timeline */}
          <div className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-[50px] z-0">
            <motion.div
              className="h-[6px] rounded-full bg-[#112D4E]"
              style={{ transformOrigin: "left" }}
              initial={reduceMotion ? false : { scaleX: 0 }}
              whileInView={reduceMotion ? undefined : { scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
            />

            <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#143B5E]" />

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

          <div className="relative z-10 grid grid-cols-3 gap-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const active = activeStep === index;
              const start = startAngles[index];

              return (
                <div
                  key={step.title}
                  className="flex min-w-0 flex-col items-center"
                >
                  {/* Circle */}
                  <div className="relative z-20 flex h-[100px] w-full items-center justify-center">
                    <motion.button
                      type="button"
                      aria-label={`Select step ${index + 1}: ${step.title}`}
                      aria-pressed={active}
                      onClick={() => setActiveStep(index)}
                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, scale: 0.6 }
                      }
                      whileInView={
                        reduceMotion
                          ? undefined
                          : { opacity: 1, scale: 1 }
                      }
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.5,
                        delay: reduceMotion ? 0 : index * 0.12,
                        ease: "easeOut",
                      }}
                      whileHover={
                        reduceMotion ? undefined : { scale: 1.08 }
                      }
                      whileTap={
                        reduceMotion ? undefined : { scale: 0.96 }
                      }
                      className={`relative h-[100px] w-[100px] shrink-0 rounded-full outline-none transition-all duration-300 ${
                        active
                          ? "drop-shadow-[0_0_22px_rgba(255,255,255,0.3)]"
                          : ""
                      }`}
                    >
                      {/* Rotating outer ring */}
                      <motion.svg
                        viewBox="0 0 100 100"
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full"
                        style={{ rotate: start }}
                        animate={
                          reduceMotion
                            ? undefined
                            : { rotate: [start, start + 360] }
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
                          initial={
                            reduceMotion ? false : { pathLength: 0 }
                          }
                          whileInView={
                            reduceMotion
                              ? undefined
                              : {
                                  pathLength: active ? 0.85 : 0.55,
                                }
                          }
                          viewport={{ once: true }}
                          transition={{
                            duration: 1,
                            delay: reduceMotion ? 0 : 0.3 + index * 0.12,
                            ease: "easeOut",
                          }}
                          pathLength={
                            reduceMotion
                              ? active
                                ? 0.85
                                : 0.55
                              : undefined
                          }
                        />
                      </motion.svg>

                      {/* Inner circle */}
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
                          <Icon
                            className="h-full w-full"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                        </motion.div>
                      </div>
                    </motion.button>
                  </div>

                  {/* Content BELOW every circle */}
                  <motion.div
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, y: 16 }
                    }
                    whileInView={
                      reduceMotion
                        ? undefined
                        : { opacity: 1, y: 0 }
                    }
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.5,
                      delay: reduceMotion ? 0 : 0.2 + index * 0.12,
                      ease: "easeOut",
                    }}
                    className={`mt-8 w-full max-w-[280px] text-center transition-all duration-300 ${
                      active ? "scale-[1.03]" : ""
                    }`}
                  >
                    <div
                      className={`mb-2 inline-flex items-center gap-2 rounded-full border px-2.5 py-1 transition-all duration-300 ${
                        active
                          ? "border-white/40 bg-white/10 text-white shadow-[0_0_18px_rgba(255,255,255,0.12)]"
                          : "border-white/10 bg-white/[0.03] text-white/45"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                          active
                            ? "bg-white shadow-[0_0_8px_white]"
                            : "bg-white/30"
                        }`}
                      />

                      <span className="text-[9px] font-bold tracking-[0.16em]">
                        STEP {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3
                      className={`text-[15px] font-bold leading-snug transition-colors duration-300 ${
                        active ? "text-white" : "text-white/90"
                      }`}
                    >
                      {step.title}
                    </h3>

                    <p
                      className={`mt-2 text-[13px] leading-5 transition-colors duration-300 ${
                        active ? "text-white/80" : "text-white/60"
                      }`}
                    >
                      {step.text}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile */}
        <div className="relative mx-auto mt-10 max-w-[560px] md:hidden">
          {/* Vertical timeline */}
          <motion.div
            className="absolute bottom-0 left-[35px] top-0 z-0 w-[5px] rounded-full bg-[#112D4E]"
            style={{ transformOrigin: "top" }}
            initial={reduceMotion ? false : { scaleY: 0 }}
            whileInView={reduceMotion ? undefined : { scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          />

          <ol className="relative z-10 flex flex-col gap-9">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const active = activeStep === index;
              const start = startAngles[index];

              return (
                <motion.li
                  key={step.title}
                  className="flex items-start gap-4"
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
                  {/* Circle */}
                  <motion.button
                    type="button"
                    onClick={() => setActiveStep(index)}
                    aria-label={`Select step ${index + 1}: ${step.title}`}
                    aria-pressed={active}
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, scale: 0.6 }
                    }
                    whileInView={
                      reduceMotion
                        ? undefined
                        : { opacity: 1, scale: 1 }
                    }
                    viewport={{ once: true, amount: 0.4 }}
                    whileHover={
                      reduceMotion ? undefined : { scale: 1.08 }
                    }
                    whileTap={
                      reduceMotion ? undefined : { scale: 0.96 }
                    }
                    transition={{
                      duration: 0.5,
                      delay: reduceMotion ? 0 : index * 0.12,
                    }}
                    className={`relative z-20 h-[70px] w-[70px] shrink-0 rounded-full outline-none ${
                      active
                        ? "drop-shadow-[0_0_18px_rgba(255,255,255,0.25)]"
                        : ""
                    }`}
                  >
                    <motion.svg
                      viewBox="0 0 100 100"
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full"
                      style={{ rotate: start }}
                      animate={
                        reduceMotion
                          ? undefined
                          : { rotate: [start, start + 360] }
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
                        strokeWidth="5"
                      />

                      <motion.circle
                        cx="50"
                        cy="50"
                        r="47"
                        fill="none"
                        stroke="white"
                        strokeWidth="6"
                        strokeLinecap="round"
                        initial={
                          reduceMotion
                            ? false
                            : { pathLength: 0 }
                        }
                        whileInView={
                          reduceMotion
                            ? undefined
                            : {
                                pathLength: active ? 0.85 : 0.55,
                              }
                        }
                        viewport={{ once: true }}
                        transition={{
                          duration: 1,
                          delay: reduceMotion ? 0 : 0.3 + index * 0.12,
                          ease: "easeOut",
                        }}
                        pathLength={
                          reduceMotion
                            ? active
                              ? 0.85
                              : 0.55
                            : undefined
                        }
                      />
                    </motion.svg>

                    <div
                      className={`absolute inset-[9%] flex items-center justify-center rounded-full text-white transition-all duration-300 ${
                        active
                          ? "bg-[#195077] ring-2 ring-white/70 shadow-[0_0_24px_rgba(25,80,119,0.65)]"
                          : "bg-[#112D4E] ring-1 ring-[#143B5E]"
                      }`}
                    >
                      <motion.div
                        className="h-[38%] w-[38%]"
                        animate={
                          reduceMotion
                            ? undefined
                            : { y: [0, -3, 0] }
                        }
                        transition={{
                          duration: 3.6,
                          delay: index * 0.3,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <Icon
                          className="h-full w-full"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </motion.div>
                    </div>
                  </motion.button>

                  {/* Content */}
                  <div
                    className={`min-w-0 flex-1 pt-1 transition-all duration-300 ${
                      active ? "scale-[1.02]" : ""
                    }`}
                  >
                    <div
                      className={`mb-2 inline-flex items-center gap-2 rounded-full border px-2.5 py-1 transition-all duration-300 ${
                        active
                          ? "border-white/40 bg-white/10 text-white"
                          : "border-white/10 bg-white/[0.03] text-white/45"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          active ? "bg-white" : "bg-white/30"
                        }`}
                      />

                      <span className="text-[9px] font-bold tracking-[0.16em]">
                        STEP {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="text-[15px] font-bold leading-snug text-white">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-[13px] leading-5 text-white/60">
                      {step.text}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default RecruitmentSection;