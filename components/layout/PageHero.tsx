"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { spaContentData } from "@/data";

type PageHeroName = keyof typeof spaContentData.pageHero.titles;

export default function PageHero({ page }: { page: PageHeroName }) {
  const { image, imageAlt, homeLabel, homeHref, breadcrumbLabel, titles } =
    spaContentData.pageHero;
  const title = titles[page];

  return (
    <section className="relative isolate flex min-h-[220px] items-center justify-center overflow-hidden bg-[#211811] sm:min-h-[250px] lg:min-h-[290px] w-full py-20">
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <motion.div
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </div>

      <div className="absolute inset-0 -z-10 bg-black/65" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#21170f]/40 via-transparent to-[#21170f]/40" />

      <div className="relative z-10 mx-auto flex w-full flex-col items-center px-5 py-12 text-center sm:py-14 lg:py-16">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-serif text-[42px] font-medium leading-tight tracking-[-1px] text-white sm:text-[52px] md:text-[58px] lg:text-[60px]"
        >
          {title}
        </motion.h1>

        <motion.nav
          aria-label={breadcrumbLabel}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-3 flex items-center justify-center gap-2.5 text-[13px] sm:text-[14px]"
        >
          <Link
            href={homeHref}
            className="text-[#e2a59a] transition-all duration-300 hover:text-white"
          >
            {homeLabel}
          </Link>
          <ChevronRight size={15} strokeWidth={2} className="text-white" />
          <span className="text-white transition-colors duration-300 hover:text-[#e2a59a]">
            {title}
          </span>
        </motion.nav>
      </div>

      <div className="absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-[#bd9860]/60 to-transparent" />
    </section>
  );
}
