// // //third aboutus 
// // "use client";

// // import Image from "next/image";
// // import { useEffect, useState } from "react";

// // const OurTeam = () => {
// //   const [selectedMember, setSelectedMember] = useState(null);

// //   const teamMembers = [
// //     {
// //       id: 1,
// //       name: "Syed Bilal Hashmi",
// //       position: "CEO",
// //       description: "Since 2018, Bawdicsoft has been the navigator for businesses in the digital age. We blend bold vision with practical software solutions to transform complex challenges into clear competitive advantages. Our purpose is to be the catalyst that turns our clients' potential into measurable progress.",
// //       image: "/assets/sir-bilal-pic.jpg"
// //     },
// //     {
// //       id: 2,
// //       name: "Muhammad Zubair",
// //       position: "Director",
// //       description: "We run a tight ship, leveraging streamlined processes and a lean team to deliver flawlessly executed technology. Our unwavering goal is to master the balance of 'perfection on a budget,' making high-quality, robust solutions accessible to every client, without exception. We are proving that excellence isn't about the size of the investment, but the intelligence of the execution.",
// //       image: "/assets/sir-zubair-ai.jpeg"
// //     }
// //   ];

// //   useEffect(() => {
// //     if (!selectedMember) return;

// //     const handleEscape = (event) => {
// //       if (event.key === "Escape") setSelectedMember(null);
// //     };

// //     document.body.style.overflow = "hidden";
// //     document.addEventListener("keydown", handleEscape);

// //     return () => {
// //       document.body.style.overflow = "";
// //       document.removeEventListener("keydown", handleEscape);
// //     };
// //   }, [selectedMember]);

// //   return (
// //     <>
// //     <section className="bg-[#0B1530] py-16 text-white sm:py-20 lg:py-24">
// //       <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
// //         <h2 className="text-[38px] font-extrabold tracking-[-0.04em] sm:text-[48px]">Leadership</h2>
// //         <div className="mt-8 grid gap-5 lg:grid-cols-2">
// //           {teamMembers.map((member) => (
// //             <article
// //               key={member.id}
// //               className="flex items-center gap-5 rounded-[18px] border border-white/10 bg-[#111C32] p-5 shadow-[0_10px_35px_rgba(15,23,42,.16)]"
// //             >
// //               <div className="relative h-20 w-20 flex-none overflow-hidden rounded-full bg-slate-100">
// //                 <Image
// //                   src={member.image}
// //                   alt={member.name}
// //                   fill
// //                   sizes="80px"
// //                   className="object-cover"
// //                 />
// //               </div>
// //               <div className="min-w-0">
// //                 <h3 className="text-[18px] font-bold text-white">{member.name}</h3>
// //                 <p className="mt-1 text-xs font-semibold text-sky-700">{member.position}</p>
// //                 <p className="mt-2 line-clamp-3 text-[13px] leading-5 text-slate-300">{member.description}</p>
// //                 <button
// //                   type="button"
// //                   onClick={() => setSelectedMember(member)}
// //                   className="mt-3 inline-flex items-center gap-1 text-[13px] font-bold text-sky-700 transition hover:text-blue-700"
// //                 >
// //                   Read more
// //                   <span aria-hidden="true">→</span>
// //                 </button>
// //               </div>
// //             </article>
// //           ))}
// //         </div>
// //       </div>
// //     </section>

