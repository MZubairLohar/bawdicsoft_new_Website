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
    // <div className="bg-sky-900 flex justify-center">
    //   <div className=" py-20 px-16 sm:px-16  max-w-7xl">
    //     <p className="text-white font-extrabold  text-2xl md:text-4xl text-center">
    //       Our Services
    //     </p>

    //     <div className="bg-sky-900 py-20 ">
    //       <div className="flex pt-5 justify-center sm:px-16  flex-wrap gap-32">
    //         <div className="flex flex-col justify-center items-center gap-5">
    //           <Image
    //             src={img6}
    //             alt=""
    //             width={200}
    //             height={200}
    //             className="md:w-24 md:h-24 h-32 w-32 rounded-full"
    //           />
    //           <p className="text-white font-bold text-lg text-center">
    //             Web Application
    //           </p>
    //         </div>
    //         <div className="flex flex-col justify-center items-center gap-5">
    //           <Image
    //             src={img1}
    //             alt=""
    //             width={200}
    //             height={200}
    //             className="md:w-24 md:h-24 h-32 w-32 rounded-full"
    //           />
    //           <p className="text-white font-bold text-lg  text-center">
    //             Blockchain
    //           </p>
    //         </div>
    //         <div className="flex flex-col justify-center items-center gap-5">
    //           <Image
    //             src={img3}
    //             alt=""
    //             width={200}
    //             height={200}
    //             className="md:w-24 md:h-24 h-32 w-32 rounded-full"
    //           />
    //           <p className="text-white font-bold text-lg text-center ">
    //             Token development
    //           </p>
    //         </div>
    //         <div className="flex flex-col justify-center items-center gap-5">
    //           <Image
    //             src={img5}
    //             alt=""
    //             width={200}
    //             height={200}
    //             className="md:w-24 md:h-24 h-32 w-32 rounded-full"
    //           />
    //           <p className="text-white font-bold text-lg text-center">DeFi</p>
    //         </div>
    //         <div className="flex flex-col justify-center items-center gap-5">
    //           <Image
    //             src={img2}
    //             alt=""
    //             width={200}
    //             height={200}
    //             className="md:w-24 md:h-24 h-32 w-32 rounded-full"
    //           />
    //           <p className="text-white font-bold text-lg text-center">
    //             NFT Marketplace
    //           </p>
    //         </div>
    //         <div className="flex flex-col justify-center items-center gap-5">
    //           <Image
    //             src={img4}
    //             width={200}
    //             height={200}
    //             alt=""
    //             className="md:w-24 md:h-24 h-32 w-32 rounded-full"
    //           />
    //           <p className="text-white font-bold text-lg text-center">
    //             Currency Exchange
    //           </p>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </div>
    <div className="bg-[#0B1530]">
      <section className="relative isolate overflow-hidden flex justify-center px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_20%,rgba(37,99,235,0.12),transparent_28%),radial-gradient(circle_at_88%_82%,rgba(14,165,233,0.08),transparent_30%)]" />
        <div className="mx-auto w-full max-w-[1240px]">
          <motion.h4
            {...reveal}
            className="relative text-[36px] font-extrabold leading-tight tracking-[-0.035em] sm:text-[48px]"
          >
            Get in touch with us.
          </motion.h4>-
          <motion.p
            {...reveal}
            transition={{ duration: 0.65, delay: reduceMotion ? 0 : 0.08, ease: [0.2, 0, 0, 1] }}
            className="relative mt-5 max-w-[820px] text-[16px] leading-7 text-slate-300"
          >
            Ready to transform your ideas into reality? Partner with BawdicSoft to leverage the power of AI, blockchain, web, and mobile technologies. Contact us today to discuss your project and take the first step toward a brighter, tech-driven future.
          </motion.p>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                href: "https://maps.google.com/?q=Karachi,Pakistan",
                title: "Head office",
                detail: "Karachi, Pakistan",
                external: true,
                icon: (
                  <svg className="h-6 w-6 text-white" aria-hidden="true" fill="none" viewBox="0 0 17 21">
                    <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
                      <path d="M8 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                      <path d="M13.8 12.938h-.01a7 7 0 1 0-11.465.144h-.016l.141.17c.1.128.2.252.3.372L8 20l5.13-6.248c.193-.209.373-.429.54-.66l.13-.154Z" />
                    </g>
                  </svg>
                ),
              },
              {
                href: "tel:+923178866631",
                title: "Call us",
                detail: "+92317-8866631",
                external: false,
                icon: (
                  <svg className="h-6 w-6 text-white" aria-hidden="true" fill="none" viewBox="0 0 18 18">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m16.344 12.168-1.4-1.4a1.98 1.98 0 0 0-2.8 0l-.7.7a1.98 1.98 0 0 1-2.8 0l-2.1-2.1a1.98 1.98 0 0 1 0-2.8l.7-.7a1.981 1.981 0 0 0 0-2.8l-1.4-1.4a1.828 1.828 0 0 0-2.8 0C-.638 5.323 1.1 9.542 4.78 13.22c3.68 3.678 7.9 5.418 11.564 1.752a1.828 1.828 0 0 0 0-2.804Z" />
                  </svg>
                ),
              },
              {
                href: "mailto:info@bawdicsoft.com",
                title: "Email us",
                detail: "info@bawdicsoft.com",
                external: false,
                icon: (
                  <svg className="h-6 w-6 text-white" aria-hidden="true" fill="none" viewBox="0 0 20 16">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 2-8.4 7.05a1 1 0 0 1-1.2 0L1 2m18 0a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1m18 0v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2" />
                  </svg>
                ),
              },
            ].map((card, index) => (
            <motion.a
              key={card.title}
              href={card.href}
              {...(card.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: reduceMotion ? 0 : 0.12 + index * 0.1,
                ease: [0.2, 0, 0, 1],
              }}
              whileHover={reduceMotion ? undefined : { y: -6 }}
              className="group relative flex items-center overflow-hidden rounded-[18px] border border-white/10 bg-[#111C32] p-5 shadow-[0_14px_40px_rgba(0,0,0,0.12)] transition-[border-color,box-shadow] duration-300 hover:border-blue-500/40 hover:shadow-[0_18px_45px_rgba(37,99,235,0.14)]"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="flex h-14 w-14 flex-none items-center justify-center rounded-full bg-blue-600 transition-all duration-300 group-hover:scale-105 group-hover:bg-[#2563EB] group-hover:shadow-[0_0_24px_rgba(37,99,235,0.42)]">
                {card.icon}
              </div>
              <div className="pl-4">
                <h2 className="text-lg font-bold text-white">{card.title}</h2>
                <p className="mt-1 text-sm leading-5 text-slate-300">{card.detail}</p>
              </div>
            </motion.a>
            ))}
          </div>
        </div>
    {/* sign up form */}
    {/* <div className="absolute -bottom-32 md:-bottom-24  shadow-2xl flex bg-white max-w-7xl mx-5 rounded-3xl py-5 md:py-16 flex-col px-5 md:px-32 justify-center gap-2 items-center">
   <h4 className="text-2xl  md:text-3xl font-semibold text-center">Sing Up for Our Newsletter.</h4>
   <p className="text-gray-800 text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, quas!</p>
   <form className="flex justify-center flex-wrap gap-2 items-center  md:gap-0  md:w-[700px] pt-4">
    <input  type="email" className="bg-sky-100 focus:outline-none focus:ring focus:border-sky-950  rounded-3xl p-4 py-4 md:basis-1/2" placeholder="Enter Your Email"/>
    <button type="submit" className="bg-sky-950 px-16 hover:bg-sky-700 py-4 md:basis-1/4 text-white font-semibold ml-5 rounded-3xl">Subscribe</button>
   </form>
    </div> */}
    </section>

    </div>
  );
};
export default OurSevices;

