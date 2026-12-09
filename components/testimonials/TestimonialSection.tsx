"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
    ChevronLeft,
    ChevronRight,
    Quote,
    Sparkles,
    Star,
} from "lucide-react";
import { spaContentData } from "@/data";

const ITEMS_PER_PAGE = 3;

export default function TestimonialSection() {
    const testimonials = spaContentData.testimonials;
    const controls = spaContentData.testimonialControls;
    const [featuredIndex, setFeaturedIndex] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);

    const featured = testimonials[featuredIndex];
    const totalPages = Math.ceil(testimonials.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedTestimonials = testimonials.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    const handlePrevFeatured = () => {
        setFeaturedIndex(
            (prev) => (prev - 1 + testimonials.length) % testimonials.length
        );
    };

    const handleNextFeatured = () => {
        setFeaturedIndex((prev) => (prev + 1) % testimonials.length);
    };

    return (
        <section className="relative overflow-hidden bg-[#faf7f0] py-12 sm:py-16 lg:py-20 w-full">
            <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">


                {/* <div className="relative mx-auto mt-10 max-w-4xl overflow-hidden rounded-[24px] border border-[#eae5dd] bg-[#29231f] p-7 text-white shadow-[0_20px_50px_rgba(41,35,31,0.14)] sm:p-10 lg:p-12">
                    <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#ad8954]/20 blur-3xl" />
                    <Quote
                        size={64}
                        className="absolute right-8 top-8 text-[#ad8954]/15"
                    />

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={featured.id}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.35 }}
                            className="relative z-10 flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left"
                        >
                            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#ad8954] shadow-lg sm:h-24 sm:w-24">
                                <Image
                                    src={featured.image}
                                    alt={featured.name}
                                    fill
                                    className="object-cover object-top"
                                />
                            </div>

                            <div className="flex-1">
                                <div className="flex items-center justify-center gap-1 sm:justify-start">
                                    {Array.from({ length: featured.rating }).map((_, index) => (
                                        <Star
                                            key={index}
                                            size={15}
                                            className="fill-[#ad8954] text-[#ad8954]"
                                        />
                                    ))}
                                </div>

                                <p className="mt-4 font-serif text-[19px] italic leading-[1.65] text-[#f5efe6] sm:text-[22px]">
                                    “{featured.quote}”
                                </p>

                                <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:justify-start">
                                    <span className="font-serif text-[18px] font-semibold text-white">
                                        {featured.name}
                                    </span>
                                    <span className="text-[12px] text-[#ad8954]">
                                        • {featured.treatment}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>


                    <div className="relative z-10 mt-6 flex items-center justify-center gap-3 sm:justify-end">
                        <button
                            type="button"
                            onClick={handlePrevFeatured}
                            aria-label={controls.previousFeaturedLabel}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-[#ad8954] hover:bg-[#ad8954]"
                        >
                            <ChevronLeft size={16} />
                        </button>
                        <button
                            type="button"
                            onClick={handleNextFeatured}
                            aria-label={controls.nextFeaturedLabel}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-[#ad8954] hover:bg-[#ad8954]"
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div> */}


                <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                    {paginatedTestimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.55, delay: index * 0.08 }}
                            className="group relative flex h-full flex-col justify-between rounded-[20px] border border-[#eae5dd] bg-white p-7 shadow-[0_6px_24px_rgba(41,35,31,0.04)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#ad8954]/60 hover:shadow-[0_18px_38px_rgba(93,70,39,0.1)]"
                        >
                            <div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1">
                                        {Array.from({ length: item.rating }).map((_, index) => (
                                            <Star
                                                key={index}
                                                size={14}
                                                className="fill-[#ad8954] text-[#ad8954]"
                                            />
                                        ))}
                                    </div>
                                    <Quote
                                        size={26}
                                        className="text-[#eae5dd] transition-colors duration-300 group-hover:text-[#ad8954]/40"
                                    />
                                </div>

                                <span className="mt-4 inline-block rounded-full bg-[#f4ebde] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-[#ad8954]">
                                    {item.treatment}
                                </span>

                                <p className="mt-4 text-[14px] leading-[1.85] text-[#6d655d]">
                                    “{item.quote}”
                                </p>
                            </div>

                            <div className="mt-6 flex items-center gap-3.5 border-t border-[#f0ebe3] pt-5">
                                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#dfd5c7] bg-[#eee7dd]">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover object-top transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>
                                <div>
                                    <h3 className="font-serif text-[17px] font-semibold text-[#29231f] transition-colors group-hover:text-[#ad8954]">
                                        {item.name}
                                    </h3>
                                    <p className="text-[12px] text-[#817970]">{item.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="mt-12 flex items-center justify-center gap-2">
                        <button
                            type="button"
                            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                            aria-label={controls.previousPageLabel}
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd5c7] bg-white text-[#29231f] transition-colors duration-300 hover:border-[#ad8954] hover:bg-[#ad8954] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#dfd5c7] disabled:hover:bg-white disabled:hover:text-[#29231f]"
                        >
                            <ChevronLeft size={16} />
                        </button>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setCurrentPage(page)}
                                aria-label={controls.pageLabelTemplate.replace("{page}", String(page))}
                                aria-current={currentPage === page ? "page" : undefined}
                                className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-medium transition-colors duration-300 ${currentPage === page
                                    ? "border-[#ad8954] bg-[#ad8954] text-white"
                                    : "border-[#dfd5c7] bg-white text-[#29231f] hover:border-[#ad8954] hover:text-[#ad8954]"
                                    }`}
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            type="button"
                            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages}
                            aria-label={controls.nextPageLabel}
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd5c7] bg-white text-[#29231f] transition-colors duration-300 hover:border-[#ad8954] hover:bg-[#ad8954] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#dfd5c7] disabled:hover:bg-white disabled:hover:text-[#29231f]"
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
