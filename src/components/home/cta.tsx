
// "use client";

// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { X, Mail, Calendar, Send, CheckCircle2, ArrowUpRight } from "lucide-react";
// import emailjs from "@emailjs/browser";
// import Image from "next/image";

// const Cta = () => {
//   const [showCalendlyForm, setShowCalendlyForm] = useState(false);
//   const [calendlyFormData, setCalendlyFormData] = useState({
//     name: "",
//     email: "",
//     reason: "Book My Free Call",
//   });
//   const [loading, setLoading] = useState(false);
//   const [submitted, setSubmitted] = useState(false);

//   const handleCalendlyClick = (e: React.MouseEvent) => {
//     e.preventDefault();
//     setShowCalendlyForm(true);
//     setSubmitted(false);
//   };

//   const handleCalendlySubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);

//     const templateParams = {
//       email: calendlyFormData.email,
//     };

//     emailjs
//       .send(
//         "service_2m771jj",
//         "template_1xw3gfl",
//         templateParams,
//         "z4o5tgemFmCOfORaC",
//       )
//       .then((response) => {
//         console.log("Email sent successfully!", response.status, response.text);
//       })
//       .catch((error) => {
//         console.error("EmailJS Exact Error:", JSON.stringify(error));
//       });

//     try {
//       const response = await fetch("/api/admin/leads", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           name: calendlyFormData.name || "Website Lead",
//           email: calendlyFormData.email,
//           service: calendlyFormData.reason,
//           source: "CTA Button - Book My Free Call",
//         }),
//       });

//       if (response.ok) {
//         setSubmitted(true);

//         setTimeout(() => {
//           setShowCalendlyForm(false);
//           setCalendlyFormData({
//             name: "",
//             email: "",
//             reason: "Book My Free Call",
//           });
//           setSubmitted(false);
//         }, 3000);
//       }
//     } catch (error) {
//       console.error("Error saving lead:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleWhatsAppClick = () => {
//     window.open("https://wa.me/+923178866631", "_blank");
//   };

//   return (
//     <section className="relative w-full overflow-hidden bg-[#0B1530] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">

//       {/* Background atmosphere */}
//       <div className="pointer-events-none absolute inset-0">
//         <div className="absolute left-[8%] top-[15%] h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />
//         <div className="absolute bottom-[-10%] right-[8%] h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />

//         {/* Subtle grid */}
//         <div
//           className="absolute inset-0 opacity-[0.035]"
//           style={{
//             backgroundImage:
//               "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)",
//             backgroundSize: "70px 70px",
//           }}
//         />
//       </div>

//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true, amount: 0.2 }}
//         transition={{ duration: 0.7, ease: "easeOut" }}
//         className="relative mx-auto max-w-[1280px]"
//       >
//         <div className="relative overflow-hidden rounded-[28px] border border-white/[0.10] bg-[#0D172C] shadow-[0_35px_100px_rgba(0,0,0,.35)]">

//           {/* Top accent */}
//           <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/70 to-transparent" />

//           {/* Decorative glow */}
//           <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-blue-500/[0.08] blur-[90px]" />
//           <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[350px] w-[350px] rounded-full bg-cyan-400/[0.06] blur-[100px]" />

//           <div className="relative grid lg:grid-cols-[1.25fr_.75fr]">

//             {/* LEFT */}
//             <div className="relative px-7 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">

//               {/* Eyebrow */}
//               {/* <div className="mb-7 flex items-center gap-3">
//                 <span className="relative flex h-2.5 w-2.5">
//                   <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-50" />
//                   <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-400" />
//                 </span>

//                 <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-blue-300">
//                   Start a conversation
//                 </span>
//               </div> */}

//               {/* Heading */}
//               <h2 className="max-w-[720px] text-[42px] font-extrabold leading-[0.98] tracking-[-0.045em] text-white sm:text-[58px] lg:text-[72px]">
//                 Have an idea?
//                 <br />
//                 <span className="bg-gradient-to-r from-white via-blue-100 to-blue-400 bg-clip-text text-transparent">
//                   Let&apos;s build it.
//                 </span>
//               </h2>

