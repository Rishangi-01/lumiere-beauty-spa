
"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { spaContentData } from "@/data";

export default function AppointmentSection() {
  const content = spaContentData.home.appointment;
  const services = content.services;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    date: "",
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

    // Connect your booking API or backend here.
    console.log("Appointment Details:", formData);

    setSubmitted(true);
  };

  return (
    <section
      id="appointment"
      className="relative isolate overflow-hidden bg-[#f7f3eb] lg:min-h-[620px] py-8 sm:py-12 lg:py-12 w-full"
    >
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0 -z-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${content.image}')`,
          }}
        />
      </div>

      {/* Soft Background Overlay */}
      <div className="absolute inset-0 -z-10 bg-white/10" />

      <div className="mx-auto flex min-h-full max-w-[1600px] items-center justify-end lg:min-h-[620px] px-5 sm:px-8 lg:px-12 xl:px-12">

        
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
          }}
          className="relative w-full max-w-[570px] overflow-hidden border border-white/70 bg-[#fcfaf5]/95 px-5 py-8 shadow-[0_15px_60px_rgba(55,43,29,0.10)] backdrop-blur-md sm:px-9 sm:py-10 lg:my-8 lg:px-12 lg:py-11 xl:px-12"
        >

          {/* Decorative Glow */}
          <div className="pointer-events-none absolute -right-12 top-20 h-40 w-40 rounded-full bg-[#dfc9a7]/20 blur-[70px]" />

          {/* FORM HEADER */}
          <div className="relative z-10 mb-7">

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

            <h2 className="font-serif text-[34px] font-semibold leading-[1.15] tracking-[-1px] text-[#29231f] sm:text-[42px]">
              {content.title}
            </h2>

            <p className="mt-4 max-w-[490px] text-[12px] leading-[1.9] text-[#817970] sm:text-[13px]">
              {content.description}
            </p>
          </div>

          {/* SUCCESS MESSAGE */}
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative z-10 flex min-h-[270px] flex-col items-center justify-center text-center"
            >
              <CheckCircle2
                size={48}
                strokeWidth={1.3}
                className="text-[#b18a55]"
              />

              <h3 className="mt-5 font-serif text-2xl text-[#30271f]">
                {content.successTitle}
              </h3>

              <p className="mt-2 max-w-[300px] text-sm leading-7 text-[#817970]">
                {content.successDescription}
              </p>

              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-xs font-semibold uppercase tracking-widest text-[#a98250] transition hover:text-[#29231f]"
              >
                {content.resetLabel}
              </button>
            </motion.div>
          ) : (

            /* APPOINTMENT FORM */
            <form
              onSubmit={handleSubmit}
              className="relative z-10"
            >
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">

                {/* NAME */}
                <div className="group">
                  <input
                    type="text"
                    name="name"
                    placeholder={content.namePlaceholder}
                    value={formData.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                    className="h-[49px] w-full border border-[#eee9e0] bg-white px-4 text-[13px] text-[#352c24] outline-none transition-all duration-300 placeholder:text-[#938b83] hover:border-[#d5c4a9] focus:border-[#b99562] focus:shadow-[0_0_0_3px_rgba(185,149,98,0.10)]"
                  />
                </div>

                {/* EMAIL */}
                <div className="group">
                  <input
                    type="email"
                    name="email"
                    placeholder={content.emailPlaceholder}
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                    className="h-[49px] w-full border border-[#eee9e0] bg-white px-4 text-[13px] text-[#352c24] outline-none transition-all duration-300 placeholder:text-[#938b83] hover:border-[#d5c4a9] focus:border-[#b99562] focus:shadow-[0_0_0_3px_rgba(185,149,98,0.10)]"
                  />
                </div>

                {/* SERVICE SELECT */}
                <div className="relative">
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="h-[49px] w-full appearance-none border border-[#eee9e0] bg-white px-4 pr-10 text-[13px] text-[#655d55] outline-none transition-all duration-300 hover:border-[#d5c4a9] focus:border-[#b99562] focus:shadow-[0_0_0_3px_rgba(185,149,98,0.10)]"
                  >
                    <option value="" disabled>
                      {content.servicePlaceholder}
                    </option>

                    {services.map((service, index) => (
                      <option key={index} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>

                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#8d8378]">
                    <ArrowRight
                      size={14}
                      className="rotate-90"
                    />
                  </span>
                </div>

                {/* DATE PICKER */}
                <div className="relative">
                  <input
                    onFocus={(event) => {
                      event.currentTarget.min = new Date().toLocaleDateString("en-CA");
                    }}
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    aria-label={content.dateLabel}
                    className="h-[49px] w-full border border-[#eee9e0] bg-white px-4 text-[13px] text-[#655d55] outline-none transition-all duration-300 hover:border-[#d5c4a9] focus:border-[#b99562] focus:shadow-[0_0_0_3px_rgba(185,149,98,0.10)]"
                  />
                </div>
              </div>

              {/* MESSAGE */}
              <div className="mt-3.5 sm:mt-4">
                <textarea
                  name="message"
                  placeholder={content.messagePlaceholder}
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="min-h-[115px] w-full resize-y border border-[#eee9e0] bg-white px-4 py-3.5 text-[13px] text-[#352c24] outline-none transition-all duration-300 placeholder:text-[#938b83] hover:border-[#d5c4a9] focus:border-[#b99562] focus:shadow-[0_0_0_3px_rgba(185,149,98,0.10)] sm:min-h-[120px]"
                />
              </div>

              {/* BOOK BUTTON */}
              <motion.button
                type="submit"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="group mt-4 inline-flex h-[48px] min-w-[155px] items-center justify-center gap-3 bg-[#211e1d] px-7 text-[11px] font-semibold uppercase tracking-[1px] text-white shadow-[0_6px_18px_rgba(0,0,0,0.08)] transition-all duration-500 hover:bg-[#b18a55] hover:shadow-[0_10px_25px_rgba(177,138,85,0.25)]"
              >
                {content.submitLabel}

                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </motion.button>
            </form>
          )}

          {/* Bottom Decorative Line */}
          <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#bd985f] transition-all duration-700 group-hover:w-full" />

        </motion.div>
      </div>
    </section>
  );
}
