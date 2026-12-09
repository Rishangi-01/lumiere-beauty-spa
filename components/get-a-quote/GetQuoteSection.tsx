"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { spaContentData } from "@/data";

export default function GetQuoteSection() {
  const content = spaContentData.quote;
  const treatmentOptions = content.treatments;
  const [selectedTreatments, setSelectedTreatments] = useState<string[]>(
    content.initialSelections
  );
  const [guests, setGuests] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    duration: content.defaultDuration,
    notes: "",
  });

  const toggleTreatment = (id: string) => {
    setSelectedTreatments((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const baseTotal = treatmentOptions
    .filter((t) => selectedTreatments.includes(t.id))
    .reduce((sum, t) => sum + t.price, 0);

  const estimatedTotal = baseTotal * guests;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="relative overflow-x-clip bg-[#faf7f0] py-12 sm:py-16 lg:py-20 w-full">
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

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">

          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start"
          >
            <div className="relative overflow-hidden rounded-[24px] bg-[#29231f] p-7 text-white shadow-[0_20px_50px_rgba(41,35,31,0.14)] sm:p-9">

              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-19"
                style={{ backgroundImage: `url('${content.backgroundImage}')` }}
              />
              <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#ad8954]/20 blur-3xl" />

              <div className="relative z-10">

                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[2px] text-[#ad8954]">
                  <Sparkles size={13} />
                  {content.estimateLabel}
                </span>
                <h3 className="mt-2 font-serif text-[26px] font-semibold leading-snug">
                  {content.ritualTitle}
                </h3>

                <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                  {selectedTreatments.length === 0 ? (
                    <p className="text-[13px] text-[#a89f95]">
                      {content.emptySelection}
                    </p>
                  ) : (
                    treatmentOptions
                      .filter((t) => selectedTreatments.includes(t.id))
                      .map((t, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between text-[13.5px]"
                        >
                          <span className="text-[#e6dfd5]">{t.label}</span>
                          <span className="font-medium text-[#ad8954]">
                            ${t.price}
                          </span>
                        </div>
                      ))
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-[13px] text-[#d6cec3]">
                  <span className="inline-flex items-center gap-2">
                    <Users size={15} className="text-[#ad8954]" />
                    {content.guestsLabel}
                  </span>
                  <span className="font-semibold text-white">
                    {guests} {guests === 1 ? content.guestLabel : content.guestsPluralLabel}
                  </span>
                </div>

                <div className="mt-5 flex items-baseline justify-between rounded-2xl bg-white/5 px-5 py-4">
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-[#d6cec3]">
                    {content.totalLabel}
                  </span>
                  <span className="font-serif text-[32px] font-semibold text-[#ad8954]">
                    ${estimatedTotal}
                  </span>
                </div>

                <div className="mt-6 space-y-2.5 text-[12.5px] text-[#c7bfb5]">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck size={15} className="text-[#ad8954]" />
                    <span>{content.perks[0]}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock size={15} className="text-[#ad8954]" />
                    <span>{content.perks[1]}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Quote Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="rounded-[24px] border border-[#eae5dd] bg-white p-7 shadow-[0_12px_40px_rgba(41,35,31,0.06)] sm:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center"
                >
                  <CheckCircle2
                    size={44}
                    className="mx-auto text-[#ad8954]"
                    strokeWidth={1.5}
                  />
                  <h3 className="mt-4 font-serif text-[26px] font-semibold text-[#29231f]">
                    {content.successTitle}
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-[14px] leading-relaxed text-[#6d655d]">
                    {content.successGreetingPrefix}{formData.name}{content.successDescriptionPrefix}
                    <strong className="text-[#ad8954]">
                      ${estimatedTotal}
                    </strong>
                    {content.successDescriptionSuffix}{formData.email}{content.successDescriptionEnding}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-full border border-[#ad8954] px-7 py-2.5 text-[12px] font-semibold uppercase tracking-wider text-[#ad8954] transition-colors hover:bg-[#ad8954] hover:text-white"
                  >
                    {content.newQuoteLabel}
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Treatment Selector Pills */}
                  <div>
                    <label className="block text-[12px] font-semibold uppercase tracking-wider text-[#29231f]">
                      {content.treatmentStepLabel}
                    </label>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {treatmentOptions.map((item, index) => {
                        const isSelected = selectedTreatments.includes(item.id);
                        return (
                          <button
                            key={index}
                            type="button"
                            onClick={() => toggleTreatment(item.id)}
                            className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-[13px] transition-all duration-300 ${isSelected
                              ? "border-[#ad8954] bg-[#f4ebde]/70 text-[#29231f] shadow-sm"
                              : "border-[#e3dacd] bg-[#faf7f0]/50 text-[#6d655d] hover:border-[#ad8954]/50"
                              }`}
                          >
                            <span className="flex items-center gap-2.5 font-medium">
                              <span
                                className={`flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${isSelected
                                  ? "border-[#ad8954] bg-[#ad8954] text-white"
                                  : "border-[#cfc4b4] bg-white"
                                  }`}
                              >
                                {isSelected && <Check size={12} />}
                              </span>
                              {item.label}
                            </span>
                            <span className="text-[12px] font-semibold text-[#ad8954]">
                              ${item.price}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Guests & Duration */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[12px] font-semibold uppercase tracking-wider text-[#29231f]">
                        {content.guestStepLabel}
                      </label>
                      <div className="mt-2 flex items-center gap-3">
                        {content.guestOptions.map((count, index) => (
                          <button
                            key={index}
                            type="button"
                            onClick={() => setGuests(count)}
                            className={`flex-1 rounded-xl border py-2.5 text-[13px] font-semibold transition-all duration-300 ${guests === count
                              ? "border-[#ad8954] bg-[#ad8954] text-white"
                              : "border-[#e3dacd] bg-[#faf7f0]/60 text-[#29231f] hover:border-[#ad8954]"
                              }`}
                          >
                            {count}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[12px] font-semibold uppercase tracking-wider text-[#29231f]">
                        {content.durationLabel}
                      </label>
                      <select
                        value={formData.duration}
                        onChange={(e) =>
                          setFormData({ ...formData, duration: e.target.value })
                        }
                        className="mt-2 w-full rounded-xl border border-[#e3dacd] bg-[#faf7f0]/60 px-4 py-2.5 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954] focus:bg-white"
                      >
                        {content.durations.map((duration, index) => (
                          <option key={index}>{duration}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Contact Inputs */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder={content.namePlaceholder}
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#e3dacd] bg-[#faf7f0]/60 px-4 py-3 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954] focus:bg-white"
                    />
                    <input
                      type="email"
                      required
                      placeholder={content.emailPlaceholder}
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#e3dacd] bg-[#faf7f0]/60 px-4 py-3 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954] focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="tel"
                      placeholder={content.phonePlaceholder}
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#e3dacd] bg-[#faf7f0]/60 px-4 py-3 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954] focus:bg-white"
                    />
                    <div className="relative">
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) =>
                          setFormData({ ...formData, date: e.target.value })
                        }
                        className="w-full rounded-xl border border-[#e3dacd] bg-[#faf7f0]/60 px-4 py-3 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954] focus:bg-white"
                      />
                    </div>
                  </div>

                  <textarea
                    rows={3}
                    placeholder={content.notesPlaceholder}
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#e3dacd] bg-[#faf7f0]/60 px-4 py-3 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954] focus:bg-white"
                  />

                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#ad8954] px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[1.5px] text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#957343] hover:shadow-lg sm:w-auto"
                  >
                    {content.submitLabel}
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
