
"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Play,
  X,
  Sparkles,
} from "lucide-react";
import { spaContentData } from "@/data";

export default function HeroSection() {
  const content = spaContentData.home.hero;
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      <section className="relative isolate min-h-[650px] overflow-hidden bg-[#f8f0e5] lg:min-h-[690px] w-full">

        
        <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#e9d4b5]/30 blur-[100px]" />

        
        <div className="absolute inset-y-0 right-0 hidden w-[56%] lg:block">
          <Image
            src={content.desktopImage}
            alt={content.desktopImageAlt}
            fill
            priority
            sizes="56vw"
            className="object-cover object-center"
          />

        
          <div className="absolute inset-0 bg-gradient-to-r from-[#f8f0e5] via-[#f8f0e5]/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#f8f0e5]/10 to-transparent" />
        </div>

        
        <div className="relative z-10 mx-auto flex min-h-[650px] max-w-[1440px] items-center px-6 py-20 sm:px-10 lg:min-h-[690px] lg:px-16 xl:px-20">

          <div className="w-full max-w-[580px]">

        
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-6 flex items-center gap-3"
            >
              <Sparkles size={15} className="text-[#b88c4a]" />

              <span className="text-[10px] font-semibold uppercase tracking-[3px] text-[#806b4c] sm:text-xs">
                {content.eyebrow}
              </span>

              <span className="h-[1px] w-7 bg-[#c7a46d]" />

              <span className="text-[10px] font-semibold uppercase tracking-[2px] text-[#806b4c] sm:text-xs">
                {content.eyebrowSecondary}
              </span>
            </motion.div>

        
            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="font-serif text-[48px] leading-[1.08] tracking-[-2px] text-[#241c16] sm:text-[62px] md:text-[70px] lg:text-[64px] xl:text-[72px]"
            >
              {content.titleFirst}
              <br />
              {content.titleSecond}{" "}
              <span className="italic text-[#a47d47]">
                {content.titleHighlight}
              </span>
            </motion.h1>

        
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-6 max-w-[430px] text-[15px] leading-[1.8] text-[#75695e] sm:text-[16px]"
            >
              {content.description}
            </motion.p>

        
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-8 flex flex-wrap items-center gap-5 sm:gap-7"
            >
              <a
                href={content.buttonHref}
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#bd965a] to-[#d0aa70] px-7 py-4 text-[12px] font-semibold tracking-wide text-white shadow-[0_8px_25px_rgba(166,125,65,0.18)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(166,125,65,0.3)]"
              >
                {content.buttonLabel}

                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </motion.div>

          </div>
        </div>

        
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative mx-5 mb-7 h-[300px] overflow-hidden rounded-[24px] sm:mx-10 sm:h-[380px] lg:hidden"
        >
          <Image
            src={content.mobileImage}
            alt={content.mobileImageAlt}
            fill
            sizes="100vw"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
        </motion.div>

        
        <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#c7a46d]/50 to-transparent" />

      </section>

      
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-5 backdrop-blur-sm"
            onClick={() => setVideoOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-[#f8f0e5] p-3"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setVideoOpen(false)}
                aria-label="Close video"
                className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#33271d] shadow-md transition hover:bg-[#bd965a] hover:text-white"
              >
                <X size={19} />
              </button>

              <div className="flex aspect-video items-center justify-center rounded-xl bg-[#e8d8c3]">
                <p className="px-6 text-center font-serif text-2xl text-[#594630]">
                  {content.videoPlaceholder}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
