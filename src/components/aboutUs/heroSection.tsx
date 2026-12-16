//About Us
import React, { FC, ReactNode, MouseEvent } from "react";
import HerSectionimg from "../../../public/images/aboutImages/aboutusHerosectionImg.jpg";
import { StaticImageData } from "next/image";
interface HeroSectionProps {}
type heroImg = {
  img: StaticImageData;
};
const data: heroImg = { img: HerSectionimg };
const HeroSection: FC<HeroSectionProps> = () => {
  return (
    // <section
    //   className=" bg-center bg-cover bg-no-repeat  bg-gray-400 bg-blend-multiply"
    //   style={{
    //     backgroundImage: `url(${data.img.src})`,
    //     height: "calc(100vh - 48px)",
    //   }}
    // >
    //   <div className="px-4 mx-auto   text-center pt-44 md:py-56">
    //     <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none text-white md:text-5xl lg:text-6xl -ml-30">
    //       Who We Are​
    //     </h1>
    //     <p className="mb-8 text-lg font-normal text-gray-300 lg:text-xl sm:px-16 lg:px-48">
    //       We have a strong belief in technology's potential, and a greater
    //       belief in human potential
    //     </p>
    //   </div>
    // </section>
    <section className="bg-[#0B1530] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-[1240px] items-end gap-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-16">
        <div>
          <p className="mb-5 text-xs font-bold text-sky-700">About BawdicSoft</p>
          <h1 className="max-w-[760px] text-[42px] font-extrabold leading-[1.04] tracking-[-0.04em] sm:text-[56px] lg:text-[64px]">
            Welcome to BawdicSoft
          </h1>
          <p className="mt-7 max-w-[620px] text-[16px] leading-7 text-white sm:text-[18px] sm:leading-8">
            Welcome to BawdicSoft, a trailblazing technology company dedicated to
            delivering innovative and transformative digital solutions. At
            BawdicSoft, we specialize in a wide array of cutting-edge services,
            empowering businesses and individuals to thrive in the digital age.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3 lg:border-l lg:border-slate-200 lg:pl-10">
          <div>
            <p className="text-[24px] font-extrabold text-sky-600">2018</p>
            <p className="mt-2 text-[13px] leading-5 text-slate-300">Founded in Karachi, Pakistan, as a software development studio.</p>
          </div>
          <div>
            <p className="text-[24px] font-extrabold text-sky-600">22+</p>
            <p className="mt-2 text-[13px] leading-5 text-slate-300">Professionals building AI, blockchain and SaaS products.</p>
          </div>
          <div>
            <p className="text-[24px] font-extrabold text-sky-600">ISO</p>
            <p className="mt-2 text-[13px] leading-5 text-slate-300">ISO 27001 certified, with an NDA on every project.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