// //     {selectedMember && (
// //       <div
// //         className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
// //         role="dialog"
// //         aria-modal="true"
// //         aria-label={`${selectedMember.name} details`}
// //         onMouseDown={(event) => {
// //           if (event.target === event.currentTarget) setSelectedMember(null);
// //         }}
// //       >
// //         <div className="relative w-full max-w-lg rounded-[20px] bg-white p-6 shadow-[0_24px_80px_rgba(15,23,42,.28)] sm:p-8">
// //           <button
// //             type="button"
// //             onClick={() => setSelectedMember(null)}
// //             className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-xl text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
// //             aria-label="Close"
// //           >
// //             ×
// //           </button>
// //           <div className="flex items-center gap-4 pr-10">
// //             <div className="relative h-16 w-16 flex-none overflow-hidden rounded-full">
// //               <Image
// //                 src={selectedMember.image}
// //                 alt={selectedMember.name}
// //                 fill
// //                 sizes="64px"
// //                 className="object-cover"
// //               />
// //             </div>
// //             <div>
// //               <h3 className="text-[22px] font-bold text-slate-950">{selectedMember.name}</h3>
// //               <p className="mt-1 text-sm font-semibold text-sky-700">{selectedMember.position}</p>
// //             </div>
// //           </div>
// //           <p className="mt-6 text-[15px] leading-7 text-slate-600">{selectedMember.description}</p>
// //         </div>
// //       </div>
// //     )}
// //     </>
// //   );
// // };

// // export default OurTeam;

// //third aboutus
// "use client";

// import Image from "next/image";
// import { useEffect, useState } from "react";

// const OurTeam = () => {
//   const [selectedMember, setSelectedMember] = useState(null);

//   const teamMembers = [
//     {
//       id: 1,
//       name: "Syed Bilal Hashmi",
//       position: "CEO",
//       description: "Since 2018, Bawdicsoft has been the navigator for businesses in the digital age. We blend bold vision with practical software solutions to transform complex challenges into clear competitive advantages. Our purpose is to be the catalyst that turns our clients' potential into measurable progress.",
//       image: "/assets/sir-bilal-pic.jpg"
//     },
//     {
//       id: 2,
//       name: "Muhammad Zubair",
//       position: "Director",
//       description: "We run a tight ship, leveraging streamlined processes and a lean team to deliver flawlessly executed technology. Our unwavering goal is to master the balance of 'perfection on a budget,' making high-quality, robust solutions accessible to every client, without exception. We are proving that excellence isn't about the size of the investment, but the intelligence of the execution.",
//       image: "/assets/sir-zubair-ai.jpeg"
//     }
//   ];

//   useEffect(() => {
//     if (!selectedMember) return;

//     const handleEscape = (event) => {
//       if (event.key === "Escape") setSelectedMember(null);
//     };

//     document.body.style.overflow = "hidden";
//     document.addEventListener("keydown", handleEscape);

//     return () => {
//       document.body.style.overflow = "";
//       document.removeEventListener("keydown", handleEscape);
//     };
//   }, [selectedMember]);

//   return (
//     <>
//       <section className="bg-[#0B1530] py-10 text-white sm:py-12 lg:py-14">
//         <div className="mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-10">
//           <h2 className="text-[26px] font-extrabold tracking-[-0.03em] sm:text-[32px]">
//             Leadership
//           </h2>
//           <span className="mt-2 block h-px w-14 bg-gradient-to-r from-sky-300 to-transparent" />

//           {/* Profile "spreads": photo on the left, details panel on the right */}
//           <div className="mt-6 flex flex-col gap-4 lg:gap-5">
//             {teamMembers.map((member, index) => (
//               <article
//                 key={member.id}
//                 className={`grid w-full overflow-hidden rounded-md border border-white/10 bg-[#112D4E] shadow-[0_12px_40px_rgba(0,0,0,.35)] md:h-[340px] md:grid-cols-[46%_54%] lg:w-[74%] ${index % 2 === 0 ? "lg:self-start" : "lg:self-end"}`}
//               >
//                 {/* Photo side */}
//                 <div className="relative h-[280px] md:h-full">
//                   <Image
//                     src={member.image}
//                     alt={member.name}
//                     fill
//                     sizes="(min-width: 1024px) 380px, 100vw"
//                     className="object-cover object-top grayscale transition duration-500 hover:grayscale-0"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-[#0B1530]/85 via-[#0B1530]/10 to-transparent" />

