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
    <section className="bg-[#0B1530] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <h2 className="text-[38px] font-extrabold tracking-[-0.04em] sm:text-[48px]">Leadership</h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {teamMembers.map((member) => (
            <article
              key={member.id}
              className="flex items-center gap-5 rounded-[18px] border border-white/10 bg-[#111C32] p-5 shadow-[0_10px_35px_rgba(15,23,42,.16)]"
            >
              <div className="relative h-20 w-20 flex-none overflow-hidden rounded-full bg-slate-100">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-[18px] font-bold text-white">{member.name}</h3>
                <p className="mt-1 text-xs font-semibold text-sky-700">{member.position}</p>
                <p className="mt-2 line-clamp-3 text-[13px] leading-5 text-slate-300">{member.description}</p>
                <button
                  type="button"
                  onClick={() => setSelectedMember(member)}
                  className="mt-3 inline-flex items-center gap-1 text-[13px] font-bold text-sky-700 transition hover:text-blue-700"
                >
                  Read more
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    {selectedMember && (
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-label={`${selectedMember.name} details`}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedMember(null);
        }}
      >
        <div className="relative w-full max-w-lg rounded-[20px] bg-white p-6 shadow-[0_24px_80px_rgba(15,23,42,.28)] sm:p-8">
          <button
            type="button"
            onClick={() => setSelectedMember(null)}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-xl text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
            aria-label="Close"
          >
            ×
          </button>
          <div className="flex items-center gap-4 pr-10">
            <div className="relative h-16 w-16 flex-none overflow-hidden rounded-full">
              <Image
                src={selectedMember.image}
                alt={selectedMember.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div>
              <h3 className="text-[22px] font-bold text-slate-950">{selectedMember.name}</h3>
              <p className="mt-1 text-sm font-semibold text-sky-700">{selectedMember.position}</p>
            </div>
          </div>
          <p className="mt-6 text-[15px] leading-7 text-slate-600">{selectedMember.description}</p>
        </div>
      </div>
    )}
    </>
  );
};

export default OurTeam;