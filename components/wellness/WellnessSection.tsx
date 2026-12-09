"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Flower2, Heart, Sparkles } from "lucide-react";
import { spaContentData } from "@/data";

export default function WellnessSection() {
  const content = spaContentData.wellness;
  const benefitIcons: Record<string, typeof Flower2> = {
    Flower2,
    Heart,
    Sparkles,
  };
  const benefits = content.benefits;
  return (
    <section
      id="wellness"
      className="relative isolate w-full overflow-hidden bg-[#f8f5ee] py-16 sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute -right-36 top-10 -z-10 h-96 w-96 rounded-full bg-[#d8c6a5]/20 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-48 -left-32 -z-10 h-96 w-96 rounded-full bg-[#e8d9bf]/30 blur-[100px]" />

      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:px-12 xl:gap-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-[550px]"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-9 bg-[#b99a69]" />
            <span className="text-[10px] font-semibold uppercase tracking-[2.4px] text-[#92754b] sm:text-[11px]">
              {content.eyebrow}
            </span>
          </div>

          <h2 className="font-serif text-[43px] leading-[1.08] tracking-[-1.8px] text-[#30271f] sm:text-[54px] lg:text-[58px]">
            {content.titleFirst}
            <br />
            {content.titleSecond} <span className="italic text-[#a78653]">{content.titleHighlight}</span>
          </h2>

          <p className="mt-6 max-w-[470px] text-[14px] leading-[1.9] text-[#756b5e] sm:text-[15px]">
            {content.description}
          </p>

          <Link
            href={content.buttonHref}
            className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#33291f] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[1.2px] text-white shadow-[0_8px_24px_rgba(51,41,31,0.12)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#a78653] hover:shadow-[0_12px_28px_rgba(167,134,83,0.24)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a78653]"
          >
            {content.buttonLabel}
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          <div className="mt-12 grid gap-5 border-t border-[#ded5c7] pt-6 sm:grid-cols-3 sm:gap-4">
            {benefits.map((benefit, index) => {
              const Icon = benefitIcons[benefit.icon];

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <Icon
                    size={19}
                    strokeWidth={1.4}
                    aria-hidden="true"
                    className="mb-3 text-[#a78653] transition-transform duration-300 group-hover:-translate-y-1"
                  />
                  <h3 className="font-serif text-[16px] text-[#352b21]">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] leading-[1.65] text-[#7d7265]">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
          className="relative mx-auto w-full max-w-[590px] pb-10 pl-5 sm:pl-9"
        >
          <motion.div
            whileHover={{ scale: 1.015 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative h-[380px] overflow-hidden rounded-t-[190px] rounded-b-[22px] shadow-[0_24px_70px_rgba(73,55,33,0.16)] sm:h-[500px] sm:rounded-t-[260px] sm:rounded-b-[28px]"
          >
            <Image
              src={content.image}
              alt={content.imageAlt}
              fill
              sizes="(max-width: 1024px) 90vw, 48vw"
              className="object-cover transition-transform duration-1000 ease-out hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#251b12]/50 via-transparent to-transparent" />
            <div className="absolute bottom-7 left-7 text-white sm:bottom-9 sm:left-9">
              <span className="text-[9px] font-semibold uppercase tracking-[2px] text-[#ead8b8]">
                {content.captionEyebrow}
              </span>
              <p className="mt-2 font-serif text-[25px] sm:text-[30px]">
                {content.caption}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -18, y: 18 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.4 }}
            whileHover={{ y: -6, rotate: -1 }}
            className="absolute bottom-0 left-0 h-[125px] w-[43%] overflow-hidden rounded-[18px] border-[5px] border-[#f8f5ee] shadow-[0_12px_32px_rgba(49,37,23,0.18)] sm:h-[165px] sm:rounded-[22px] sm:border-[7px]"
          >
            <Image
              src={content.secondaryImage}
              alt={content.secondaryImageAlt}
              fill
              sizes="(max-width: 640px) 43vw, 250px"
              className="object-cover transition-transform duration-700 hover:scale-110"
            />
          </motion.div>

          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-0 top-7 flex items-center gap-3 rounded-full border border-[#eee4d4] bg-[#fffdf8]/95 px-4 py-3 shadow-[0_10px_28px_rgba(49,37,23,0.1)] backdrop-blur-sm sm:right-2 sm:top-12 sm:px-5 sm:py-3.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f0e5d2] text-[#987748]">
              <Sparkles size={17} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="pr-1">
              <span className="block text-[8px] font-semibold uppercase tracking-[1.5px] text-[#a18760]">
                {content.invitationEyebrow}
              </span>
              <span className="mt-0.5 block font-serif text-[15px] text-[#382e24]">
                {content.invitation}
              </span>
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}