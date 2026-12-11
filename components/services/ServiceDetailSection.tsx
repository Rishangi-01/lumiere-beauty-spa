"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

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
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="stone-spa"
      className="relative overflow-visible bg-[#faf6ed] py-8 sm:py-12 lg:py-12 w-full"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_420px] xl:gap-14">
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
                      onClick={() => setOpenFaq(isOpen ? null : index)}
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

          <motion.aside
            initial={shouldReduceMotion ? false : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-5 lg:sticky lg:top-28 lg:self-start"
          >
            <div className="border-b border-[#bb9356]/30 pb-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a48a60]">
                Explore More
              </span>
              <h3 className="mt-2 font-serif text-2xl text-[#302c27]">
                Our Services
              </h3>
            </div>

            <div className="space-y-5">
              {services.slice(0, 3).map((service, index) => {
                const images = [
                  content.image,
                  content.secondaryImages[0].src,
                  content.secondaryImages[1].src,
                ];

                const isActive = activeService === service;

                return (
                  <motion.a   
                    key={index}
                    href="/services/service-details"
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
                    className={`group flex w-full items-start gap-3 border-b pb-5 text-left transition-all duration-500 ${
                      isActive
                        ? "border-[#bb9356]/50"
                        : "border-[#ded8cd] hover:border-[#bb9356]/50"
                    }`}
                  >
                   
                    <div className="relative h-[76px] w-[76px] shrink-0 overflow-hidden bg-[#e9dfd2] sm:h-[82px] sm:w-[82px]">
                      <Image
                        src={images[index]}
                        alt={service}
                        fill
                        sizes="82px"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-black/5 transition-colors duration-300 group-hover:bg-black/0" />
                    </div>

                    {/* Service Content */}
                    <div className="min-w-0 flex-1 pt-0.5">
                      <span className="mb-1 block text-[10px] font-medium uppercase tracking-wider text-[#a48a60]">
                        0{index + 1} / Spa Treatment
                      </span>

                      <h4
                        className={`font-serif text-[15px] leading-snug transition-colors duration-300 sm:text-base ${
                          isActive
                            ? "text-[#a48a60]"
                            : "text-[#302c27] group-hover:text-[#a48a60]"
                        }`}
                      >
                        {service}
                      </h4>

                      <p className="mt-1.5 line-clamp-2 text-[11px] leading-[1.7] text-[#827c72] sm:text-xs">
                        {content.description}
                      </p>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
