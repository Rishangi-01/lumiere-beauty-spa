"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Quote,
  Sparkles,
} from "lucide-react";
import { blogDetailsSectionData } from "@/data";

const { article, recentPosts, recentPostsHeading, cta, initialComments } =
  blogDetailsSectionData;

export default function BlogDetailsSec() {
  const [, setSearchQuery] = useState("");
  const [comments, setComments] = useState(initialComments);

  return (
    <section className="relative overflow-x-clip bg-[#faf7f0] py-8 sm:py-12 lg:py-12 w-full">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">

          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-8"
          >

            <div className="group relative h-[280px] w-full overflow-hidden rounded-[18px] bg-[#eee7dd] shadow-[0_12px_35px_rgba(41,35,31,0.08)] sm:h-[380px] lg:h-[460px]">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />


              <div className="absolute bottom-5 left-5 z-10 flex h-[70px] w-[64px] flex-col items-center justify-center rounded-lg bg-[#ad8954] text-white shadow-lg transition-transform duration-500 group-hover:-translate-y-1">
                <span className="font-serif text-[26px] font-semibold leading-none">
                  {article.day}
                </span>
                <span className="mt-1 text-[10px] font-medium tracking-widest">
                  {article.month}
                </span>
              </div>
            </div>


            <h1 className="mt-6 font-serif text-[28px] font-semibold leading-[1.3] tracking-[-0.4px] text-[#29231f] sm:text-[34px] lg:text-[40px]">
              {article.title}
            </h1>

            <p className="mt-5 text-[15px] leading-[1.9] text-[#6d655d]">
              {article.paragraphs[0]}
            </p>

            <p className="mt-4 text-[15px] leading-[1.9] text-[#6d655d]">
              {article.paragraphs[1]}
            </p>


            <motion.blockquote
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative my-8 overflow-hidden rounded-r-[14px] border-l-4 border-[#ad8954] bg-[#f4ebde] p-6 sm:p-8"
            >
              <Quote
                size={36}
                className="absolute right-6 top-5 text-[#ad8954]/20"
              />
              <p className="relative z-10 font-serif text-[19px] italic leading-[1.65] text-[#29231f] sm:text-[21px]">
                {article.quote}
              </p>
              <footer className="mt-3 text-[12px] font-semibold uppercase tracking-[1.5px] text-[#ad8954]">
                {article.quoteFooter}
              </footer>
            </motion.blockquote>


            <h2 className="mt-8 font-serif text-[24px] font-semibold text-[#29231f]">
              {article.sectionHeading}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.9] text-[#6d655d]">
              {article.sectionDescription}
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {article.features.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-[#eae5dd] bg-white/70 p-3.5 text-[13.5px] text-[#4a433d] transition-all duration-300 hover:border-[#ad8954]/60 hover:bg-white hover:shadow-sm"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-[#ad8954]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.article>


          <aside className="space-y-8 lg:col-span-4 lg:sticky lg:top-24 lg:self-start">


            <div className="rounded-[18px] border border-[#eae5dd] bg-white p-6 shadow-sm">
              <h3 className="font-serif text-[20px] font-semibold text-[#29231f]">
                {recentPostsHeading}
              </h3>
              <div className="mt-5 space-y-4">
                {recentPosts.map((post, index) => (
                  <Link
                    key={index}
                    href={post.slug}
                    className="group flex items-center gap-3.5"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#eee7dd]">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] text-[#ad8954]">
                        {post.date}
                      </span>
                      <h4 className="mt-0.5 line-clamp-2 font-serif text-[14px] font-medium leading-snug text-[#29231f] transition-colors group-hover:text-[#ad8954]">
                        {post.title}
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>


            <div className="relative overflow-hidden rounded-[18px] bg-[#29231f] p-7 text-white shadow-lg">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#ad8954]/20 blur-2xl" />
              <Sparkles size={26} className="text-[#ad8954]" />
              <h3 className="mt-4 font-serif text-[22px] font-semibold leading-snug">
                {cta.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#d6cec3]">
                {cta.description}
              </p>
              <Link
                href={cta.href}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#ad8954] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[1.4px] text-white transition-all duration-300 hover:bg-[#957343]"
              >
                {cta.label}
                <ArrowRight size={14} />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
