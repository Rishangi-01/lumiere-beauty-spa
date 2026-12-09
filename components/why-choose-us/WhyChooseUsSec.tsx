"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Flower2,
  Heart,
  Leaf,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { spaContentData } from "@/data";

const icons = { Leaf, Award, Heart, ShieldCheck, Users, Star };

export default function WhyChooseUsSec() {
  const content = spaContentData.whyChooseUs;

  return (
    <section className="relative overflow-hidden bg-[#faf7f0] py-12 sm:py-16 lg:py-20 w-full">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">

          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-[540px] pb-12 sm:pb-16">

              <div className="group relative h-[380px] w-[88%] overflow-hidden rounded-[24px] bg-[#eee7dd] shadow-[0_18px_45px_rgba(41,35,31,0.12)] sm:h-[460px]">
                <Image
                  src={content.images[0].src}
                  alt={content.images[0].alt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>


              <div className="group absolute bottom-0 right-0 h-[200px] w-[52%] overflow-hidden rounded-[20px] border-4 border-[#faf7f0] bg-[#eee7dd] shadow-[0_16px_38px_rgba(41,35,31,0.16)] sm:h-[240px]">
                <Image
                  src={content.images[1].src}
                  alt={content.images[1].alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>


              <div className="absolute left-5 top-5 flex items-center gap-3 rounded-2xl bg-[#29231f]/90 px-5 py-3.5 text-white shadow-lg backdrop-blur-md">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ad8954] text-white">
                  <Flower2 size={20} />
                </div>
                <div>
                  <span className="block font-serif text-[20px] font-semibold leading-none text-[#ad8954]">
                    {content.yearsValue}
                  </span>
                  <span className="mt-1 block text-[11px] uppercase tracking-wider text-[#e6dfd5]">
                    {content.yearsLabel}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>


          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[2.5px] text-[#ad8954]">
              <Sparkles size={14} />
              {content.eyebrow}
            </span>
            <h2 className="mt-2 font-serif text-[32px] font-semibold leading-[1.2] text-[#29231f] sm:text-[40px]">
              {content.title}
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.85] text-[#6d655d]">
              {content.description}
            </p>


            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {content.pillars.map((pillar, index) => {
                const Icon = icons[pillar.icon as keyof typeof icons];
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    className="group rounded-[18px] border border-[#eae5dd] bg-white p-5 shadow-[0_6px_20px_rgba(41,35,31,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#ad8954]/60 hover:shadow-[0_14px_30px_rgba(93,70,39,0.09)]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f4ebde] text-[#ad8954] transition-colors duration-300 group-hover:bg-[#ad8954] group-hover:text-white">
                      <Icon size={20} strokeWidth={1.6} />
                    </div>
                    <h3 className="mt-3.5 font-serif text-[19px] font-semibold text-[#29231f]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#6d655d]">
                      {pillar.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={content.primaryLink.href}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#ad8954] px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[1.5px] text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#957343] hover:shadow-lg"
              >
                {content.primaryLink.label}
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <Link
                href={content.secondaryLink.href}
                className="inline-flex items-center gap-2 rounded-full border border-[#dfd5c7] bg-white px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[1.4px] text-[#29231f] transition-all duration-300 hover:border-[#ad8954] hover:text-[#ad8954]"
              >
                {content.secondaryLink.label}
              </Link>
            </div>
          </motion.div>
        </div>


        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-16 grid grid-cols-2 gap-6 overflow-hidden rounded-[24px] bg-[#29231f] p-7 text-white shadow-[0_20px_50px_rgba(41,35,31,0.14)] sm:p-10 lg:grid-cols-4"
        >

          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15"
            style={{ backgroundImage: `url('${content.statsBackgroundImage}')` }}
          />

          {content.stats.map((stat, index) => {
            const Icon = icons[stat.icon as keyof typeof icons];
            return (
              <div
                key={index}
                className="group relative z-10 flex flex-col items-center text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#ad8954] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#ad8954] group-hover:text-white">
                  <Icon size={22} />
                </div>
                <span className="mt-3.5 font-serif text-[30px] font-semibold text-white sm:text-[34px]">
                  {stat.value}
                </span>
                <span className="mt-1 text-[12px] uppercase tracking-wider text-[#d6cec3]">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
