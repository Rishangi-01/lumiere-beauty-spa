"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Clock,
  DollarSign,
  Heart,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import { spaContentData } from "@/data";

export default function CareerDetailsSec() {
  const content = spaContentData.careerDetails;
  const { responsibilities, qualifications, benefits } = content;
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    portfolio: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="relative overflow-x-clip bg-[#faf7f0] py-12 sm:py-16 lg:py-20 w-full">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Back Link */}
        <Link
          href={content.backHref}
          className="group inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-wider text-[#817970] transition-colors hover:text-[#ad8954]"
        >
          <ArrowLeft
            size={15}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          {content.backLabel}
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8 lg:col-span-8"
          >
            {/* Role Header Card */}
            <div className="rounded-[24px] border border-[#eae5dd] bg-white p-7 shadow-[0_10px_35px_rgba(41,35,31,0.05)] sm:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#f4ebde] px-4 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#ad8954]">
                  {content.category}
                </span>
                <span className="rounded-full border border-[#dfd5c7] px-3.5 py-1 text-[11px] font-medium text-[#6d655d]">
                  {content.schedule}
                </span>
              </div>

              <h1 className="mt-4 font-serif text-[32px] font-semibold leading-tight text-[#29231f] sm:text-[40px]">
                {content.role}
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#f0ebe3] pt-5 text-[13px] text-[#6d655d]">
                <span className="inline-flex items-center gap-2">
                  <MapPin size={15} className="text-[#ad8954]" />
                  {content.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Briefcase size={15} className="text-[#ad8954]" />
                  {content.experience}
                </span>
                <span className="inline-flex items-center gap-2">
                  <DollarSign size={15} className="text-[#ad8954]" />
                  {content.salary}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock size={15} className="text-[#ad8954]" />
                  {content.start}
                </span>
              </div>
            </div>

            {/* Role Overview */}
            <div className="rounded-[22px] border border-[#eae5dd] bg-white p-7 shadow-sm sm:p-9">
              <h2 className="font-serif text-[24px] font-semibold text-[#29231f]">
                {content.aboutHeading}
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.9] text-[#6d655d]">
                {content.aboutDescription}
              </p>
            </div>

            {/* Key Responsibilities */}
            <div className="rounded-[22px] border border-[#eae5dd] bg-white p-7 shadow-sm sm:p-9">
              <h2 className="font-serif text-[24px] font-semibold text-[#29231f]">
                {content.responsibilitiesHeading}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {responsibilities.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-[14px] leading-[1.8] text-[#5e564f]"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-1 shrink-0 text-[#ad8954]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Qualifications */}
            <div className="rounded-[22px] border border-[#eae5dd] bg-white p-7 shadow-sm sm:p-9">
              <h2 className="font-serif text-[24px] font-semibold text-[#29231f]">
                {content.qualificationsHeading}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {qualifications.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-[14px] leading-[1.8] text-[#5e564f]"
                  >
                    <Award
                      size={17}
                      className="mt-1 shrink-0 text-[#ad8954]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits & Perks */}
            <div className="rounded-[22px] border border-[#eae5dd] bg-[#f4ebde]/70 p-7 sm:p-9">
              <h2 className="font-serif text-[24px] font-semibold text-[#29231f]">
                {content.benefitsHeading}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {benefits.map((perk, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-xl border border-white/80 bg-white/80 p-4 text-[13.5px] text-[#4a433d] transition-all duration-300 hover:border-[#ad8954]/50 hover:bg-white hover:shadow-sm"
                  >
                    <Heart
                      size={16}
                      className="mt-0.5 shrink-0 text-[#ad8954]"
                    />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Sticky Application Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start"
          >
            <div className="rounded-[24px] border border-[#eae5dd] bg-white p-7 shadow-[0_14px_40px_rgba(41,35,31,0.08)] sm:p-8">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[2px] text-[#ad8954]">
                <Sparkles size={13} />
                {content.quickApplyLabel}
              </span>
              <h3 className="mt-1.5 font-serif text-[24px] font-semibold text-[#29231f]">
                {content.applyHeading}
              </h3>
              <p className="mt-1.5 text-[13px] text-[#817970]">
                {content.applyDescription}
              </p>

              {submitted ? (
                <div className="mt-6 rounded-2xl border border-[#ad8954]/30 bg-[#faf7f0] p-6 text-center">
                  <CheckCircle2
                    size={38}
                    className="mx-auto text-[#ad8954]"
                    strokeWidth={1.5}
                  />
                  <h4 className="mt-3 font-serif text-[20px] font-semibold text-[#29231f]">
                    {content.successHeading}
                  </h4>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#6d655d]">
                    {content.successGreetingPrefix}{formData.name}. {content.successDescription}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        experience: "",
                        portfolio: "",
                        message: "",
                      });
                    }}
                    className="mt-5 rounded-full border border-[#ad8954] px-6 py-2 text-[11.5px] font-semibold uppercase tracking-wider text-[#ad8954] transition-colors hover:bg-[#ad8954] hover:text-white"
                  >
                    {content.submitAnotherLabel}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <input
                    type="text"
                    required
                    placeholder={content.namePlaceholder}
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#dfd5c7] bg-[#faf7f0]/60 px-4 py-3 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954] focus:bg-white"
                  />

                  <input
                    type="email"
                    required
                    placeholder={content.emailPlaceholder}
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#dfd5c7] bg-[#faf7f0]/60 px-4 py-3 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954] focus:bg-white"
                  />

                  <input
                    type="tel"
                    placeholder={content.phonePlaceholder}
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#dfd5c7] bg-[#faf7f0]/60 px-4 py-3 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954] focus:bg-white"
                  />

                  <input
                    type="text"
                    placeholder={content.experiencePlaceholder}
                    value={formData.experience}
                    onChange={(e) =>
                      setFormData({ ...formData, experience: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#dfd5c7] bg-[#faf7f0]/60 px-4 py-3 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954] focus:bg-white"
                  />

                  <input
                    type="url"
                    placeholder={content.portfolioPlaceholder}
                    value={formData.portfolio}
                    onChange={(e) =>
                      setFormData({ ...formData, portfolio: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#dfd5c7] bg-[#faf7f0]/60 px-4 py-3 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954] focus:bg-white"
                  />

                  <textarea
                    rows={3}
                    placeholder={content.messagePlaceholder}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#dfd5c7] bg-[#faf7f0]/60 px-4 py-3 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954] focus:bg-white"
                  />

                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#ad8954] px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[1.5px] text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#957343] hover:shadow-lg"
                  >
                    {content.submitLabel}
                    <Send
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </button>
                </form>
              )}
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
