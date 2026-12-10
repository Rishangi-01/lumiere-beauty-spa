
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Flower2,
  Leaf,
  Sparkles,
  Waves,
} from "lucide-react";
import { spaContentData } from "@/data";

const ITEMS_PER_PAGE = 6;

export default function ServicesSection() {
  const content = spaContentData.home.services;
  const services = content.items;
  const serviceIcons: Record<string, typeof Flower2> = {
    Flower2,
    Leaf,
    Sparkles,
    Waves,
  };
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(services.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedServices = services.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <section
      id="team"
      className="relative overflow-hidden bg-[#faf7f0] py-8 sm:py-12 lg:py-12 w-full"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
          {paginatedServices.map((service, index) => {
            const Icon = serviceIcons[service.icon];

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                className="group relative h-full overflow-hidden rounded-[17px] bg-[#f4ebde] shadow-[0_5px_22px_rgba(93,70,39,0.045)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_18px_35px_rgba(93,70,39,0.13)]"
              >
                
                <Link
                  href={content.detailHref}
                  className="relative block h-[155px] overflow-hidden sm:h-[165px] xl:h-[165px]"
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 85vw, (max-width: 1024px) 40vw, 25vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/10" />
                </Link>

                <div className="relative z-10 -mt-[27px] flex justify-center">
                  <div className="flex h-[54px] w-[54px] items-center justify-center rounded-full border border-[#d2b888] bg-[#faf4e9] text-[#ad8b53] shadow-[0_4px_12px_rgba(0,0,0,0.06)] transition-all duration-500 group-hover:rotate-[12deg] group-hover:scale-110 group-hover:bg-[#bd985f] group-hover:text-white">
                    <Icon
                      size={24}
                      strokeWidth={1.35}
                      className="transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>

                <div className="px-4 pb-6 pt-3 text-center sm:px-3 xl:px-4">
                  <h3 className="font-serif text-[19px] leading-tight text-[#30251d] transition-colors duration-300 group-hover:text-[#a6814d] xl:text-[18px]">
                    {service.title}
                  </h3>

                  <p className="mx-auto mt-2 max-w-[190px] text-[12px] leading-[1.6] text-[#766c60]">
                    {service.description}
                  </p>

                  <Link
                    href={content.detailHref}
                    className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#a78350] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 translate-y-2"
                  >
                    {content.cardAction}
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              aria-label={content.previousPageLabel}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd5c7] bg-white text-[#30251d] transition-colors duration-300 hover:border-[#ad8b53] hover:bg-[#ad8b53] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#dfd5c7] disabled:hover:bg-white disabled:hover:text-[#30251d]"
            >
              <ChevronLeft size={16} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentPage(page)}
                aria-label={content.pageLabelTemplate.replace("{page}", String(page))}
                aria-current={currentPage === page ? "page" : undefined}
                className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-medium transition-colors duration-300 ${
                  currentPage === page
                    ? "border-[#ad8b53] bg-[#ad8b53] text-white"
                    : "border-[#dfd5c7] bg-white text-[#30251d] hover:border-[#ad8b53] hover:text-[#ad8b53]"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              aria-label={content.nextPageLabel}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd5c7] bg-white text-[#30251d] transition-colors duration-300 hover:border-[#ad8b53] hover:bg-[#ad8b53] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#dfd5c7] disabled:hover:bg-white disabled:hover:text-[#30251d]"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
