
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { spaContentData } from "@/data";

const qualityContent = spaContentData.qualityServices;
const qualityServices = qualityContent.items;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

export default function QualityServices() {
  return (
    <section className="relative isolate overflow-hidden bg-[#faf6ed] py-8 sm:py-12 lg:py-12 w-full">

      
      <div className="pointer-events-none absolute left-0 top-0 z-20 h-[55px] w-full">
        <Image
          src={qualityContent.overlayImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="rotate-180 object-fill"
        />
      </div>

      
      <div className="pointer-events-none absolute bottom-0 left-0 z-20 h-[55px] w-full">
        <Image
          src={qualityContent.overlayImage}
          alt=""
          fill
          sizes="100vw"
          className="object-fill"
        />
      </div>

      
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="pointer-events-none absolute -bottom-5 -left-12 -z-0 hidden h-[370px] w-[280px] opacity-90 lg:block xl:h-[420px] xl:w-[320px]"
      >
        <Image
          src={qualityContent.decorationImage}
          alt=""
          fill
          sizes="320px"
          className="object-contain object-left-bottom"
        />
      </motion.div>

      {/* TOP RIGHT LEAF DECORATION */}
      <motion.div
        initial={{ opacity: 0, x: 35, rotate: -10 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="pointer-events-none absolute -right-12 -top-8 -z-0 hidden h-[150px] w-[220px] opacity-80 lg:block"
      >
        <Image
          src={qualityContent.leafImage}
          alt=""
          fill
          sizes="220px"
          className="object-contain object-right-top"
        />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-8 max-w-[650px] text-center sm:mb-12 lg:mb-12"
        >
          {/* SUB HEADING */}
          <div className="mb-3 flex items-center justify-center gap-2">
            <Image
              src={qualityContent.eyebrowImage}
              alt=""
              width={17}
              height={17}
              className="object-contain"
            />

            <span className="font-serif text-[14px] text-[#a48a60]">
              {qualityContent.eyebrow}
            </span>
          </div>

          {/* MAIN HEADING */}
          <h2 className="font-serif text-[34px] font-normal leading-[1.2] tracking-[-0.8px] text-[#29231f] sm:text-[42px] md:text-[46px] lg:text-[48px]">
            {qualityContent.titleFirst}
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            {qualityContent.titleSecond}
          </h2>

          {/* DECORATIVE LINE */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 55 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-5 h-[2px] bg-gradient-to-r from-[#bb9356] to-[#d0ad76]"
          />
        </motion.div>

        {/* SERVICE FEATURES */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto grid max-w-[1000px] grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-4 lg:gap-7"
        >
          {qualityServices.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group flex flex-col items-center text-center"
            >
              {/* ICON CIRCLE */}
              <motion.div
                whileHover={{
                  y: -9,
                  rotate: 5,
                  scale: 1.07,
                }}
                transition={{
                  type: "spring",
                  stiffness: 250,
                  damping: 14,
                }}
                className="relative mb-5 flex h-[112px] w-[112px] items-center justify-center rounded-full bg-white shadow-[0_5px_25px_rgba(164,138,96,0.04)] transition-all duration-500 group-hover:bg-[#fffaf1] group-hover:shadow-[0_12px_35px_rgba(164,138,96,0.16)] sm:h-[120px] sm:w-[120px]"
              >
                {/* GOLD CIRCLE BORDER */}
                <div className="absolute inset-[5px] rounded-full border border-transparent transition-all duration-500 group-hover:border-[#d0ad76]/50" />

                {/* SERVICE IMAGE ICON */}
                <div className="relative h-[73px] w-[73px] transition-transform duration-500 group-hover:scale-110">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="63px"
                    className="object-contain"
                  />
                </div>
              </motion.div>

              {/* SERVICE TITLE */}
              <h3 className="font-serif text-[18px] font-semibold text-[#29231f] transition-colors duration-300 group-hover:text-[#a48a60] sm:text-[19px]">
                {service.title}
              </h3>

              {/* SERVICE DESCRIPTION */}
              <p className="mt-3 max-w-[245px] text-[12px] leading-[1.9] text-[#8b8277] sm:text-[12px]">
                {service.description}
              </p>

              {/* HOVER DECORATION */}
              <div className="mt-3 h-[1px] w-0 bg-gradient-to-r from-[#bb9356] to-[#d0ad76] transition-all duration-500 group-hover:w-12" />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
