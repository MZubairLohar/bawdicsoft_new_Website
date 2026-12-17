// "use client";

// import { FormEvent, useState } from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { Upload } from "lucide-react";

// const optionList = [
//   {
//     id: 1,
//     title: "MERN Stack Developer",
//     desc: "Develop full-stack applications, optimize performance, and ensure seamless user experiences.",
//     role: "Proficiency in JavaScript, React, Node.js, and MongoDB; experience with RESTful APIs.",
//   },
//   {
//     id: 2,
//     title: "Full Stack Developer",
//     desc: "Design and implement end-to-end solutions, integrate APIs, and ensure scalability.",
//     role: "Expertise in JavaScript, Python, or similar; familiarity with frameworks like Django or Angular.",
//   },
//   {
//     id: 3,
//     title: "Generative(AI) Developer",
//     desc: "Develop and deploy AI models, optimize algorithms, and integrate solutions into applications.",
//     role: "Strong knowledge of Python, TensorFlow, or PyTorch; experience with generative models like GANs or LLMs.",
//   },
//   {
//     id: 4,
//     title: "Python Developer",
//     desc: " Write clean, maintainable Python code; develop APIs and integrate with databases.",
//     role: "Proficiency in Python, Django, or Flask; experience with database management.",
//   },
//   {
//     id: 5,
//     title: "UI/UX Designer",
//     desc: " Create wireframes, prototypes, and high-fidelity designs; conduct user research.",
//     role: " Expertise in Figma, Adobe XD, or similar; strong understanding of user-centered design principles.",
//   },
//   {
//     id: 6,
//     title: "Block Chain Developer",
//     desc: " Develop and deploy smart contracts; integrate blockchain solutions with applications.",
//     role: " Experience with Solidity, Ethereum, or Hyperledger; knowledge of cryptographic principles.",
//   },
//   {
//     id: 7,
//     title: "WordPress Developer",
//     desc: " Customize WordPress themes and plugins; ensure website performance and security.",
//     role: " Proficiency in PHP, HTML, CSS, and JavaScript; experience with WordPress CMS.",
//   },
// ];

// const inputClass =
//   "w-full rounded-[10px] border border-white/10 bg-[#0B1530] px-4 py-3 text-[14px] text-white outline-none placeholder:text-slate-500 transition-colors duration-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#2563EB]/30";

// const FormSection = () => {
//   const reduceMotion = useReducedMotion();
//   const [fileName, setFileName] = useState("No file selected");

//   const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//   };

//   return (
//     <section
//       id="careers-application"
//       className="relative overflow-hidden bg-[#0B1530] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24"
//     >
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_25%,rgba(3,105,161,0.16),transparent_28%),radial-gradient(circle_at_85%_75%,rgba(37,99,235,0.12),transparent_30%)]" />
//       <div className="relative mx-auto max-w-[1240px]">
//         <motion.div
//           initial={reduceMotion ? false : { opacity: 0, y: 18 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{ duration: 0.55 }}
//           className="mx-auto max-w-3xl text-center"
//         >
//           <h2 className="text-balance text-[26px] font-bold leading-tight tracking-[-0.035em] sm:text-[36px]">
//             Join Our Team
//           </h2>
//           <p className="mt-4 text-[16px] leading-7 text-slate-300">
//             Explore our current openings and find the role that matches your
//             skills and passion:
//           </p>
//         </motion.div>

//         <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[0.88fr_1.12fr]">
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, x: -20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true, amount: 0.2 }}
//             transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}
//             className="rounded-[20px] border border-white/10 bg-[#111C3D] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.22)] sm:p-8"
//           >
//             <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
//               <label className="flex flex-col gap-2 text-sm font-semibold text-slate-200">
//                 Name
//                 <input type="text" placeholder="Name" className={inputClass} />
//               </label>

//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 <label className="flex flex-col gap-2 text-sm font-semibold text-slate-200">
//                   Phone Number
//                   <input type="tel" placeholder="Phone Number" className={inputClass} />
//                 </label>
//                 <label className="flex flex-col gap-2 text-sm font-semibold text-slate-200">
//                   Email
//                   <input type="email" placeholder="Email" className={inputClass} />
//                 </label>
//               </div>

//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 <label className="flex flex-col gap-2 text-sm font-semibold text-slate-200">
//                   Departments
//                   <select defaultValue="Select One" className={inputClass}>
//                     <option>Select One</option>
//                     <option>Engineering</option>
//                     <option>Quality Assurance</option>
//                     <option>Project Management</option>
//                     <option>Digital Marketing</option>
//                     <option>UI/UX designing</option>
//                     <option>Others</option>
//                   </select>
//                 </label>
//                 <label className="flex flex-col gap-2 text-sm font-semibold text-slate-200">
//                   Experience
//                   <select defaultValue="Experience" className={inputClass}>
//                     <option>Experience</option>
//                     <option>Less then 1 year</option>
//                     <option>1 year</option>
//                     <option>2 years</option>
//                     <option>3 years</option>
//                     <option>4 years</option>
//                     <option>More then 5 years</option>
//                   </select>
//                 </label>
//               </div>