//               {/* Description */}
//               <p className="mt-7 max-w-[610px] text-[15px] leading-7 text-slate-300 sm:text-[17px]">
//                 Tell us what you&apos;re building, where you&apos;re stuck, or
//                 where you want to go next. You&apos;ll leave with a clearer
//                 scope, realistic budget, and honest next steps.
//               </p>

//               {/* Actions */}
//               <div className="mt-9 flex flex-col gap-3 sm:flex-row">

//                 <button
//                   onClick={handleCalendlyClick}
//                   className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-white px-7 text-sm font-bold text-[#0B1530] shadow-[0_12px_35px_rgba(255,255,255,.10)] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-[0_18px_40px_rgba(59,130,246,.18)]"
//                 >
//                   Book a consultation
//                   <ArrowUpRight
//                     className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//                   />
//                 </button>

//                 <button
//                   onClick={handleWhatsAppClick}
//                   className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-white/[0.16] bg-white/[0.03] px-7 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.08]"
//                 >
//                   WhatsApp us
//                   <ArrowUpRight
//                     className="h-4 w-4 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
//                   />
//                 </button>

//               </div>

//               {/* Trust line */}
//               <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-medium text-slate-500">
//                 <span>30-minute conversation</span>
//                 <span className="h-1 w-1 rounded-full bg-slate-600" />
//                 <span>No sales pitch</span>
//                 <span className="h-1 w-1 rounded-full bg-slate-600" />
//                 <span>Practical next steps</span>
//               </div>
//             </div>

//             {/* RIGHT */}
//             <div className="relative hidden min-h-[470px] border-l border-white/[0.08] lg:flex lg:items-center lg:justify-center">

//               {/* Vertical decorative line */}
//               <div className="absolute bottom-0 left-12 top-0 w-px bg-gradient-to-b from-transparent via-white/[0.07] to-transparent" />

//               <div className="relative flex flex-col items-center px-10 text-center">

//                 {/* Profile */}
//                 <motion.div
//                   whileHover={{ scale: 1.04 }}
//                   transition={{ duration: 0.3 }}
//                   className="relative mb-7"
//                 >
//                   <div className="absolute -inset-3 rounded-full border border-blue-400/10" />
//                   <div className="absolute -inset-6 rounded-full border border-blue-400/[0.04]" />

//                   <div className="relative h-28 w-28 overflow-hidden rounded-full border border-white/20 bg-[#16233D] shadow-[0_20px_50px_rgba(0,0,0,.35)]">
//                     <Image
//                       src="/assets/1702415303384.png"
//                       alt="Syed Bilal Hashmi"
//                       fill
//                       sizes="112px"
//                       className="object-cover object-[50%_35%]"
//                     />
//                   </div>

//                   {/* Online indicator */}
//                   <span className="absolute bottom-1 right-2 flex h-5 w-5 items-center justify-center rounded-full border-[3px] border-[#0D172C] bg-emerald-400">
//                     <span className="h-1.5 w-1.5 rounded-full bg-white" />
//                   </span>
//                 </motion.div>

//                 <p className="text-lg font-bold tracking-tight text-white">
//                   Syed Bilal Hashmi
//                 </p>

//                 <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-blue-300">
//                   Founder &amp; CEO
//                 </p>

//                 <p className="mt-5 max-w-[270px] text-sm leading-6 text-slate-400">
//                   A direct conversation about your product, your challenges,
//                   and what it actually takes to move forward.
//                 </p>

//                 {/* Availability */}
//                 <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/10 bg-emerald-400/[0.05] px-4 py-2">
//                   <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
//                   <span className="text-[11px] font-semibold text-emerald-300">
//                     Usually responds within one business day
//                   </span>
//                 </div>
//               </div>

//               {/* Corner label */}
//               <div className="absolute bottom-6 right-8 text-[9px] font-bold uppercase tracking-[0.25em] text-slate-600">
//                 BAWDICSOFT
//               </div>
//             </div>

