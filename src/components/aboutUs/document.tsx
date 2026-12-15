import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

interface documentsProps {}
const DocumtentsSectins: FC<documentsProps> = () => {
  return (
    // <div className="flex justify-center">
    //   <div className="py-16 md:py-24 px-5 md:px-16  flex flex-col gap-5 max-w-7xl">
    //     <p className="text-center text-gray-700 text-lg md:text-xl leading-7">
    //       We are a group of people with diversified experiences in tech gathered
    //       in one place with a will to leave an impact on the industry which is
    //       constantly transforming each day. Our motive is to provide services in
    //       emerging tech with ease of development process incorporating the
    //       mantra of Innovation, speed, automation, and security.
    //     </p>
    //     <p className="text-center text-gray-700 text-lg md:text-xl leading-7">
    //       We started our operations as freelancers, by understanding problems in
    //       the freelance world and the software industry we have created a
    //       business model where both of these factors are coped with from the
    //       client’s perspective and customer satisfaction is prioritized at the
    //       highest level. We are keen to implement blockchain applications
    //       parallel to the existing business logic of our customers.
    //     </p>
    //     <p className="text-center text-gray-700 text-lg md:text-xl leading-7">
    //       Our business model involved providing cost effective development with
    //       the customer's involvement in each step along the way. We keep our
    //       customers updated with what has been done in their project and also
    //       keep inquiring what more does the customer desire to make prompt
    //       changes wherever required.
    //     </p>
    //   </div>
    // </div>

    // new
    <section className="bg-[#111C32] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1240px]">
        <h2 className="max-w-[820px] text-[36px] font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-[48px] lg:text-[52px]">
          We Are Professional Software Service &amp; Development
        </h2>
        <p className="mt-6 max-w-[980px] text-[16px] leading-7 text-blue-50 sm:text-[18px] sm:leading-8">
          Founded with a vision to redefine technological excellence, BawdicSoft is a dynamic
          team of skilled professionals passionate about harnessing the power of technology to
          solve real-world challenges. Our expertise spans across Artificial Intelligence (AI),
          Blockchain, Web Applications, Mobile Applications, and WordPress Website Development,
          enabling us to provide holistic solutions tailored to your unique needs.
        </p>
      </div>
    </section>
  );
};
export default DocumtentsSectins;
