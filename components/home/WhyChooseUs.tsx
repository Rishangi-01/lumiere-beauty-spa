
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Flower2,
  Gem,
  Leaf,
  Heart,
  ArrowRight,
} from "lucide-react";
import { spaContentData } from "@/data";

const featureIcons: Record<string, typeof Flower2> = {
  Flower2,
  Gem,
  Leaf,
  Heart,
};

export default function WhyChooseUs() {
  const content = spaContentData.home.whyChooseUs;
  const features = content.features;
  return (
    <section
      id="why-choose-us"
      className="relative isolate overflow-hidden bg-[#faf7f0] py-8 sm:py-12 lg:py-12 w-full"
    >
      
      <div className="pointer-events-none absolute left-0 top-0 -z-10 h-64 w-64 rounded-full bg-[#d9c39d]/15 blur-[100px]" />

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10 xl:px-12">

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.5fr] lg:gap-8 xl:grid-cols-[0.95fr_1.65fr]">

      
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10"
          >
      
            <div className="mb-4 flex items-center gap-3">
              <span className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#8a7758]">
                {content.eyebrow}
              </span>

              <span className="h-px w-9 bg-[#c6a571]" />
            </div>

      
            <h2 className="font-serif text-[37px] leading-[1.12] tracking-[-1.4px] text-[#2c241c] sm:text-[43px] lg:text-[38px] xl:text-[43px]">
              {content.titleFirst}
              <br />
              {content.titleSecond}{" "}
              <span className="italic text-[#a98550]">
                {content.titleHighlight}
              </span>
            </h2>

      
            <p className="mt-4 max-w-[390px] text-[13px] leading-[1.7] text-[#776d60] sm:text-[14px]">
              {content.description}
            </p>

      
            <Link
              href={content.buttonHref}
              className="group mt-5 inline-flex items-center gap-2 rounded-full border border-[#c6a571] px-5 py-2.5 text-[11px] font-semibold text-[#53432e] transition-all duration-500 hover:-translate-y-1 hover:bg-[#bd985f] hover:text-white hover:shadow-[0_8px_20px_rgba(173,132,72,0.2)]"
            >
              {content.buttonLabel}

              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>

      
          <div className="relative z-10 grid grid-cols-2 gap-y-8 sm:grid-cols-4 sm:gap-y-0 lg:pr-16 xl:pr-20">

            {features.map((feature, index) => {
              const Icon = featureIcons[feature.icon];

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.15,
                  }}
                  whileHover={{ y: -7 }}
                  className={`group relative flex flex-col items-center justify-center px-3 text-center ${
                    index !== 0
                      ? "sm:border-l sm:border-[#e4d8c5]"
                      : ""
                  }`}
                >
      
                  <div className="mb-4 flex h-[48px] w-[48px] items-center justify-center rounded-full text-[#ad8c54] transition-all duration-500 group-hover:scale-110 group-hover:bg-[#f0e5d2] group-hover:shadow-[0_5px_18px_rgba(173,140,84,0.13)]">
                    <Icon
                      size={34}
                      strokeWidth={1.25}
                      className="transition-transform duration-500 group-hover:rotate-[-8deg]"
                    />
                  </div>

      
                  <h3 className="font-serif text-[14px] font-semibold leading-[1.4] text-[#352a20] transition-colors duration-300 group-hover:text-[#a6814c] sm:text-[13px] lg:text-[13px] xl:text-[14px]">
                    {feature.title}
                  </h3>

      
                  <p className="mt-1.5 text-[11px] leading-[1.5] text-[#796f62] sm:text-[10px] lg:text-[10px] xl:text-[11px]">
                    {feature.description}
                  </p>

      
                  <span className="mt-3 h-[1px] w-0 bg-[#bd985f] transition-all duration-500 group-hover:w-10" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      
      <motion.div
        initial={{ opacity: 0, x: 45 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="pointer-events-none absolute -right-8 -top-5 hidden h-[230px] w-[180px] opacity-70 lg:block xl:h-[270px] xl:w-[210px]"
      >
        <Image
          src="/images/spa-leaves.webp"
          alt=""
          fill
          sizes="210px"
          className="object-contain object-right"
        />
      </motion.div>

      
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#d9c7a8]/60 to-transparent" />
    </section>
  );
}