//             {/* Mobile founder */}
//             <div className="border-t border-white/[0.08] px-7 py-7 sm:px-10 lg:hidden">
//               <div className="flex items-center gap-4">

//                 <div className="relative h-14 w-14 flex-none overflow-hidden rounded-full border border-white/20">
//                   <Image
//                     src="/assets/1702415303384.png"
//                     alt="Syed Bilal Hashmi"
//                     fill
//                     sizes="56px"
//                     className="object-cover object-[50%_35%]"
//                   />
//                 </div>

//                 <div>
//                   <p className="text-sm font-bold text-white">
//                     Talk with Syed Bilal Hashmi
//                   </p>

//                   <p className="mt-1 text-xs text-slate-400">
//                     Founder &amp; CEO · Usually responds within one business day
//                   </p>
//                 </div>

//               </div>
//             </div>
//           </div>
//         </div>
//       </motion.div>

//       {/* MODAL */}
//       <AnimatePresence>
//         {showCalendlyForm && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
//             onClick={() => setShowCalendlyForm(false)}
//           >
//             <motion.div
//               initial={{ scale: 0.94, opacity: 0, y: 24 }}
//               animate={{ scale: 1, opacity: 1, y: 0 }}
//               exit={{ scale: 0.94, opacity: 0, y: 24 }}
//               transition={{
//                 type: "spring",
//                 damping: 28,
//                 stiffness: 320,
//               }}
//               className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_30px_100px_rgba(0,0,0,.30)]"
//               onClick={(e) => e.stopPropagation()}
//             >
//               <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-sky-100/70 blur-3xl" />
//               <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-blue-100/60 blur-3xl" />

//               <button
//                 onClick={() => setShowCalendlyForm(false)}
//                 className="absolute right-4 top-4 z-20 rounded-full bg-slate-100 p-2 transition-all duration-200 hover:bg-slate-200"
//                 aria-label="Close"
//               >
//                 <X className="h-4 w-4 text-slate-500" />
//               </button>

//               <div className="relative p-7 sm:p-8">
//                 {!submitted ? (
//                   <>
//                     <div className="mb-5 flex justify-center">
//                       <div className="relative">
//                         <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 opacity-40 blur-md" />

//                         <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 shadow-lg">
//                           <Calendar className="h-7 w-7 text-white" />
//                         </div>
//                       </div>
//                     </div>

//                     <h2 className="text-center text-2xl font-bold tracking-tight text-gray-900">
//                       Schedule Your Free Call
//                     </h2>

//                     <p className="mx-auto mt-2 max-w-sm text-center text-sm leading-relaxed text-gray-500">
//                       Just a quick real conversation. No sales pitch, just
//                       clarity on your next step.
//                     </p>

//                     <form
//                       onSubmit={handleCalendlySubmit}
//                       className="mt-6 space-y-3"
//                     >
//                       <div className="relative">
//                         <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
//                           <Mail className="h-4 w-4 text-gray-400" />
//                         </div>

//                         <input
//                           type="email"
//                           placeholder="Your work email"
//                           required
//                           value={calendlyFormData.email}
//                           onChange={(e) =>
//                             setCalendlyFormData({
//                               ...calendlyFormData,
//                               email: e.target.value,
//                             })
//                           }
//                           className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-500/20"
//                         />
//                       </div>

//                       <button
//                         type="submit"
//                         disabled={loading}
//                         className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30 disabled:opacity-70"
//                       >
//                         {loading ? (
//                           <svg
//                             className="h-4 w-4 animate-spin"
//                             xmlns="http://www.w3.org/2000/svg"
//                             fill="none"
//                             viewBox="0 0 24 24"
//                           >
//                             <circle
//                               className="opacity-25"
//                               cx="12"
//                               cy="12"
//                               r="10"
//                               stroke="currentColor"
//                               strokeWidth="4"
//                             />
//                             <path
//                               className="opacity-75"
//                               fill="currentColor"
//                               d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                             />
//                           </svg>
//                         ) : (
//                           <>
//                             <Send className="h-4 w-4" />
//                             Confirm &amp; Proceed
//                           </>
//                         )}
//                       </button>
//                     </form>

