"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  HelpCircle,
  Mail,
  Phone,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import { spaContentData } from "@/data";

const faqContent = spaContentData.faqs;
const faqCategories = faqContent.categories;
const faqs = faqContent.items;

export default function FaqSection() {
  const content = spaContentData.faqs;
  const [activeCategory, setActiveCategory] = useState(content.allLabel);
  const [searchQuery, setSearchQuery] = useState("");
  const [openId, setOpenId] = useState<number | null>(1);

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="relative overflow-x-clip bg-[#faf7f0] py-12 sm:py-16 lg:py-20 w-full">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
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

        
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {faqCategories.map((category, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-2 text-[12px] font-medium tracking-wide transition-all duration-300 ${
                activeCategory === category
                  ? "border-[#ad8954] bg-[#ad8954] text-white shadow-md"
                  : "border-[#dfd5c7] bg-white text-[#29231f] hover:border-[#ad8954] hover:text-[#ad8954]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start"
          >
            <div className="overflow-hidden rounded-[22px] border border-[#eae5dd] bg-[#29231f] text-white shadow-[0_18px_45px_rgba(41,35,31,0.12)]">
              <div className="group relative h-[220px] w-full overflow-hidden">
                <Image
                  src={content.image}
                  alt={content.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#29231f] via-[#29231f]/30 to-transparent" />
                <div className="absolute bottom-4 left-6 flex items-center gap-2 rounded-full bg-[#ad8954] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  <HelpCircle size={13} />
                  {content.supportBadge}
                </div>
              </div>

              <div className="p-7 sm:p-8">
                <h3 className="font-serif text-[24px] font-semibold leading-snug">
                  {content.supportTitle}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#d6cec3]">
                  {content.supportDescription}
                </p>

                <div className="mt-6 space-y-3.5 border-t border-white/10 pt-5 text-[13px] text-[#e6dfd5]">
                  <div className="flex items-center gap-3">
                    <Phone size={15} className="text-[#ad8954]" />
                    <span>{content.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail size={15} className="text-[#ad8954]" />
                    <span>{content.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock size={15} className="text-[#ad8954]" />
                    <span>{content.hours}</span>
                  </div>
                </div>

                <Link
                  href={content.contactHref}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#ad8954] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[1.4px] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#957343]"
                >
                  {content.contactLabel}
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </motion.aside>

        
          <div className="space-y-4 lg:col-span-7">
            {filteredFaqs.length === 0 ? (
              <div className="rounded-[18px] border border-[#eae5dd] bg-white p-10 text-center">
                <p className="font-serif text-[20px] text-[#29231f]">
                  {content.noResultsTitle}
                </p>
                <p className="mt-1 text-[13px] text-[#817970]">
                  {content.noResultsDescription}
                </p>
              </div>
            ) : (
              filteredFaqs.map((faq, index) => {
                const isOpen = openId === faq.id;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.05 }}
                    className={`overflow-hidden rounded-[18px] border transition-all duration-300 ${
                      isOpen
                        ? "border-[#ad8954] bg-white shadow-[0_12px_30px_rgba(93,70,39,0.08)]"
                        : "border-[#eae5dd] bg-white/85 hover:border-[#ad8954]/50 hover:bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold transition-colors duration-300 ${
                            isOpen
                              ? "bg-[#ad8954] text-white"
                              : "bg-[#f4ebde] text-[#ad8954]"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-serif text-[18px] font-semibold leading-snug text-[#29231f] sm:text-[19px]">
                          {faq.question}
                        </span>
                      </div>

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-[#ad8954] bg-[#ad8954] text-white"
                            : "border-[#dfd5c7] text-[#29231f]"
                        }`}
                      >
                        <Plus size={16} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#f0ebe3] px-6 pb-6 pt-4 pl-[72px] text-[14px] leading-[1.85] text-[#6d655d]">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
