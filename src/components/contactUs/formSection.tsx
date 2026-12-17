// //Contact form 
// "use client";
// import { FC, useRef, useState } from "react";
// import { FaWhatsapp, FaLinkedin } from "react-icons/fa6";
// import { MdFacebook } from "react-icons/md";
// import { GrTwitter } from "react-icons/gr";
// import Link from "next/link";
// import axios from "axios";

// const FormSection: FC = () => {
//   const firstNameRef = useRef<HTMLInputElement>(null);
//   const lastNameRef = useRef<HTMLInputElement>(null);
//   const emailRef = useRef<HTMLInputElement>(null);
//   const phoneRef = useRef<HTMLInputElement>(null);
//   const subjectRef = useRef<HTMLInputElement>(null);
//   const messageRef = useRef<HTMLTextAreaElement>(null);

//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const submitHandler = async (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();

//     if (
//       firstNameRef.current &&
//       lastNameRef.current &&
//       emailRef.current &&
//       phoneRef.current &&
//       subjectRef.current &&
//       messageRef.current
//     ) {
//       setIsSubmitting(true);

//       const formData = {
//         name: `${firstNameRef.current.value} ${lastNameRef.current.value}`,
//         email: emailRef.current.value,
//         phone: phoneRef.current.value,
//         service: subjectRef.current.value,
//         message: messageRef.current.value,
//       };

//       try {
//         const response = await axios.post("/api/admin/leads", formData);

//         if (response.data.success) {
//           alert("Message sent successfully! We'll get back to you soon.");
//           firstNameRef.current.value = "";
//           lastNameRef.current.value = "";
//           emailRef.current.value = "";
//           phoneRef.current.value = "";
//           subjectRef.current.value = "";
//           messageRef.current.value = "";
//         } else {
//           alert("Failed to send message. Please try again.");
//         }
//       } catch (error) {
//         console.error("Error submitting form:", error);
//         alert("Something went wrong. Please try again later.");
//       } finally {
//         setIsSubmitting(false);
//       }
//     } else {
//       console.error("️ Refs missing");
//       alert("Please fill in all required fields.");
//     }
//   };

//   return (
//     <section className="w-full bg-[#0B1530] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
//       <div className="mx-auto grid max-w-[1240px] overflow-hidden rounded-[22px] border border-white/10 bg-[#111C32] shadow-[0_24px_70px_rgba(2,6,23,.24)] lg:grid-cols-[1fr_.62fr]">
//         <div className="p-6 sm:p-8 lg:p-12">
//           <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-blue-400">Form contact</p>
//           <h3 className="text-[36px] font-extrabold leading-tight tracking-[-0.035em] sm:text-[46px]">Let's talk to us</h3>

//           <form onSubmit={submitHandler} className="mt-8 flex flex-col gap-4">
//             <div className="grid md:grid-cols-2 gap-2">
//               <input
//                 ref={firstNameRef}
//                 placeholder="First Name"
//                 className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
//               />
//               <input
//                 ref={lastNameRef}
//                 placeholder="Last Name"
//                 className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
//               />
//             </div>

//             <div className="grid md:grid-cols-2 gap-2">
//               <input
//                 ref={phoneRef}
//                 placeholder="Phone Number"
//                 className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
//               />
//               <input
//                 ref={emailRef}
//                 type="email"
//                 placeholder="Email"
//                 className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
//               />
//             </div>

//             <input
//               ref={subjectRef}
//               placeholder="Subject"
//               className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
//             />
//             <textarea
//               ref={messageRef}
//               placeholder="Message"
//               rows={5}
//               className="resize-none rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
//             />

//             <button
//               type="submit"
//               disabled={isSubmitting}
//               className="mt-2 inline-flex min-h-12 items-center justify-center rounded-xl bg-blue-600 px-7 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               {isSubmitting ? "Sending..." : "Send message"}
//             </button>
//           </form>
//         </div>

//         <aside className="border-t border-white/10 bg-[radial-gradient(circle_at_80%_10%,rgba(37,99,235,.18),transparent_35%)] p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-12">
//           <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-blue-400">Social media</p>
//           <h4 className="text-[30px] font-extrabold leading-tight">Connect with us</h4>
//           <p className="mt-5 text-[15px] leading-7 text-slate-300">
//             Stay connected with Bawdicsoft for the latest updates, insights, and
//             innovations in technology. Follow us on social media to join our
//             community and see how we're shaping the future with cutting-edge
//             solutions in AI, Blockchain, and more.
//           </p>
//           <div className="mt-8 grid grid-cols-2 gap-3">
//             <Link
//               href="https://wa.me/+923178866631"
//               target="_blank"
//               className="flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] text-sm font-bold transition hover:-translate-y-0.5 hover:border-blue-400/40 hover:bg-blue-600"
//             >
//               <FaWhatsapp className="text-lg" /> WhatsApp
//             </Link>
//             <Link
//               href="https://www.linkedin.com/company/bawdicsoft"
//               target="_blank"
//               className="flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] text-sm font-bold transition hover:-translate-y-0.5 hover:border-blue-400/40 hover:bg-blue-600"
//             >
//               <FaLinkedin className="text-lg" /> LinkedIn
//             </Link>
//             <Link
//               href="https://twitter.com/BawdicSoft"
//               target="_blank"
//               className="flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] text-sm font-bold transition hover:-translate-y-0.5 hover:border-blue-400/40 hover:bg-blue-600"
//             >
//               <GrTwitter className="text-lg" /> Twitter
//             </Link>
//             <Link
//               href="https://www.facebook.com/BawdicSoftPvtLtd"
//               target="_blank"
//               className="flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] text-sm font-bold transition hover:-translate-y-0.5 hover:border-blue-400/40 hover:bg-blue-600"
//             >
//               <MdFacebook className="text-lg" /> Facebook
//             </Link>
//           </div>
//         </aside>
//       </div>
//     </section>
//   );
// };

