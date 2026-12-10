
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import { spaContentData } from "@/data";

import "swiper/css";

const ServicesCarousel = dynamic(() => import("./ServicesCarousel"), {
  ssr: false,
});

export default function ServicesSection() {
  const content = spaContentData.home.services;
  const services = content.items;
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#faf7f0] py-8 sm:py-12 lg:py-12"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:px-12 xl:px-12 lg:grid-cols-[310px_minmax(0,1fr)] lg:gap-8 lg:pl-16 lg:pr-0 xl:grid-cols-[340px_minmax(0,1fr)] xl:gap-10 xl:pl-20">

        
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
       
          <div className="mb-5 flex items-center gap-3">
            <span className="text-[11px] font-bold uppercase tracking-[2.5px] text-[#75674f]">
              {content.eyebrow}
            </span>

            <span className="h-[1px] w-10 bg-[#c4a16a]" />
          </div>

       
          <h2 className="max-w-[380px] font-serif text-[38px] leading-[1.13] tracking-[-1.4px] text-[#29221b] sm:text-[46px] lg:text-[42px] xl:text-[46px]">
            {content.titleFirst}
            <br />
            {content.titleSecond}{" "}
            <span className="italic text-[#ad8954]">{content.titleHighlight}</span>
          </h2>

       
          <p className="mt-5 max-w-[370px] text-[14px] leading-[1.85] text-[#746b60] sm:text-[15px]">
            {content.description}
          </p>

       
          <Link
            href={content.buttonHref}
            className="group mt-7 inline-flex items-center gap-3 rounded-full border border-[#c8aa7c] px-6 py-3 text-[12px] font-semibold tracking-wide text-[#51432f] transition-all duration-500 hover:border-[#b28a50] hover:bg-[#bd985f] hover:text-white hover:shadow-[0_8px_25px_rgba(177,138,80,0.2)]"
          >
            {content.buttonLabel}

            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

       
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
          className="min-w-0 w-full overflow-hidden"
        >
          <ServicesCarousel
            services={services}
            cardAction={content.cardAction}
          />
        </motion.div>
      </div>
    </section>
  );
}