//               <label className="flex flex-col gap-2 text-sm font-semibold text-slate-200">
//                 LinkedIn URL
//                 <input type="url" placeholder="LinkedIn URL" className={inputClass} />
//               </label>

//               <div className="flex flex-col gap-2">
//                 <span className="text-sm font-semibold text-slate-200">Resume</span>
//                 <label className="flex cursor-pointer items-center gap-3 rounded-[10px] border border-dashed border-white/15 bg-[#0B1530] px-4 py-3 transition-colors duration-200 hover:border-[#0284C7]">
//                   <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0369A1]">
//                     <Upload className="h-4 w-4" aria-hidden="true" />
//                   </span>
//                   <span className="min-w-0 truncate text-[13px] text-slate-300">
//                     {fileName}
//                   </span>
//                   <input
//                     type="file"
//                     className="sr-only"
//                     onChange={(event) =>
//                       setFileName(event.target.files?.[0]?.name || "No file selected")
//                     }
//                   />
//                 </label>
//               </div>

//               <motion.button
//                 whileHover={reduceMotion ? undefined : { y: -2 }}
//                 whileTap={reduceMotion ? undefined : { scale: 0.985 }}
//                 type="submit"
//                 className="mt-1 rounded-full bg-gradient-to-r from-[#0369A1] via-[#2563EB] to-[#0369A1] px-8 py-3.5 text-sm font-bold text-white shadow-[0_12px_32px_rgba(37,99,235,0.22)] transition-colors duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93CCFF]"
//               >
//                 Submit
//               </motion.button>
//             </form>
//           </motion.div>

//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, x: 20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true, amount: 0.2 }}
//             transition={{ delay: reduceMotion ? 0 : 0.08, duration: 0.55 }}
//             className="flex min-h-0 flex-col rounded-[20px] border border-white/10 bg-[#111C3D] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.22)] sm:p-8"
//           >
//             <h3 className="text-center text-[22px] font-bold text-[#93CCFF]">
//               Welcome to Bawdicsoft
//             </h3>
//             <div className="mt-5 max-h-[590px] space-y-4 overflow-y-auto pr-1">
//               {optionList.map((opt) => (
//                 <article
//                   key={opt.id}
//                   className="rounded-[16px] border border-white/10 bg-gradient-to-r from-[#0B1530] to-[#111C3D] p-5 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/50"
//                 >
//                   <h4 className="text-[17px] font-bold text-white">{opt.title}</h4>
//                   <p className="mt-2 text-[13px] leading-6 text-slate-300">
//                     <span className="font-bold text-slate-100">Responsibilities :</span>{" "}
//                     {opt.desc}
//                   </p>
//                   <p className="mt-1 text-[13px] leading-6 text-slate-300">
//                     <span className="font-bold text-slate-100">Requirements :</span>{" "}
//                     {opt.role}
//                   </p>
//                 </article>
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FormSection;



"use client";

import { FormEvent, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Upload } from "lucide-react";

const optionList = [
  {
    id: 1,
    title: "MERN Stack Developer",
    desc: "Develop full-stack applications, optimize performance, and ensure seamless user experiences.",
    role: "Proficiency in JavaScript, React, Node.js, and MongoDB; experience with RESTful APIs.",
  },
  {
    id: 2,
    title: "Full Stack Developer",
    desc: "Design and implement end-to-end solutions, integrate APIs, and ensure scalability.",
    role: "Expertise in JavaScript, Python, or similar; familiarity with frameworks like Django or Angular.",
  },
  {
    id: 3,
    title: "Generative(AI) Developer",
    desc: "Develop and deploy AI models, optimize algorithms, and integrate solutions into applications.",
    role: "Strong knowledge of Python, TensorFlow, or PyTorch; experience with generative models like GANs or LLMs.",
  },
  {
    id: 4,
    title: "Python Developer",
    desc: " Write clean, maintainable Python code; develop APIs and integrate with databases.",
    role: "Proficiency in Python, Django, or Flask; experience with database management.",
  },
  {
    id: 5,
    title: "UI/UX Designer",
    desc: " Create wireframes, prototypes, and high-fidelity designs; conduct user research.",
    role: " Expertise in Figma, Adobe XD, or similar; strong understanding of user-centered design principles.",
  },
  {
    id: 6,
    title: "Block Chain Developer",
    desc: " Develop and deploy smart contracts; integrate blockchain solutions with applications.",
    role: " Experience with Solidity, Ethereum, or Hyperledger; knowledge of cryptographic principles.",
  },
  {
    id: 7,
    title: "WordPress Developer",
    desc: " Customize WordPress themes and plugins; ensure website performance and security.",
    role: " Proficiency in PHP, HTML, CSS, and JavaScript; experience with WordPress CMS.",
  },
];