//                   {/* Info card (top-left) */}
//                   <div className="absolute left-3 top-3 w-[190px] rounded-sm border border-white/15 bg-[#0F2644]/70 px-3.5 py-3 backdrop-blur-md sm:w-[210px]">
//                     <h3 className="text-[13px] font-bold leading-tight text-white sm:text-[14px]">
//                       {member.name}
//                     </h3>
//                     <span className="mt-2 block h-px w-full bg-white/20" />
//                     <span className="mt-2 block h-1 w-8 bg-sky-300/80" />
//                   </div>

//                   {/* Large caption (bottom-left) */}
//                   <p className="absolute bottom-3 left-4 text-[32px] font-extrabold uppercase leading-none tracking-tight text-white sm:text-[40px]">
//                     {member.position}
//                   </p>
//                 </div>

//                 {/* Details panel */}
//                 <div className="flex min-w-0 flex-col justify-center bg-[#143B5E] p-5 sm:p-7">
//                   <h3 className="text-[15px] font-bold text-white">{member.name}</h3>
//                   <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-sky-200">
//                     {member.position}
//                   </p>
//                   <span className="mt-3 block h-px w-10 bg-white/25" />
//                   <p className="mt-3 line-clamp-[9] text-[13px] leading-[22px] text-slate-200">
//                     {member.description}
//                   </p>
//                   <button
//                     type="button"
//                     onClick={() => setSelectedMember(member)}
//                     className="mt-4 inline-flex w-fit items-center gap-1 text-[12px] font-bold text-sky-200 transition hover:text-white"
//                   >
//                     Read more
//                     <span aria-hidden="true">→</span>
//                   </button>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       {selectedMember && (
//         <div
//           className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1530]/80 p-4 backdrop-blur-sm"
//           role="dialog"
//           aria-modal="true"
//           aria-label={`${selectedMember.name} details`}
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) setSelectedMember(null);
//           }}
//         >
//           <div className="relative w-full max-w-md overflow-hidden rounded-lg border border-white/10 bg-[#0F2644] shadow-[0_24px_80px_rgba(0,0,0,.5)]">
//             <button
//               type="button"
//               onClick={() => setSelectedMember(null)}
//               className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#0B1530]/60 text-lg text-white transition hover:bg-[#143B5E]"
//               aria-label="Close"
//             >
//               ×
//             </button>

//             <div className="relative h-40 w-full">
//               <Image
//                 src={selectedMember.image}
//                 alt={selectedMember.name}
//                 fill
//                 sizes="448px"
//                 className="object-cover object-top grayscale"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-[#0F2644] via-[#0F2644]/30 to-transparent" />
//               <div className="absolute bottom-3 left-5 pr-12">
//                 <h3 className="text-[18px] font-bold text-white">{selectedMember.name}</h3>
//                 <p className="mt-0.5 text-[12px] font-semibold uppercase tracking-wider text-sky-200">
//                   {selectedMember.position}
//                 </p>
//               </div>
//             </div>

//             <p className="p-5 text-[13.5px] leading-6 text-slate-200 sm:p-6">
//               {selectedMember.description}
//             </p>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default OurTeam;

