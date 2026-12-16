//Contact Us
"use client";
import { FC, useRef, useState } from "react";
import { FaWhatsapp, FaLinkedin } from "react-icons/fa6";
import { MdFacebook } from "react-icons/md";
import { GrTwitter } from "react-icons/gr";
import Link from "next/link";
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
      console.error("️ Refs missing");
      alert("Please fill in all required fields.");
    }
  };

  return (
    <section className="w-full bg-[#0B1530] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-[1240px] overflow-hidden rounded-[22px] border border-white/10 bg-[#111C32] shadow-[0_24px_70px_rgba(2,6,23,.24)] lg:grid-cols-[1fr_.62fr]">
        <div className="p-6 sm:p-8 lg:p-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-blue-400">Form contact</p>
          <h3 className="text-[36px] font-extrabold leading-tight tracking-[-0.035em] sm:text-[46px]">Let's talk to us</h3>

          <form onSubmit={submitHandler} className="mt-8 flex flex-col gap-4">
            <div className="grid md:grid-cols-2 gap-2">
              <input
                ref={firstNameRef}
                placeholder="First Name"
                className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
              />
              <input
                ref={lastNameRef}
                placeholder="Last Name"
                className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-2">
              <input
                ref={phoneRef}
                placeholder="Phone Number"
                className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
              />
              <input
                ref={emailRef}
                type="email"
                placeholder="Email"
                className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            <input
              ref={subjectRef}
              placeholder="Subject"
              className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
            />
            <textarea
              ref={messageRef}
              placeholder="Message"
              rows={5}
              className="resize-none rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 inline-flex min-h-12 items-center justify-center rounded-xl bg-blue-600 px-7 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? "Sending..." : "Send message"}
            </button>
          </form>
        </div>

        <aside className="border-t border-white/10 bg-[radial-gradient(circle_at_80%_10%,rgba(37,99,235,.18),transparent_35%)] p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-blue-400">Social media</p>
          <h4 className="text-[30px] font-extrabold leading-tight">Connect with us</h4>
          <p className="mt-5 text-[15px] leading-7 text-slate-300">
            Stay connected with Bawdicsoft for the latest updates, insights, and
            innovations in technology. Follow us on social media to join our
            community and see how we're shaping the future with cutting-edge
            solutions in AI, Blockchain, and more.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <Link
              href="https://wa.me/+923178866631"
              target="_blank"
              className="flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] text-sm font-bold transition hover:-translate-y-0.5 hover:border-blue-400/40 hover:bg-blue-600"
            >
              <FaWhatsapp className="text-lg" /> WhatsApp
            </Link>
            <Link
              href="https://www.linkedin.com/company/bawdicsoft"
              target="_blank"
              className="flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] text-sm font-bold transition hover:-translate-y-0.5 hover:border-blue-400/40 hover:bg-blue-600"
            >
              <FaLinkedin className="text-lg" /> LinkedIn
            </Link>
            <Link
              href="https://twitter.com/BawdicSoft"
              target="_blank"
              className="flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] text-sm font-bold transition hover:-translate-y-0.5 hover:border-blue-400/40 hover:bg-blue-600"
            >
              <GrTwitter className="text-lg" /> Twitter
            </Link>
            <Link
              href="https://www.facebook.com/BawdicSoftPvtLtd"
              target="_blank"
              className="flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] text-sm font-bold transition hover:-translate-y-0.5 hover:border-blue-400/40 hover:bg-blue-600"
            >
              <MdFacebook className="text-lg" /> Facebook
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default FormSection;