// const OurSevices: FC<ourSevicesProps> = () => {
//   return (

//     <div className='bg-sky-900 py-20  px-64 lg:px-64'>
//         <p className='text-white font-extrabold  text-3xl md:text-4xl text-center'>Our Services</p>

//     <div className='flex justify-center flex-wrap gap-32 pt-12'>
//         <div className='flex flex-col justify-center text-center items-center gap-5'>
//             <Image src="https://bawdicsoft.com/wp-content/uploads/2022/08/website-development-links-seo-webinar-cyberspace-concept.webp" alt='' width={20} height={20} className='md:w-24 md:h-24 h-40 w-40 rounded-full'/>
//             <p  className='text-white font-bold text-xl '>Web Application</p>
//         </div>
//         <div className='flex flex-col justify-center  text-center items-center gap-5'>
//             <Image src="https://bawdicsoft.com/wp-content/uploads/2022/08/2637112_370799-PBNAS5-71.webp" alt='' width={30} height={30} className='md:w-24 md:h-24 h-40 w-40 rounded-full'/>
//             <p  className='text-white font-bold text-xl '>Blockchain</p>
//         </div>
//         <div className='flex flex-col justify-center text-center items-center gap-5'>
//             <Image src="https://bawdicsoft.com/wp-content/uploads/2022/08/56jhryur6.webp" alt='' width={20} height={20} className='md:w-24 md:h-24 h-40 w-40 rounded-full'/>
//             <p  className='text-white font-bold text-xl'>Token development</p>
//         </div>
//         <div className='flex flex-col justify-center text-center items-center gap-5'>
//             <Image src="https://bawdicsoft.com/wp-content/uploads/2022/08/gdf345345-1536x1536.webp" alt='' width={20} height={20} className='md:w-24 md:h-24 h-40 w-40 rounded-full'/>
//             <p  className='text-white font-bold text-xl'>DeFi</p>
//         </div>
//         <div className='flex flex-col justify-center text-center items-center gap-5'>
//             <Image src="https://bawdicsoft.com/wp-content/uploads/2022/08/435247898-1536x1536.webp" alt='' width={20} height={20} className='md:w-24 md:h-24 h-40 w-40 rounded-full'/>
//             <p  className='text-white font-bold text-xl '>NFT Marketplace</p>
//         </div>
//         <div className='flex flex-col justify-center text-center items-center gap-5'>
//             <Image src="https://bawdicsoft.com/wp-content/uploads/2022/08/coins-paper-money-globe-white-statistic-form-background.webp" alt='' width={20} height={20} className='md:w-24 md:h-24 h-40 w-40 rounded-full'/>
//             <p  className='text-white font-bold text-xl '>Currency Exchange</p>

