"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { spaContentData } from "@/data";

export default function ContactSection() {
  const content = spaContentData.contact;
  const contactIcons: Record<string, typeof MapPin> = { MapPin, Phone, Mail, Clock };
  const contactDetails = content.details;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#f7f3eb] py-14 sm:py-20 lg:py-24 w-full"
    >
      {/* Background Image */}
      <div className="absolute inset-0 -z-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${content.backgroundImage}')`,
          }}
        />
      </div>

      {/* Soft Background Overlay */}
      <div className="absolute inset-0 -z-10 bg-[#faf7f0]/65 backdrop-blur-[2px]" />

      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="mb-2 flex items-center gap-2">
              <Sparkles
                size={15}
                className="text-[#ad8954]"
                strokeWidth={1.5}
              />
              <span className="font-serif text-[16px] font-semibold text-[#ad8954]">
                {content.eyebrow}
              </span>
            </div>

            <h2 className="font-serif text-[34px] font-semibold leading-[1.15] tracking-[-0.8px] text-[#29231f] sm:text-[42px]">
              {content.title}
            </h2>

            <p className="mt-4 max-w-[460px] text-[13.5px] leading-[1.9] text-[#6d655d]">
              {content.description}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {contactDetails.map((item, index) => {
                const Icon = contactIcons[item.icon];
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="group flex items-start gap-4 rounded-2xl border border-white/80 bg-[#fcfaf5]/90 p-5 shadow-[0_8px_25px_rgba(55,43,29,0.06)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#ad8954]/50 hover:shadow-[0_14px_32px_rgba(93,70,39,0.12)]"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f4ebde] text-[#ad8954] transition-colors duration-300 group-hover:bg-[#ad8954] group-hover:text-white">
                      <Icon size={20} strokeWidth={1.6} />
                    </div>
                    <div>
                      <h3 className="font-serif text-[18px] font-semibold text-[#29231f]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13px] text-[#6d655d]">
                        {item.line1}
                      </p>
                      <p className="text-[13px] text-[#817970]">{item.line2}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Contact Form Card (AppointmentSection Style) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="relative w-full overflow-hidden rounded-[22px] border border-white/70 bg-[#fcfaf5]/95 px-6 py-9 shadow-[0_15px_60px_rgba(55,43,29,0.10)] backdrop-blur-md sm:px-10 sm:py-11 lg:px-12 lg:py-12">
              {/* Decorative Glow */}
              <div className="pointer-events-none absolute -right-12 top-20 h-40 w-40 rounded-full bg-[#dfc9a7]/25 blur-[70px]" />

              {/* Form Header */}
              <div className="relative z-10 mb-7">
                <div className="mb-2 flex items-center gap-2">
                  <Sparkles
                    size={15}
                    className="text-[#ad8954]"
                    strokeWidth={1.5}
                  />
                  <span className="font-serif text-[16px] font-semibold text-[#ad8954]">
                    {content.formEyebrow}
                  </span>
                </div>

                <h3 className="font-serif text-[30px] font-semibold leading-[1.15] tracking-[-0.6px] text-[#29231f] sm:text-[36px]">
                  {content.formTitle}
                </h3>

                <p className="mt-3 max-w-[500px] text-[13px] leading-[1.85] text-[#817970]">
                  {content.formDescription}
                </p>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative z-10 rounded-2xl border border-[#ad8954]/30 bg-white p-8 text-center shadow-sm"
                >
                  <CheckCircle2
                    size={42}
                    className="mx-auto text-[#ad8954]"
                    strokeWidth={1.5}
                  />
                  <h4 className="mt-4 font-serif text-[24px] font-semibold text-[#29231f]">
                    {content.successTitle}
                  </h4>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#766c60]">
                    {content.successDescription}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        subject: "",
                        message: "",
                      });
                    }}
                    className="mt-6 rounded-full border border-[#ad8954] px-7 py-2.5 text-[12px] font-semibold uppercase tracking-wider text-[#ad8954] transition-colors hover:bg-[#ad8954] hover:text-white"
                  >
                    {content.sendAnotherLabel}
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="relative z-10 space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder={content.namePlaceholder}
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#e3dacd] bg-white/90 px-4 py-3.5 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954] focus:bg-white"
                    />
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder={content.emailPlaceholder}
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#e3dacd] bg-white/90 px-4 py-3.5 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954] focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="tel"
                      name="phone"
                      placeholder={content.phonePlaceholder}
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#e3dacd] bg-white/90 px-4 py-3.5 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954] focus:bg-white"
                    />
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#e3dacd] bg-white/90 px-4 py-3.5 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954] focus:bg-white"
                    >
                      <option value="">{content.subjectPlaceholder}</option>
                      {content.topics.map((topic, index) => (
                        <option key={index} value={topic.value}>
                          {topic.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder={content.messagePlaceholder}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#e3dacd] bg-white/90 px-4 py-3.5 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954] focus:bg-white"
                  />

                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#ad8954] px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[1.5px] text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#957343] hover:shadow-lg"
                  >
                    {content.sendLabel}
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
