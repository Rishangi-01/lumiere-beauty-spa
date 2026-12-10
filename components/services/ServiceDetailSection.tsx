
"use client";

import Image from "next/image";
import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  ChevronDown,
  ChevronRight,
  Send,
  CalendarDays,
  User,
  Mail,
  MessageSquare,
  CheckCircle2,
} from "lucide-react";
import { spaContentData } from "@/data";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function ServiceDetailSection() {
  const content = spaContentData.serviceDetail;
  const services = content.services;
  const faqs = content.faqs;
  const shouldReduceMotion = useReducedMotion();

  const [activeService, setActiveService] = useState(content.defaultService);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: content.defaultService,
    date: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);

    setTimeout(() => setSubmitted(false), 3500);
  };

  const updateField = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="stone-spa"
      className="relative overflow-visible bg-[#faf6ed] py-8 sm:py-12 lg:py-12"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[320px_minmax(0,1fr)] xl:gap-14">

          
          <motion.aside
            initial={shouldReduceMotion ? false : { opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8 lg:sticky lg:top-28 lg:self-start"
          >

            
            <div className="space-y-3">
              {services.map((service, index) => (
                <motion.button
                  key={index}
                  type="button"
                  onClick={() => {
                    setActiveService(service);
                    document
                      .getElementById("stone-spa-content")
                      ?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                  }}
                  whileHover={shouldReduceMotion ? {} : { x: 5 }}
                  className={`group flex w-full items-center justify-between border px-5 py-3.5 text-left text-sm transition-all duration-300 ${
                    activeService === service
                      ? "border-[#bb9356]/50 bg-white text-[#a48a60] shadow-sm"
                      : "border-[#ded8cd] bg-white/65 text-[#55504a] hover:border-[#bb9356] hover:bg-white hover:text-[#a48a60]"
                  }`}
                >
                  <span className="font-medium tracking-wide">
                    {service}
                  </span>

                  <ChevronRight
                    size={16}
                    className="text-[#bb9356] transition-transform duration-300 group-hover:translate-x-1"
                  />
                </motion.button>
              ))}
            </div>

            
            <div className="bg-white p-5 shadow-[0_8px_35px_rgba(91,71,42,0.06)] sm:p-6">

              <h3 className="mb-5 font-serif text-xl text-[#302c27]">
                {content.contactHeading}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-3">

            
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">

                  <div className="relative">
                    <User
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a48a60]"
                    />

                    <input
                      type="text"
                      name="name"
                      required
                      placeholder={content.namePlaceholder}
                      value={formData.name}
                      onChange={updateField}
                      className="w-full border border-transparent bg-[#faf8f5] py-3 pl-9 pr-2 text-xs text-[#403a32] outline-none transition-all placeholder:text-[#99938b] focus:border-[#bb9356]/60 focus:bg-white"
                    />
                  </div>

                  <div className="relative">
                    <Mail
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a48a60]"
                    />

                    <input
                      type="email"
                      name="email"
                      required
                      placeholder={content.emailPlaceholder}
                      value={formData.email}
                      onChange={updateField}
                      className="w-full border border-transparent bg-[#faf8f5] py-3 pl-9 pr-2 text-xs text-[#403a32] outline-none transition-all placeholder:text-[#99938b] focus:border-[#bb9356]/60 focus:bg-white"
                    />
                  </div>

                </div>

            
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">

                  <select
                    name="service"
                    value={formData.service}
                    onChange={updateField}
                    className="w-full cursor-pointer border border-transparent bg-[#faf8f5] px-3 py-3 text-xs text-[#777067] outline-none transition-all focus:border-[#bb9356]/60"
                  >
                    {services.map((service, index) => (
                      <option key={index} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>

                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={updateField}
                    onFocus={(event) => {
                      event.currentTarget.min = new Date().toISOString().split("T")[0];
                    }}
                    className="w-full min-w-0 cursor-pointer border border-transparent bg-[#faf8f5] px-2 py-3 text-xs text-[#777067] outline-none transition-all focus:border-[#bb9356]/60"
                  />

                </div>

            
                <div className="relative">
                  <MessageSquare
                    size={14}
                    className="absolute left-3 top-4 text-[#a48a60]"
                  />

                  <textarea
                    name="message"
                    rows={4}
                    placeholder={content.messagePlaceholder}
                    value={formData.message}
                    onChange={updateField}
                    className="w-full resize-y border border-transparent bg-[#faf8f5] py-3 pl-9 pr-3 text-xs text-[#403a32] outline-none transition-all placeholder:text-[#99938b] focus:border-[#bb9356]/60 focus:bg-white"
                  />
                </div>

            
                <button
                  type="submit"
                  className="group relative flex min-h-[46px] w-full items-center justify-center gap-2 overflow-hidden bg-gradient-to-r from-[#bb9356] to-[#d0ad76] px-5 py-3 text-[11px] font-semibold uppercase tracking-widest text-white transition-all duration-500 hover:shadow-[0_8px_20px_rgba(187,147,86,0.3)] sm:w-auto"
                >
                  <span className="absolute inset-0 translate-x-[-110%] bg-white/20 transition-transform duration-500 group-hover:translate-x-0" />

                  <span className="relative flex items-center gap-2">
                    {submitted ? (
                      <>
                        <CheckCircle2 size={15} />
                        {content.sentLabel}
                      </>
                    ) : (
                      <>
                        {content.submitLabel}
                        <Send
                          size={13}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </span>
                </button>

              </form>
            </div>
          </motion.aside>

          
          <div
            id="stone-spa-content"
            className="min-w-0 scroll-mt-24 space-y-7 sm:space-y-8"
          >

          
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="group relative h-[240px] overflow-hidden bg-[#e8dfd1] sm:h-[350px] lg:h-[390px] xl:h-[440px]"
            >
              <Image
                src={content.image}
                alt={content.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 75vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent opacity-60" />
            </motion.div>

          
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-3"
            >
              <div className="flex items-center gap-3">
                <span className="h-px w-9 bg-[#bb9356]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a48a60]">
                  {content.eyebrow}
                </span>
              </div>

              <h2 className="font-serif text-2xl font-medium tracking-wide text-[#302c27] sm:text-3xl lg:text-[34px]">
                {content.title}
              </h2>

              <p className="max-w-4xl text-[12px] leading-[2] text-[#827c72] sm:text-[13px]">
                {content.description}
              </p>
            </motion.div>

          
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="group relative h-[210px] overflow-hidden bg-[#e9dfd2] sm:h-[190px] lg:h-[230px]"
              >
                <Image
                  src={content.secondaryImages[0].src}
                  alt={content.secondaryImages[0].alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/10" />
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="group relative h-[210px] overflow-hidden bg-[#e9dfd2] sm:h-[190px] lg:h-[230px]"
              >
                <Image
                  src={content.secondaryImages[1].src}
                  alt={content.secondaryImages[1].alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/10" />
              </motion.div>

            </div>

          
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-2 pt-1"
            >
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;

                return (
                  <div
                    key={index}
                    className={`overflow-hidden border transition-all duration-300 ${
                      isOpen
                        ? "border-[#bb9356]/40 bg-white shadow-sm"
                        : "border-transparent bg-white hover:border-[#bb9356]/30"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaq(isOpen ? null : index)
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-5"
                    >
                      <span className="font-serif text-sm text-[#302c27] sm:text-base">
                        {faq.question}
                      </span>

                      <ChevronDown
                        size={16}
                        className={`shrink-0 text-[#a48a60] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35 }}
                        >
                          <p className="px-4 pb-5 text-xs leading-7 text-[#827c72] sm:px-5 sm:text-[13px]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