//     <div className='bg-sky-900 py-20 px:20 md:px-40'>
//         <p className='text-white font-extrabold text-2xl md:text-4xl text-center pb-10'>Our Services</p>

//     <div className='flex pt-5 justify-center sm:px-16 md:px-32 flex-wrap gap-32'>
//         <div className='flex flex-col justify-center items-center gap-5'>
//             <Image src="https://bawdicsoft.com/wp-content/uploads/2022/08/website-development-links-seo-webinar-cyberspace-concept.webp" alt='' width={20} height={20} className='md:w-24 md:h-24 h-32 w-32 rounded-full'/>
//             <p  className='text-white font-bold text-lg text-center'>Web Application</p>
//         </div>
//         <div className='flex flex-col justify-center items-center gap-5'>
//             <Image src="https://bawdicsoft.com/wp-content/uploads/2022/08/2637112_370799-PBNAS5-71.webp" alt='' width={20} height={20} className='md:w-24 md:h-24 h-32 w-32 rounded-full'/>
//             <p  className='text-white font-bold text-lg  text-center'>Blockchain</p>
//         </div>
//         <div className='flex flex-col justify-center items-center gap-5'>
//             <Image src="https://bawdicsoft.com/wp-content/uploads/2022/08/56jhryur6.webp" alt='' width={20} height={20} className='md:w-24 md:h-24 h-32 w-32 rounded-full'/>
//             <p  className='text-white font-bold text-lg text-center '>Token development</p>
//         </div>
//         <div className='flex flex-col justify-center items-center gap-5'>
//             <Image src="https://bawdicsoft.com/wp-content/uploads/2022/08/gdf345345-1024x1024.webp" alt='' width={20} height={20} className='md:w-24 md:h-24 h-32 w-32 rounded-full'/>
//             <p  className='text-white font-bold text-lg text-center'>DeFi</p>
//         </div>
//         <div className='flex flex-col justify-center items-center gap-5'>
//             <Image src="https://bawdicsoft.com/wp-content/uploads/2022/08/435247898-1024x1024.webp" alt='' width={20} height={20} className='md:w-24 md:h-24 h-32 w-32 rounded-full'/>
//             <p  className='text-white font-bold text-lg text-center'>NFT Marketplace</p>
//         </div>
//         <div className='flex flex-col justify-center items-center gap-5'>
//             <Image src="https://bawdicsoft.com/wp-content/uploads/2022/08/coins-paper-money-globe-white-statistic-form-background.webp" width={20} height={20} alt='' className='md:w-24 md:h-24 h-32 w-32 rounded-full'/>
//             <p  className='text-white font-bold text-lg text-center'>Currency Exchange</p>
//         </div>

//     </div>

//     </div>
//   );
// }

// export default OurSevices;