// export default FormSection;


"use client";

import { FC, useRef, useState } from "react";
import { FaWhatsapp, FaLinkedin } from "react-icons/fa6";
import { MdFacebook } from "react-icons/md";
import { GrTwitter } from "react-icons/gr";
import Link from "next/link";
import Image from "next/image";
import axios from "axios";

const FormSection: FC = () => {
  const firstNameRef = useRef<HTMLInputElement>(null);
  const lastNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitHandler = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      firstNameRef.current &&
      lastNameRef.current &&
      emailRef.current &&
      phoneRef.current &&
      subjectRef.current &&
      messageRef.current
    ) {
      setIsSubmitting(true);

      const formData = {
        name: `${firstNameRef.current.value} ${lastNameRef.current.value}`,
        email: emailRef.current.value,
        phone: phoneRef.current.value,
        service: subjectRef.current.value,
        message: messageRef.current.value,
      };

      try {
        const response = await axios.post("/api/admin/leads", formData);

        if (response.data.success) {
          alert("Message sent successfully! We'll get back to you soon.");

          firstNameRef.current.value = "";
          lastNameRef.current.value = "";
          emailRef.current.value = "";
          phoneRef.current.value = "";
          subjectRef.current.value = "";
          messageRef.current.value = "";
        } else {
          alert("Failed to send message. Please try again.");
        }
      } catch (error) {
        console.error("Error submitting form:", error);
        alert("Something went wrong. Please try again later.");
      } finally {
        setIsSubmitting(false);
      }
    } else {
      console.error("Refs missing");
      alert("Please fill in all required fields.");
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#0B1530] px-5 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 top-10 h-[320px] w-[320px] rounded-full bg-[#143B5E]/30 blur-[110px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[320px] w-[320px] rounded-full bg-[#143B5E]/30 blur-[110px]" />

      <div className="relative mx-auto max-w-[1100px]">
        {/* Heading */}
        <div className="mb-7 text-center">
          {/* <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/40">
            Form contact
          </p> */}

          <h2 className="mt-2 text-[34px] font-extrabold leading-tight tracking-[-0.045em] text-white sm:text-[40px]">
            Let's Talk To Us
          </h2>

          <p className="mx-auto mt-2 max-w-[500px] text-[12px] leading-5 text-white/45">
            Tell us what you have in mind and we'll get back to you shortly.
          </p>
        </div>

        {/* Main Card */}
        <div className="overflow-hidden rounded-[26px] border border-white/[0.08] bg-[#0F2644] shadow-[0_25px_80px_rgba(0,0,0,0.35)]">
          <div className="grid lg:grid-cols-[1.45fr_0.8fr]">

            {/* ================= FORM ================= */}
            <div className="flex items-center p-6 sm:p-8 lg:p-9">
              <form
                onSubmit={submitHandler}
                className="mx-auto w-full max-w-[620px]"
              >
                <div className="flex flex-col gap-4">

                  {/* First + Last */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/45">
                        First Name
                      </label>

                      <input
                        ref={firstNameRef}
                        placeholder="First Name"
                        className="h-11 w-full rounded-[10px] border border-white/[0.09] bg-[#0B1530] px-4 text-[12px] text-white outline-none transition-all duration-300 placeholder:text-white/30 hover:-translate-y-[1px] hover:border-white/20 focus:border-white/30 focus:ring-1 focus:ring-white/10"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/45">
                        Last Name
                      </label>

                      <input
                        ref={lastNameRef}
                        placeholder="Last Name"
                        className="h-11 w-full rounded-[10px] border border-white/[0.09] bg-[#0B1530] px-4 text-[12px] text-white outline-none transition-all duration-300 placeholder:text-white/30 hover:-translate-y-[1px] hover:border-white/20 focus:border-white/30 focus:ring-1 focus:ring-white/10"
                      />
                    </div>
                  </div>

                  {/* Email + Phone */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/45">
                        Email
                      </label>

                      <input
                        ref={emailRef}
                        type="email"
                        placeholder="Email"
                        className="h-11 w-full rounded-[10px] border border-white/[0.09] bg-[#0B1530] px-4 text-[12px] text-white outline-none transition-all duration-300 placeholder:text-white/30 hover:-translate-y-[1px] hover:border-white/20 focus:border-white/30 focus:ring-1 focus:ring-white/10"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/45">
                        Phone Number
                      </label>

                      <input
                        ref={phoneRef}
                        placeholder="Phone Number"
                        className="h-11 w-full rounded-[10px] border border-white/[0.09] bg-[#0B1530] px-4 text-[12px] text-white outline-none transition-all duration-300 placeholder:text-white/30 hover:-translate-y-[1px] hover:border-white/20 focus:border-white/30 focus:ring-1 focus:ring-white/10"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/45">
                      Subject
                    </label>

                    <input
                      ref={subjectRef}
                      placeholder="Subject"
                      className="h-11 w-full rounded-[10px] border border-white/[0.09] bg-[#0B1530] px-4 text-[12px] text-white outline-none transition-all duration-300 placeholder:text-white/30 hover:-translate-y-[1px] hover:border-white/20 focus:border-white/30 focus:ring-1 focus:ring-white/10"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/45">
                      Message
                    </label>

                    <textarea
                      ref={messageRef}
                      placeholder="Message"
                      rows={5}
                      className="w-full resize-none rounded-[10px] border border-white/[0.09] bg-[#0B1530] px-4 py-3 text-[12px] leading-5 text-white outline-none transition-all duration-300 placeholder:text-white/30 hover:border-white/20 focus:border-white/30 focus:ring-1 focus:ring-white/10"
                    />
                  </div>

                  {/* Button */}
                  <div className="flex justify-center pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="h-10 min-w-[155px] rounded-full bg-white px-7 text-[11px] font-bold text-[#0B1530] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:bg-[#CAD2C5] hover:shadow-[0_12px_30px_rgba(255,255,255,0.12)] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isSubmitting ? "Sending..." : "Send message"}
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* ================= IMAGE ================= */}
            <div className="group relative min-h-[400px] overflow-hidden border-t border-white/[0.08] bg-[#143B5E] lg:min-h-[470px] lg:border-l lg:border-t-0">

              {/* Image */}
              <Image
                src="/contact.jpg"
                alt="Contact BawdicSoft"
                fill
                priority
               className="object-cover grayscale transition-all duration-700 ease-out group-hover:scale-110"
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-[#0B1530]/40 transition-all duration-700 group-hover:bg-[#0B1530]/20" />

              {/* Hover shine */}
              <div className="pointer-events-none absolute -left-[120%] top-0 h-full w-[80%] rotate-[15deg] bg-white/[0.08] blur-2xl transition-all duration-1000 ease-out group-hover:left-[130%]" />

              {/* Center content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative z-10 flex flex-col items-center px-6 text-center">

                  {/* Icon */}
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-[#0B1530]/65 backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:border-white/40 group-hover:bg-[#0B1530]/80">
                    <div className="relative h-6 w-7">
                      <div className="absolute left-0 top-1 h-5 w-7 rounded-md border border-white/70" />
                      <div className="absolute left-[3px] top-0 h-5 w-5 rotate-45 border-r border-b border-white/60" />
                    </div>
                  </div>

                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/55">
                    Let's connect
                  </p>

                  <h3 className="mt-2 max-w-[280px] text-[25px] font-bold leading-tight tracking-[-0.03em] text-white">
                    Have a project in mind?
                  </h3>

                  <p className="mt-3 max-w-[280px] text-[12px] leading-5 text-white/55">
                    Tell us about it. We'd love to hear what you're working on
                    and see how we can help.
                  </p>

                  {/* Social */}
                  <div className="mt-6">
                    <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.2em] text-white/40">
                      Social media
                    </p>

                    <div className="flex justify-center gap-2">
                      <Link
                        href="https://wa.me/+923178866631"
                        target="_blank"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0B1530]/70 text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-white/30 hover:bg-[#0B1530]"
                      >
                        <FaWhatsapp className="text-[15px]" />
                      </Link>

                      <Link
                        href="https://www.linkedin.com/company/bawdicsoft"
                        target="_blank"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0B1530]/70 text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-white/30 hover:bg-[#0B1530]"
                      >
                        <FaLinkedin className="text-[15px]" />
                      </Link>

                      <Link
                        href="https://twitter.com/BawdicSoft"
                        target="_blank"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0B1530]/70 text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-white/30 hover:bg-[#0B1530]"
                      >
                        <GrTwitter className="text-[14px]" />
                      </Link>

                      <Link
                        href="https://www.facebook.com/BawdicSoftPvtLtd"
                        target="_blank"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0B1530]/70 text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-white/30 hover:bg-[#0B1530]"
                      >
                        <MdFacebook className="text-[16px]" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default FormSection;