// "use client";

// import Image from "next/image";
// import { motion, useReducedMotion } from "framer-motion";
// import { ArrowDown } from "lucide-react";
// import HerSectionimg from "../../../public/images/contactus.jpg";

// const HeroSection = () => {
//   const reduceMotion = useReducedMotion();

//   return (
//     <section className="relative isolate overflow-hidden bg-[#0B1530] px-5 py-16 sm:px-8 sm:py-20 lg:min-h-[620px] lg:px-12 lg:py-24">
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(37,99,235,0.28),transparent_34%),linear-gradient(135deg,#0B1530_0%,#111C3D_58%,#0B1530_100%)]" />
//       <div className="absolute left-[-10%] top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border border-white/5" />
//       <div className="absolute left-[-5%] top-1/2 h-48 w-48 -translate-y-1/2 rounded-full border border-blue-400/10" />

//       <div className="relative mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
//         <motion.div
//           initial={reduceMotion ? false : { opacity: 0, y: 24 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.65, ease: [0.2, 0, 0, 1] }}
//           className="max-w-3xl"
//         >
//           <motion.h1
//             initial={reduceMotion ? false : { opacity: 0, y: 18 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.12, duration: 0.65, ease: [0.2, 0, 0, 1] }}
//             className="text-balance text-[36px] font-bold leading-[1.08] tracking-[-0.035em] text-white sm:text-[48px] lg:text-[62px]"
//           >
//             Join Our Team
//           </motion.h1>
//           <motion.p
//             initial={reduceMotion ? false : { opacity: 0, y: 18 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.2, duration: 0.65, ease: [0.2, 0, 0, 1] }}
//             className="mt-6 max-w-2xl text-[16px] leading-7 text-slate-300 sm:text-[18px] sm:leading-8"
//           >
//             At BawdicSoft, we believe in fostering a collaborative and inclusive
//             environment where creativity and innovation thrive. Our team is
//             composed of talented individuals who are driven to push boundaries
//             and deliver transformative solutions. Whether you’re a seasoned
//             professional or an emerging talent, we offer exciting opportunities
//             to grow, learn, and contribute to groundbreaking projects in AI,
//             blockchain, and digital development. Join us to shape the future of
//             technology and build a rewarding career.
//           </motion.p>
//           <motion.a
//             href="#careers-application"
//             initial={reduceMotion ? false : { opacity: 0, y: 16 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.28, duration: 0.55 }}
//             className="mt-8 inline-flex items-center gap-3 rounded-md bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#0369A1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93CCFF]"
//           >
//             Explore careers
//             <ArrowDown className="h-4 w-4" aria-hidden="true" />
//           </motion.a>
//         </motion.div>

//         <motion.div
//           initial={reduceMotion ? false : { opacity: 0, x: 24, scale: 0.98 }}
//           animate={{ opacity: 1, x: 0, scale: 1 }}
//           transition={{ delay: 0.16, duration: 0.7, ease: [0.2, 0, 0, 1] }}
//           className="relative"
//         >
//           <div className="absolute -inset-4 rounded-[28px] bg-blue-500/10 blur-2xl" />
//           <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#111C3D] p-2 shadow-[0_32px_80px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:-translate-y-1">
//             <Image
//               src={HerSectionimg}
//               alt="BawdicSoft team"
//               priority
//               className="h-[300px] w-full rounded-[18px] object-cover sm:h-[380px] lg:h-[430px]"
//             />
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import HerSectionimg from "../../../public/images/contactus.jpg";

const HeroSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#0B1530] px-5 py-12 sm:px-8 sm:py-14 lg:min-h-[520px] lg:px-12 lg:py-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(37,99,235,0.28),transparent_34%),linear-gradient(135deg,#0B1530_0%,#111C3D_58%,#0B1530_100%)]" />
      <div className="absolute left-[-10%] top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border border-white/5" />
      <div className="absolute left-[-5%] top-1/2 h-48 w-48 -translate-y-1/2 rounded-full border border-blue-400/10" />

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.2, 0, 0, 1] }}
          className="max-w-3xl"
        >
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.12,
              duration: 0.65,
              ease: [0.2, 0, 0, 1],
            }}
            className="text-balance text-[30px] font-bold leading-[1.08] tracking-[-0.035em] text-white sm:text-[40px] lg:text-[50px]"
          >
            Join Our Team
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.2,
              duration: 0.65,
              ease: [0.2, 0, 0, 1],
            }}
            className="mt-4 max-w-xl text-[15px] leading-6 text-slate-300 sm:text-[14px] sm:leading-7"
          >
            At BawdicSoft, we believe in fostering a collaborative and inclusive
            environment where creativity and innovation thrive. Our team is
            composed of talented individuals who are driven to push boundaries
            and deliver transformative solutions. Whether you’re a seasoned
            professional or an emerging talent, we offer exciting opportunities
            to grow, learn, and contribute to groundbreaking projects in AI,
            blockchain, and digital development. Join us to shape the future of
            technology and build a rewarding career.
          </motion.p>

          <motion.a
            href="#careers-application"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.55 }}
            className="mt-6 inline-flex items-center gap-2.5 rounded-md bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#0369A1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93CCFF]"
          >
            Explore careers
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </motion.a>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 24, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 0.16, duration: 0.7, ease: [0.2, 0, 0, 1] }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-[28px] bg-blue-500/10 blur-2xl" />

          <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#111C3D] p-2 shadow-[0_32px_80px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:-translate-y-1">
            <Image
              src={HerSectionimg}
              alt="BawdicSoft team"
              priority
              className="h-[260px] w-full rounded-[18px] object-cover grayscale sm:h-[320px] lg:h-[370px]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;