const inputClass =
  "w-full rounded-[10px] border border-white/10 bg-[#0B1530] px-3.5 py-2.5 text-[13px] text-white outline-none placeholder:text-slate-500 transition-colors duration-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#2563EB]/30";

const FormSection = () => {
  const reduceMotion = useReducedMotion();
  const [fileName, setFileName] = useState("No file selected");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <section
      id="careers-application"
      className="relative overflow-hidden bg-[#0B1530] px-5 py-12 text-white sm:px-8 sm:py-14 lg:px-12 lg:py-16"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_25%,rgba(3,105,161,0.16),transparent_28%),radial-gradient(circle_at_85%_75%,rgba(37,99,235,0.12),transparent_30%)]" />

      <div className="relative mx-auto max-w-[1240px]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-balance text-[23px] font-bold leading-tight tracking-[-0.035em] sm:text-[30px]">
            Join Our Team
          </h2>

          <p className="mt-3 text-[14px] leading-6 text-slate-300">
            Explore our current openings and find the role that matches your
            skills and passion:
          </p>
        </motion.div>

        <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-[0.88fr_1.12fr]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}
            className="rounded-[18px] border border-white/10 bg-[#111C3D] p-4 shadow-[0_24px_70px_rgba(0,0,0,0.22)] sm:p-6"
          >
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-slate-200">
                Name
                <input
                  type="text"
                  placeholder="Name"
                  className={inputClass}
                />
              </label>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-slate-200">
                  Phone Number
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className={inputClass}
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-slate-200">
                  Email
                  <input
                    type="email"
                    placeholder="Email"
                    className={inputClass}
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-slate-200">
                  Departments
                  <select
                    defaultValue="Select One"
                    className={inputClass}
                  >
                    <option>Select One</option>
                    <option>Engineering</option>
                    <option>Quality Assurance</option>
                    <option>Project Management</option>
                    <option>Digital Marketing</option>
                    <option>UI/UX designing</option>
                    <option>Others</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-slate-200">
                  Experience
                  <select
                    defaultValue="Experience"
                    className={inputClass}
                  >
                    <option>Experience</option>
                    <option>Less then 1 year</option>
                    <option>1 year</option>
                    <option>2 years</option>
                    <option>3 years</option>
                    <option>4 years</option>
                    <option>More then 5 years</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-slate-200">
                LinkedIn URL
                <input
                  type="url"
                  placeholder="LinkedIn URL"
                  className={inputClass}
                />
              </label>

              <div className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold text-slate-200">
                  Resume
                </span>

                <label className="flex cursor-pointer items-center gap-2.5 rounded-[10px] border border-dashed border-white/15 bg-[#0B1530] px-3.5 py-2.5 transition-colors duration-200 hover:border-[#0284C7]">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0369A1]">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>

                  <span className="min-w-0 truncate text-[12px] text-slate-300">
                    {fileName}
                  </span>

                  <input
                    type="file"
                    className="sr-only"
                    onChange={(event) =>
                      setFileName(
                        event.target.files?.[0]?.name || "No file selected"
                      )
                    }
                  />
                </label>
              </div>

              <motion.button
                whileHover={reduceMotion ? undefined : { y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                type="submit"
                className="mt-0.5 rounded-full bg-gradient-to-r from-[#0369A1] via-[#2563EB] to-[#0369A1] px-7 py-3 text-sm font-bold text-white shadow-[0_12px_32px_rgba(37,99,235,0.22)] transition-colors duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93CCFF]"
              >
                Submit
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              delay: reduceMotion ? 0 : 0.08,
              duration: 0.55,
            }}
            className="flex min-h-0 flex-col rounded-[18px] border border-white/10 bg-[#111C3D] p-4 shadow-[0_24px_70px_rgba(0,0,0,0.22)] sm:p-6"
          >
            <h3 className="text-center text-[19px] font-bold text-[#93CCFF]">
              Welcome to Bawdicsoft
            </h3>

            <div className="mt-4 max-h-[520px] space-y-3 overflow-y-auto pr-1">
              {optionList.map((opt) => (
                <article
                  key={opt.id}
                  className="rounded-[14px] border border-white/10 bg-gradient-to-r from-[#0B1530] to-[#111C3D] p-4 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/50"
                >
                  <h4 className="text-[15px] font-bold text-white">
                    {opt.title}
                  </h4>

                  <p className="mt-1.5 text-[12px] leading-5 text-slate-300">
                    <span className="font-bold text-slate-100">
                      Responsibilities :
                    </span>{" "}
                    {opt.desc}
                  </p>

                  <p className="mt-1 text-[12px] leading-5 text-slate-300">
                    <span className="font-bold text-slate-100">
                      Requirements :
                    </span>{" "}
                    {opt.role}
                  </p>
                </article>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FormSection;
