
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  UserRound,
  Leaf,
  Building2,
  HeartHandshake,
} from "lucide-react";
import { spaContentData } from "@/data";

export default function AboutSection() {
  const content = spaContentData.home.about;
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#faf6ed] py-8 sm:py-12 lg:py-12 w-full"
    >
      
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#d9c39d]/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 xl:gap-14 px-5 sm:px-8 lg:px-12 xl:px-12">

        
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[650px]"
        >
         
          <motion.div
            whileHover={{ scale: 1.015 }}
            transition={{ duration: 0.5 }}
            className="relative h-[310px] overflow-hidden rounded-[25px] sm:h-[390px] lg:h-[390px] xl:h-[420px]"
          >
            <Image
              src={content.image}
              alt={content.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-1000 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
          </motion.div>

          
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3 }}
            whileHover={{ y: -8, rotate: 1 }}
            className="absolute -bottom-5 right-0 z-10 h-[145px] w-[55%] overflow-hidden rounded-[22px] border-[5px] border-[#faf6ed] shadow-[0_12px_35px_rgba(61,43,22,0.13)] sm:-bottom-6 sm:right-0 sm:h-[190px] lg:h-[190px] xl:h-[205px]"
          >
            <Image
              src={content.secondaryImage}
              alt={content.secondaryImageAlt}
              fill
              sizes="(max-width: 1024px) 55vw, 28vw"
              className="object-cover transition-transform duration-1000 hover:scale-110"
            />
          </motion.div>

          
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            }}
            whileHover={{ scale: 1.08 }}
            className="absolute -right-1 top-[-18px] z-20 flex h-[112px] w-[112px] flex-col items-center justify-center rounded-full border border-[#e4d0ad] bg-[#f2e4ce] shadow-[0_8px_25px_rgba(70,49,23,0.10)] sm:right-[-5px] sm:top-[-12px] sm:h-[135px] sm:w-[135px] p-5"
          >
            <span className="font-serif text-[29px] font-semibold leading-none text-[#33271c] sm:text-[35px]">
              {content.experienceNumber}
            </span>

            <span className="mt-1 text-center font-serif text-[11px] leading-tight text-[#66543c] sm:text-[13px]">
              {content.experienceLabel}
            </span>

          
            <span className="absolute inset-[7px] rounded-full border border-dashed border-[#c7a777]/60" />
          </motion.div>

          
          <div className="pointer-events-none absolute -bottom-12 left-0 -z-10 h-28 w-28 rounded-full bg-[#ddc9a7]/20 blur-2xl" />
        </motion.div>

        
        <div className="grid grid-cols-1 items-center gap-9 pt-5 lg:grid-cols-[minmax(0,1fr)_190px] lg:gap-7 lg:pt-0 xl:grid-cols-[minmax(0,1fr)_205px] xl:gap-9">

        
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
        
            <div className="mb-4 flex items-center gap-3">
              <span className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#a48a60]">
                {content.eyebrow}
              </span>
            </div>

        
            <h2 className="font-serif text-[37px] leading-[1.12] tracking-[-1.5px] text-[#282119] sm:text-[45px] xl:text-[48px]">
              {content.titleFirst}
              <br />
              {content.titleSecond}
            </h2>

        
            <p className="mt-6 max-w-[470px] text-[13px] leading-[1.9] text-[#766c5f] sm:text-[14px]">
              {content.description}
            </p>

        
            <Link
              href={content.buttonHref}
              className="group mt-6 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#bb9356] to-[#d0ad76] px-7 py-3 text-[12px] font-semibold text-white shadow-[0_6px_18px_rgba(170,128,68,0.18)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_12px_25px_rgba(170,128,68,0.3)]"
            >
              {content.buttonLabel}

              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
