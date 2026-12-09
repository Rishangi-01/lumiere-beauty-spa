"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { spaContentData } from "@/data";

export default function CareerSection() {
  const content = spaContentData.career;
  const perks = content.perks;
  const jobCategories = content.jobCategories;
  const openPositions = content.jobs;
  const perkIcons: Record<string, typeof Heart> = { Heart, Award, Users, Clock };
  const [activeCategory, setActiveCategory] = useState(content.allLabel);
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    message: "",
  });

  const filteredJobs =
    activeCategory === content.allLabel
      ? openPositions
      : openPositions.filter((job) => job.category === activeCategory);

  const handleApplySubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    setSubmitted(true);
  };

  const closeModal = () => {
    setSelectedJob(null);
    setSubmitted(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      experience: "",
      message: "",
    });
  };

  return (
    <section className="relative overflow-hidden bg-[#faf7f0] py-12 sm:py-16 lg:py-20 w-full">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[2.5px] text-[#ad8954]">
            <Sparkles size={14} />
            {content.eyebrow}
          </span>
          <h2 className="mt-2 font-serif text-[30px] font-semibold leading-tight text-[#29231f] sm:text-[38px]">
            {content.title}
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[#817970]">
            {content.description}
          </p>
        </motion.div>

        {/* Perks Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((perk, index) => {
            const Icon = perkIcons[perk.icon];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group rounded-[20px] border border-[#eae5dd] bg-white p-6 shadow-[0_6px_22px_rgba(41,35,31,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ad8954]/60 hover:shadow-[0_16px_35px_rgba(93,70,39,0.1)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f4ebde] text-[#ad8954] transition-colors duration-300 group-hover:bg-[#ad8954] group-hover:text-white">
                  <Icon size={20} strokeWidth={1.6} />
                </div>
                <h3 className="mt-4 font-serif text-[20px] font-semibold text-[#29231f]">
                  {perk.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#6d655d]">
                  {perk.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Open Positions Header & Filter */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-b border-[#eae5dd] pb-6 sm:flex-row">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[2px] text-[#ad8954]">
              {content.currentOpeningsLabel}
            </span>
            <h3 className="mt-1 font-serif text-[28px] font-semibold text-[#29231f]">
              {content.openPositionsLabel} ({filteredJobs.length})
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {jobCategories.map((cat, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full border px-4 py-1.5 text-[12px] font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "border-[#ad8954] bg-[#ad8954] text-white shadow-sm"
                    : "border-[#dfd5c7] bg-white text-[#29231f] hover:border-[#ad8954] hover:text-[#ad8954]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Job Listings */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filteredJobs.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="group flex flex-col justify-between rounded-[22px] border border-[#eae5dd] bg-white p-7 shadow-[0_6px_24px_rgba(41,35,31,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#ad8954]/60 hover:shadow-[0_16px_36px_rgba(93,70,39,0.1)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#f4ebde] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#ad8954]">
                    {job.category}
                  </span>
                  <span className="text-[12px] font-medium text-[#817970]">
                    {job.type}
                  </span>
                </div>

                <h4 className="mt-4 font-serif text-[23px] font-semibold text-[#29231f] transition-colors group-hover:text-[#ad8954]">
                  {job.title}
                </h4>

                <p className="mt-2.5 text-[13.5px] leading-[1.8] text-[#6d655d]">
                  {job.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-[#817970]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} className="text-[#ad8954]" />
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase size={14} className="text-[#ad8954]" />
                    {job.experience}
                  </span>
                </div>
              </div>

              <div className="mt-6 border-t border-[#f0ebe3] pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedJob(job.title)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#ad8954] px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[1.3px] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#957343]"
                >
                  {content.applyLabel}
                  <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Application Modal */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1714]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-[24px] border border-[#eae5dd] bg-[#fcfaf5] p-7 shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={closeModal}
                aria-label={content.closeModalLabel}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#dfd5c7] text-[#29231f] transition-colors hover:border-[#ad8954] hover:bg-[#ad8954] hover:text-white"
              >
                <X size={16} />
              </button>

              {submitted ? (
                <div className="py-6 text-center">
                  <CheckCircle2
                    size={42}
                    className="mx-auto text-[#ad8954]"
                    strokeWidth={1.5}
                  />
                  <h3 className="mt-4 font-serif text-[24px] font-semibold text-[#29231f]">
                    {content.successTitle}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#6d655d]">
                    {content.successPrefix}
                    <strong className="text-[#29231f]">{selectedJob}</strong>
                    {content.successSuffix}
                  </p>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="mt-6 rounded-full bg-[#ad8954] px-7 py-2.5 text-[12px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#957343]"
                  >
                    {content.doneLabel}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[2px] text-[#ad8954]">
                      {content.applyForPositionLabel}
                    </span>
                    <h3 className="mt-1 font-serif text-[24px] font-semibold text-[#29231f]">
                      {selectedJob}
                    </h3>
                  </div>

                  <input
                    type="text"
                    required
                    placeholder={content.namePlaceholder}
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#dfd5c7] bg-white px-4 py-3 text-[13.5px] text-[#29231f] outline-none focus:border-[#ad8954]"
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="email"
                      required
                      placeholder={content.emailPlaceholder}
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#dfd5c7] bg-white px-4 py-3 text-[13.5px] text-[#29231f] outline-none focus:border-[#ad8954]"
                    />
                    <input
                      type="tel"
                      placeholder={content.phonePlaceholder}
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#dfd5c7] bg-white px-4 py-3 text-[13.5px] text-[#29231f] outline-none focus:border-[#ad8954]"
                    />
                  </div>

                  <input
                    type="text"
                    placeholder={content.experiencePlaceholder}
                    value={formData.experience}
                    onChange={(e) =>
                      setFormData({ ...formData, experience: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#dfd5c7] bg-white px-4 py-3 text-[13.5px] text-[#29231f] outline-none focus:border-[#ad8954]"
                  />

                  <textarea
                    rows={3}
                    placeholder={content.messagePlaceholder}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#dfd5c7] bg-white px-4 py-3 text-[13.5px] text-[#29231f] outline-none focus:border-[#ad8954]"
                  />

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#ad8954] px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[1.5px] text-white shadow-md transition-all duration-300 hover:bg-[#957343]"
                  >
                    {content.submitLabel}
                    <ArrowRight size={15} />
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