//third aboutus
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const OurTeam = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  const teamMembers = [
    {
      id: 1,
      name: "Syed Bilal Hashmi",
      position: "CEO",
      description: "Since 2018, Bawdicsoft has been the navigator for businesses in the digital age. We blend bold vision with practical software solutions to transform complex challenges into clear competitive advantages. Our purpose is to be the catalyst that turns our clients' potential into measurable progress.",
      image: "/assets/sir-bilal-pic.jpg"
    },
    {
      id: 2,
      name: "Muhammad Zubair",
      position: "Director",
      description: "We run a tight ship, leveraging streamlined processes and a lean team to deliver flawlessly executed technology. Our unwavering goal is to master the balance of 'perfection on a budget,' making high-quality, robust solutions accessible to every client, without exception. We are proving that excellence isn't about the size of the investment, but the intelligence of the execution.",
      image: "/assets/sir-zubair-ai.jpeg"
    }
  ];

  useEffect(() => {
    if (!selectedMember) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") setSelectedMember(null);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleEscape);
    };
  }, [selectedMember]);

  return (
    <>
      <section className="bg-[#0B1530] py-10 text-white sm:py-12 lg:py-14">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-10">
          <h2 className="text-[26px] font-extrabold tracking-[-0.03em] sm:text-[32px]">
            Leadership
          </h2>
          <span className="mt-2 block h-px w-14 bg-gradient-to-r from-sky-300 to-transparent" />

          {/* Profile "spreads": photo on the left, details panel on the right */}
          <div className="mt-6 flex flex-col gap-4 lg:gap-5">
            {teamMembers.map((member, index) => (
              <article
                key={member.id}
                className={`group grid w-full overflow-hidden rounded-md border border-white/10 bg-[#112D4E] shadow-[0_12px_40px_rgba(0,0,0,.35)] transition duration-300 hover:-translate-y-1 hover:border-sky-300/30 hover:shadow-[0_18px_50px_rgba(14,165,233,.18)] md:h-[340px] md:grid-cols-[46%_54%] lg:w-[74%] ${index % 2 === 0 ? "lg:self-start" : "lg:self-end"}`}
              >
                {/* Photo side (always black & white) */}
                <div className="relative h-[280px] overflow-hidden md:h-full">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(min-width: 1024px) 380px, 100vw"
                    className="object-cover object-top grayscale transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1530]/85 via-[#0B1530]/10 to-transparent" />

                  {/* Large caption (bottom-left) */}
                  <p className="absolute bottom-3 left-4 text-[32px] font-extrabold uppercase leading-none tracking-tight text-white sm:text-[40px]">
                    {member.position}
                  </p>
                </div>

                {/* Details panel */}
                <div className="flex min-w-0 flex-col justify-center bg-[#143B5E] p-5 sm:p-7">
                  <h3 className="text-[15px] font-bold text-white">{member.name}</h3>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-sky-200">
                    {member.position}
                  </p>
                  <span className="mt-3 block h-px w-10 bg-white/25" />
                  <p className="mt-3 line-clamp-[9] text-[13px] leading-[22px] text-slate-200">
                    {member.description}
                  </p>
                  {/* <button
                    type="button"
                    onClick={() => setSelectedMember(member)}
                    className="mt-4 inline-flex w-fit items-center gap-1 text-[12px] font-bold text-sky-200 transition hover:text-white"
                  >
                    Read more
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </button> */}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedMember && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1530]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedMember.name} details`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedMember(null);
          }}
        >
          <div className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-white/10 bg-[#0F2644] shadow-[0_30px_100px_rgba(0,0,0,.6)] md:grid-cols-[38%_62%] md:overflow-hidden">
            <button
              type="button"
              onClick={() => setSelectedMember(null)}
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#0B1530]/70 text-lg text-white transition hover:bg-[#143B5E]"
              aria-label="Close"
            >
              ×
            </button>

            {/* Photo: full portrait, black & white */}
            <div className="relative h-72 w-full md:h-auto md:min-h-[380px]">
              <Image
                src={selectedMember.image}
                alt={selectedMember.name}
                fill
                sizes="(min-width: 768px) 290px, 100vw"
                className="object-cover object-top grayscale"
              />
            </div>

            {/* Details */}
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <h3 className="pr-8 text-[22px] font-extrabold tracking-tight text-white sm:text-[26px]">
                {selectedMember.name}
              </h3>
              <p className="mt-1 text-[12px] font-semibold uppercase tracking-wider text-sky-200">
                {selectedMember.position}
              </p>
              <span className="mt-4 block h-[3px] w-14 bg-gradient-to-r from-sky-300 to-transparent" />
              <p className="mt-4 text-[14px] leading-7 text-slate-200 sm:text-[15px]">
                {selectedMember.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default OurTeam;