//                     <div className="mt-5 border-t border-gray-100 pt-4 text-center">
//                       <p className="text-[11px] text-gray-400">
//                         Your details are safe. No spam, ever.
//                       </p>
//                     </div>
//                   </>
//                 ) : (
//                   <div className="py-4 text-center">
//                     <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-green-500 text-white shadow-lg shadow-emerald-500/25">
//                       <CheckCircle2 className="h-8 w-8" />
//                     </div>

//                     <h4 className="text-xl font-bold text-gray-900">
//                       Request Received!
//                     </h4>

//                     <p className="mt-2 text-sm text-gray-500">
//                       Thank you! We&apos;ve received your details. Our team
//                       will get back to you very soon.
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// };

// export default Cta;



"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Calendar, Send, CheckCircle2, ArrowUpRight } from "lucide-react";
import emailjs from "@emailjs/browser";
import Image from "next/image";

const Cta = () => {
  const [showCalendlyForm, setShowCalendlyForm] = useState(false);
  const [calendlyFormData, setCalendlyFormData] = useState({
    name: "",
    email: "",
    reason: "Book My Free Call",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCalendlyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowCalendlyForm(true);
    setSubmitted(false);
  };

  const handleCalendlySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const templateParams = {
      email: calendlyFormData.email,
    };

    emailjs
      .send(
        "service_2m771jj",
        "template_1xw3gfl",
        templateParams,
        "z4o5tgemFmCOfORaC",
      )
      .then((response) => {
        console.log("Email sent successfully!", response.status, response.text);
      })
      .catch((error) => {
        console.error("EmailJS Exact Error:", JSON.stringify(error));
      });

    try {
      const response = await fetch("/api/admin/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: calendlyFormData.name || "Website Lead",
          email: calendlyFormData.email,
          service: calendlyFormData.reason,
          source: "CTA Button - Book My Free Call",
        }),
      });

      if (response.ok) {
        setSubmitted(true);

        setTimeout(() => {
          setShowCalendlyForm(false);
          setCalendlyFormData({
            name: "",
            email: "",
            reason: "Book My Free Call",
          });
          setSubmitted(false);
        }, 3000);
      }
    } catch (error) {
      console.error("Error saving lead:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/+923178866631", "_blank");
  };

  return (
    <section className="w-full bg-[#0B1530] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#0D172C] shadow-[0_20px_60px_rgba(0,0,0,.28)]"
      >
        {/* Subtle background glow */}
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-blue-500/[0.10] blur-[80px]" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-cyan-400/[0.06] blur-[80px]" />

        {/* Subtle top line */}
        <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />

        <div className="relative grid items-center lg:grid-cols-[1.4fr_.6fr]">

          {/* LEFT */}
          <div className="px-7 py-9 sm:px-10 sm:py-11 lg:px-12 lg:py-12">

            {/* <div className="mb-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,.8)]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-300">
                Let&apos;s work together
              </span>
            </div> */}

            <h3 className="text-[30px] font-extrabold leading-tight tracking-[-0.035em] text-white sm:text-[38px] lg:text-[44px]">
              Have an idea?
              <span className="ml-2 text-blue-400">Let&apos;s build it.</span>
            </h3>

            <p className="mt-3 max-w-[600px] text-sm leading-6 text-slate-400 sm:text-[15px]">
              Book a free consultation and get clear next steps for your
              product, budget, and timeline.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">

              <button
                onClick={handleCalendlyClick}
                className="group inline-flex min-h-11 items-center justify-center rounded-lg bg-white px-6 text-sm font-bold text-[#0B1530] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Book a consultation
                <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                onClick={handleWhatsAppClick}
                className="group inline-flex min-h-11 items-center justify-center rounded-lg border border-white/[0.16] bg-white/[0.03] px-6 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.08]"
              >
                WhatsApp us
                <ArrowUpRight className="ml-2 h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </button>

            </div>
          </div>

          {/* RIGHT - FOUNDER */}
          <div className="hidden min-h-[250px] items-center justify-center border-l border-white/[0.08] lg:flex">
            <div className="flex items-center gap-4 px-8">

              <motion.div
                whileHover={{ scale: 1.04 }}
                className="relative h-[72px] w-[72px] flex-none overflow-hidden rounded-full border border-blue-300/20 shadow-[0_10px_30px_rgba(37,99,235,.20)]"
              >
                <Image
                  src="/assets/1702415303384.png"
                  alt="Syed Bilal Hashmi"
                  fill
                  sizes="72px"
                  className="object-cover object-[50%_35%]"
                />
              </motion.div>

              <div>
                <p className="text-sm font-bold text-white">
                  Syed Bilal Hashmi
                </p>

                <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-blue-300">
                  Founder &amp; CEO
                </p>

                <div className="mt-2 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span className="text-[10px] text-slate-400">
                    Usually responds within one business day
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* MOBILE FOUNDER */}
          <div className="border-t border-white/[0.08] px-7 py-5 lg:hidden">
            <div className="flex items-center gap-3">

              <div className="relative h-11 w-11 flex-none overflow-hidden rounded-full border border-blue-300/20">
                <Image
                  src="/assets/1702415303384.png"
                  alt="Syed Bilal Hashmi"
                  fill
                  sizes="44px"
                  className="object-cover object-[50%_35%]"
                />
              </div>

              <div>
                <p className="text-xs font-bold text-white">
                  Syed Bilal Hashmi
                </p>

                <p className="mt-0.5 text-[10px] text-slate-400">
                  Founder &amp; CEO
                </p>
              </div>

            </div>
          </div>
        </div>
      </motion.div>

      {/* MODAL */}
      <AnimatePresence>
        {showCalendlyForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
            onClick={() => setShowCalendlyForm(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 24 }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-sky-100/70 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-blue-100/60 blur-3xl" />

              <button
                onClick={() => setShowCalendlyForm(false)}
                className="absolute right-4 top-4 z-20 rounded-full bg-gray-100 p-2 transition-all duration-200 hover:bg-gray-200"
                aria-label="Close"
              >
                <X className="h-4 w-4 text-gray-500" />
              </button>

              <div className="relative p-7 sm:p-8">
                {!submitted ? (
                  <>
                    <div className="mb-5 flex justify-center">
                      <div className="relative">
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 opacity-40 blur-md" />

                        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 shadow-lg">
                          <Calendar className="h-7 w-7 text-white" />
                        </div>
                      </div>
                    </div>

                    <h2 className="text-center text-2xl font-bold tracking-tight text-gray-900">
                      Schedule Your Free Call
                    </h2>

                    <p className="mx-auto mt-2 max-w-sm text-center text-sm leading-relaxed text-gray-500">
                      Just a quick real talk. No sales pitch — pure clarity on
                      your next step.
                    </p>

                    <form
                      onSubmit={handleCalendlySubmit}
                      className="mt-6 space-y-3"
                    >
                      <div className="relative">
                        <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
                          <Mail className="h-4 w-4 text-gray-400" />
                        </div>

                        <input
                          type="email"
                          placeholder="Your work email"
                          required
                          value={calendlyFormData.email}
                          onChange={(e) =>
                            setCalendlyFormData({
                              ...calendlyFormData,
                              email: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-500/30"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30 disabled:opacity-70"
                      >
                        {loading ? (
                          <svg
                            className="h-4 w-4 animate-spin"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            Confirm &amp; Proceed
                          </>
                        )}
                      </button>
                    </form>

                    <div className="mt-5 border-t border-gray-100 pt-4 text-center">
                      <p className="text-[11px] text-gray-400">
                        Your details are safe. No spam, ever.
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="py-4 text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-green-500 text-white shadow-lg shadow-emerald-500/25">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>

                    <h4 className="text-xl font-bold text-gray-900">
                      Request Received!
                    </h4>

                    <p className="mt-2 text-sm text-gray-500">
                      Thank you! We&apos;ve received your details. Our team
                      will get back to you very soon.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Cta;
