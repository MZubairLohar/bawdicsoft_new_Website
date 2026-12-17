// //second aboutus 
// import Image from "next/image";
// import Link from "next/link";
// import { FC } from "react";

// interface documentsProps {}
// const DocumtentsSectins: FC<documentsProps> = () => {
//   return (
//      // new
//     <section className="bg-[#111C32] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
//       <div className="mx-auto max-w-[1240px]">
//         <h2 className="max-w-[820px] text-[36px] font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-[48px] lg:text-[52px]">
//           We Are Professional Software Service &amp; Development
//         </h2>
//         <p className="mt-6 max-w-[980px] text-[16px] leading-7 text-blue-50 sm:text-[18px] sm:leading-8">
//           Founded with a vision to redefine technological excellence, BawdicSoft is a dynamic
//           team of skilled professionals passionate about harnessing the power of technology to
//           solve real-world challenges. Our expertise spans across Artificial Intelligence (AI),
//           Blockchain, Web Applications, Mobile Applications, and WordPress Website Development,
//           enabling us to provide holistic solutions tailored to your unique needs.
//         </p>
//       </div>
//     </section>
//   );
// };
// export default DocumtentsSectins;

//second aboutus 
import { FC } from "react";

interface documentsProps {}
const DocumtentsSectins: FC<documentsProps> = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#0F2644] px-5 py-12 text-center text-white sm:px-8 sm:py-14 lg:px-12 lg:py-16">
      {/* Background: soft glows + dark shade */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_50%_0%,rgba(14,165,233,0.16),transparent_55%),linear-gradient(180deg,#0F2644_0%,#0B1530_100%)]"
      />

      {/* Subtle grid pattern, faded toward the edges */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      {/* Decorative concentric rings (echo the hero section) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 hidden -translate-x-1/2 -translate-y-1/2 md:block"
      >
        <div className="absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
        <div className="absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]" />
        <div className="absolute left-1/2 top-1/2 h-[840px] w-[840px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04]" />
      </div>

      <div className="mx-auto flex max-w-[860px] flex-col items-center">
        {/* Accent mark */}
        <span
          aria-hidden="true"
          className="mb-5 flex items-center gap-2"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-sky-300" />
          <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-sky-300" />
        </span>

        <h2 className="max-w-[720px] text-[26px] font-extrabold leading-[1.15] tracking-[-0.03em] sm:text-[32px] lg:text-[38px]">
          We Are Professional{" "}
          <span className="bg-gradient-to-r from-sky-200 to-sky-400 bg-clip-text text-transparent">
            Software Service &amp; Development
          </span>
        </h2>

        <span
          aria-hidden="true"
          className="mt-5 block h-[3px] w-14 rounded-full bg-gradient-to-r from-sky-300 to-sky-500"
        />

        {/* Text panel */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#0B1530]/55 px-5 py-5 shadow-[0_16px_50px_rgba(0,0,0,0.3)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-sky-300/30 hover:shadow-[0_20px_60px_rgba(14,165,233,0.15)] sm:px-8 sm:py-6">
          <p className="text-[14px] leading-7 text-slate-200 sm:text-[15px] sm:leading-8">
            Founded with a vision to redefine technological excellence,{" "}
            <span className="font-semibold text-sky-200">BawdicSoft</span> is a dynamic
            team of skilled professionals passionate about harnessing the power of technology to
            solve real-world challenges. Our expertise spans across Artificial Intelligence (AI),
            Blockchain, Web Applications, Mobile Applications, and WordPress Website Development,
            enabling us to provide holistic solutions tailored to your unique needs.
          </p>
        </div>
      </div>
    </section>
  );
};
export default DocumtentsSectins;