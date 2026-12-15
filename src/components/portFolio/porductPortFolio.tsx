// import Image from "next/image";
// import React, { FC } from "react";

// // Ensure these paths match your actual public folder structure
// import webAppImg from "../../../public/images/portFolio/Web-Application-Development.png";
// import blockchainImg from "../../../public/images/portFolio/Block-Chain-Development.png";
// import defiImg from "../../../public/images/portFolio/DeFi-Development.png";
// import nftImg from "../../../public/images/portFolio/NFT-Development.png";
// import nftMarketImg from "../../../public/images/portFolio/NFT-Marketplace-Development.png";
// import cryptoExchangeImg from "../../../public/images/portFolio/Cryptocurrency-Exchange-Platforms.png";
// import tokenImg from "../../../public/images/portFolio/Token-Development.png";
// import web3Img from "../../../public/images/portFolio/web3-icon.png";


// interface ServiceItem {
//   title: string;
//   desc: string;
//   icon: any;
// }

// const services: ServiceItem[] = [
//   { title: "Web Application", desc: "Scalable, high-performance web apps.", icon: webAppImg },
//   { title: "Blockchain", desc: "Secure, decentralized ledger solutions.", icon: blockchainImg },
//   { title: "DeFi Development", desc: "Decentralized finance protocols & dApps.", icon: defiImg },
//   { title: "NFT Development", desc: "Custom NFT minting and integration.", icon: nftImg },
//   { title: "NFT Marketplace", desc: "End-to-end NFT trading platforms.", icon: nftMarketImg },
//   { title: "Crypto Exchange", desc: "Robust, secure digital asset trading.", icon: cryptoExchangeImg },
//   { title: "Token Development", desc: "ERC-20, BEP-20, and custom tokenomics.", icon: tokenImg },
//   { title: "Web3 Integration", desc: "Seamless wallet and dApp connectivity.", icon: web3Img },
// ];

// const ProductServices: FC = () => {
//   return (
//     <section className="border-t border-white/10 bg-[#0B1530] px-4 py-14 sm:px-6 sm:py-20 md:px-12 md:py-24">
//       <div className="mx-auto max-w-7xl">
//         <div className="mb-10 text-center sm:mb-16">
//           <h2 className="mb-3 text-3xl font-extrabold text-white sm:mb-4 sm:text-4xl md:text-5xl">
//             Our Expertise
//           </h2>
//           <p className="mx-auto max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
//             Enterprise-grade solutions built with security, scalability, and innovation at the core.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
//           {services.map((service, idx) => (
//             <div
//               key={idx}
//               className="group min-w-0 rounded-2xl border border-gray-800 bg-gray-900 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/50 hover:bg-gray-800/50 sm:p-6"
//             >
//               <div className="relative mb-4 h-14 w-14 sm:mb-6 sm:h-16 sm:w-16">
//                 <Image
//                   src={service.icon}
//                   alt={service.title}
//                   fill
//                   sizes="(max-width: 768px) 50px, 64px"
//                   className="object-contain filter brightness-0 invert opacity-70 group-hover:opacity-100 group-hover:brightness-100 transition-all duration-300"
//                 />
//               </div>
//               <h3 className="mb-2 break-words text-lg font-bold text-white transition-colors group-hover:text-sky-400 sm:text-xl">
//                 {service.title}
//               </h3>
//               <p className="text-gray-400 text-sm leading-relaxed">
//                 {service.desc}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ProductServices;


import Image from "next/image";
import React, { FC } from "react";

import webAppImg from "../../../public/images/portFolio/Web-Application-Development.png";
import blockchainImg from "../../../public/images/portFolio/Block-Chain-Development.png";
import defiImg from "../../../public/images/portFolio/DeFi-Development.png";
import nftImg from "../../../public/images/portFolio/NFT-Development.png";
import nftMarketImg from "../../../public/images/portFolio/NFT-Marketplace-Development.png";
import cryptoExchangeImg from "../../../public/images/portFolio/Cryptocurrency-Exchange-Platforms.png";
import tokenImg from "../../../public/images/portFolio/Token-Development.png";
import web3Img from "../../../public/images/portFolio/web3-icon.png";

interface ServiceItem {
  title: string;
  desc: string;
  icon: any;
}

const services: ServiceItem[] = [
  {
    title: "Web Application",
    desc: "Scalable, high-performance web apps.",
    icon: webAppImg,
  },
  {
    title: "Blockchain",
    desc: "Secure, decentralized ledger solutions.",
    icon: blockchainImg,
  },
  {
    title: "DeFi Development",
    desc: "Decentralized finance protocols & dApps.",
    icon: defiImg,
  },
  {
    title: "NFT Development",
    desc: "Custom NFT minting and integration.",
    icon: nftImg,
  },
  {
    title: "NFT Marketplace",
    desc: "End-to-end NFT trading platforms.",
    icon: nftMarketImg,
  },
  {
    title: "Crypto Exchange",
    desc: "Robust, secure digital asset trading.",
    icon: cryptoExchangeImg,
  },
  {
    title: "Token Development",
    desc: "ERC-20, BEP-20, and custom tokenomics.",
    icon: tokenImg,
  },
  {
    title: "Web3 Integration",
    desc: "Seamless wallet and dApp connectivity.",
    icon: web3Img,
  },
];

const ProductServices: FC = () => {
  return (
    <section className="border-t border-white/[0.06] bg-[#0B1530] px-4 py-12 sm:px-6 sm:py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          {/* <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.28em] text-sky-400">
            What We Build
          </p> */}

          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Our Expertise
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-xs leading-5 text-slate-400 sm:text-sm">
            Digital solutions engineered for performance, security, and scale.
          </p>
        </div>

        {/* Services */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-xl border border-sky-200/[0.08] bg-[#112D4E] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-sky-300/30 hover:shadow-[0_14px_35px_rgba(0,0,0,0.25)]"
            >
              {/* Subtle top glow */}
              <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-sky-400/[0.07] blur-2xl transition-all duration-500 group-hover:bg-sky-400/[0.14]" />

              {/* Icon */}
              <div className="relative mb-3 flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.08] bg-white p-2.5 transition-all duration-300 group-hover:border-sky-300/20 group-hover:bg-white">
                <Image
                  src={service.icon}
                  alt={service.title}
                  fill
                  sizes="44px"
                  className="object-contain p-2 opacity-80 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
                />
              </div>

              {/* Content */}
              <h3 className="mb-1.5 text-sm font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-sky-300 sm:text-[15px]">
                {service.title}
              </h3>

              <p className="text-[11px] leading-[1.45] text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
                {service.desc}
              </p>

              {/* Bottom accent */}
              <div className="mt-4 h-px w-0 bg-sky-400/60 transition-all duration-300 group-hover:w-8" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductServices;
