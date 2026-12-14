
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Flower2, Sparkles } from "lucide-react";
import { spaContentData } from "@/data";

const pricingContent = spaContentData.pricing;
const pricingItems = pricingContent.items;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

function PricingItem({
  item,
}: {
  item: (typeof pricingItems)[number];
}) {
  return (
    <motion.div
      variants={itemVariants}
      className="group relative flex min-w-0 items-center gap-3 border-b border-[#e9e2d8]/70 py-4 transition-all duration-500 hover:border-[#bb9356]/50 sm:gap-3.5 sm:py-5 lg:border-b-0 lg:py-4 w-full"
    >
      {/* IMAGE */}
      <div className="relative h-[62px] w-[62px] shrink-0 overflow-hidden rounded-[9px] bg-[#eee5d8] sm:h-[67px] sm:w-[67px]">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="67px"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-[#bb9356]/0 transition-colors duration-500 group-hover:bg-[#bb9356]/10" />
      </div>

      {/* SERVICE INFORMATION */}
      <div className="min-w-0 shrink-0">
        <h3 className="font-serif text-[15px] font-semibold text-[#29231f] transition-colors duration-300 group-hover:text-[#a48a60] sm:text-[18px]">
          {item.title}
        </h3>

        <p className="mt-1 text-[11px] text-[#98938e] sm:text-[13px]">
          {item.duration} {item.description}
        </p>
      </div>

      {/* DIVIDER LINE */}
      <div className="relative mx-1 hidden h-px min-w-[15px] flex-1 bg-[#e4e0da] sm:block">
        <div className="absolute left-0 top-0 h-full w-0 bg-gradient-to-r from-[#bb9356] to-[#d0ad76] transition-all duration-700 group-hover:w-full" />
      </div>

      {/* PRICE */}
      <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
        <span className="hidden text-[11px] text-[#98938e] sm:block sm:text-[12px]">
          {pricingContent.fromLabel}
        </span>

        <span className="font-serif text-[17px] text-[#29231f] transition-colors duration-300 group-hover:text-[#a48a60] sm:text-[19px]">
          {item.price}
        </span>
      </div>
    </motion.div>
  );
}

export default function PricingSection() {
  const leftItems = pricingItems.slice(0, 4);
  const rightItems = pricingItems.slice(4, 8);

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[#faf6ed] py-8 sm:py-12 lg:py-12 w-full"
    >
      {/* BACKGROUND DECORATIVE GLOW */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-[#d0ad76]/10 blur-[110px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#bb9356]/10 blur-[110px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-10 text-center sm:mb-14 lg:mb-16"
        >
          {/* LABEL */}
          <div className="mb-2 flex items-center justify-center gap-2">
            <Flower2
              size={17}
              strokeWidth={1.3}
              className="text-[#d09b9b]"
            />

            <span className="font-serif text-[14px] text-[#8f8277]">
              {pricingContent.eyebrow}
            </span>
          </div>

          {/* HEADING */}
          <h2 className="font-serif text-[35px] font-normal leading-tight tracking-[-1px] text-[#29231f] sm:text-[44px] md:text-[49px] lg:text-[52px]">
            {pricingContent.title}
          </h2>

          {/* DECORATIVE LINE */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-4 h-[2px] bg-gradient-to-r from-[#bb9356] to-[#d0ad76]"
          />
        </motion.div>

        {/* PRICING LISTS */}
        <div className="grid grid-cols-1 gap-x-10 lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">

          {/* LEFT COLUMN */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {leftItems.map((item, index) => (
              <PricingItem key={index} item={item} />
            ))}
          </motion.div>

          {/* RIGHT COLUMN */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {rightItems.map((item, index) => (
              <PricingItem key={index} item={item} />
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
