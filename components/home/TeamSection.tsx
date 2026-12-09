
"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import {
  Flower2,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { useRef } from "react";
import type { Swiper as SwiperType } from "swiper";
import { spaContentData } from "@/data";

import "swiper/css";

const TeamCarousel = dynamic(() => import("./TeamCarousel"), { ssr: false });

export default function TeamSection() {
  const content = spaContentData.home.team;
  const teamMembers = content.members;
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section
      id="team"
      className="relative overflow-hidden bg-[#faf7f0] py-8 sm:py-12 lg:py-12 w-full"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">

        
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-10 sm:mb-12"
        >
          <div className="mb-2 flex items-center gap-2">
            <Flower2
              size={17}
              strokeWidth={1.3}
              className="text-[#ad8954]"
            />

            <span className="font-serif text-[15px] text-[#8d8177]">
              {content.eyebrow}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <h2 className="font-serif text-[38px] leading-tight tracking-[-1.5px] text-[#29231f] sm:text-[48px] md:text-[54px] lg:text-[58px]">
              {content.title}
            </h2>

        
            <div className="hidden shrink-0 items-center gap-2 sm:flex">
              <button
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label={content.previousLabel}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ad8954] text-[#ad8954] transition-all duration-300 hover:border-[#ad8954] hover:bg-[#ad8954] hover:text-white"
              >
                <ArrowLeft size={17} />
              </button>

              <button
                onClick={() => swiperRef.current?.slideNext()}
                aria-label={content.nextLabel}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ad8954] text-[#ad8954] transition-all duration-300 hover:border-[#ad8954] hover:bg-[#ad8954] hover:text-white"
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </motion.div>

        
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9 }}
        >
          <TeamCarousel
            teamMembers={teamMembers}
            socialLabelTemplate={content.socialLabelTemplate}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
          />
        </motion.div>

        
        <div className="mt-5 flex justify-center gap-3 sm:hidden">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label={content.previousLabel}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ddcdbb] text-[#ad8954] transition hover:bg-[#ad8954] hover:text-white"
          >
            <ArrowLeft size={17} />
          </button>

          <button
            onClick={() => swiperRef.current?.slideNext()}
            aria-label={content.nextLabel}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ddcdbb] text-[#ad8954] transition hover:bg-[#ad8954] hover:text-white"
          >
            <ArrowRight size={17} />
          </button>
        </div>

      </div>
    </section>
  );
}
