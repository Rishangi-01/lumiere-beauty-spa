
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CalendarDays,
  CircleUserRound,
  ArrowRight,
  ArrowRightCircle,
  Flower2,
} from "lucide-react";
import { spaContentData } from "@/data";

export default function BlogSection() {
  const content = spaContentData.home.blog;
  const blogs = content.posts.slice(0, 3);
  return (
    <section
      id="blog"
      className="relative overflow-hidden bg-[#faf7f0] py-8 sm:py-12 lg:py-12 w-full"
    >
       
      <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full border border-[#d8b7a5]/20" />
      <div className="pointer-events-none absolute -left-16 top-16 h-52 w-52 rounded-full border border-[#d8b7a5]/20" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">

        
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end"
        >
          <div>
      
            <div className="mb-3 flex items-center gap-2">
              <Flower2
                size={17}
                strokeWidth={1.3}
                className="text-[#c69b88]"
              />

              <span className="font-serif text-[15px] text-[#8d8177]">
                {content.eyebrow}
              </span>

              <span className="h-px w-8 bg-[#c69b88]" />
            </div>

      
            <h2 className="font-serif text-[38px] leading-tight tracking-[-1.4px] text-[#29231f] sm:text-[48px] lg:text-[54px]">
              {content.titleFirst}{" "}
              <span className="italic text-[#ad8954]">
                {content.titleHighlight}
              </span>
            </h2>

            <p className="mt-3 max-w-[500px] text-[13px] leading-7 text-[#817970] sm:text-[14px]">
              {content.description}
            </p>
          </div>

      
          <Link
            href="/blog"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full border border-[#ad8954] px-6 py-3 text-[12px] font-semibold tracking-wide text-[#5a473c] transition-all duration-500 hover:-translate-y-1 hover:border-[#ad8954] hover:bg-[#ad8954] hover:text-white hover:shadow-[0_10px_25px_rgba(198,142,129,0.2)]"
          >
            {content.buttonLabel}

            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

      
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">

          {blogs.map((blog, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              className="group flex h-full flex-col"
            >
      
              <Link
                href={blog.href}
                className="relative block h-[235px] overflow-hidden bg-[#eee7dd] sm:h-[220px] lg:h-[235px] xl:h-[260px]"
              >
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />

      
                <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/10" />

      
                <div className="absolute bottom-0 left-6 z-10 flex h-[65px] w-[60px] flex-col items-center justify-center bg-[#ad8954] text-white shadow-md transition-all duration-500 group-hover:-translate-y-2 group-hover:bg-[#ad8954]">
                  <span className="font-serif text-[25px] font-semibold leading-none">
                    {blog.date}
                  </span>

                  <span className="mt-1 text-[9px] font-medium tracking-wider">
                    {blog.month}
                  </span>
                </div>
              </Link>

      
              <div className="flex flex-1 flex-col pt-4">

      
                <Link href={blog.href}>
                  <h3 className="font-serif text-[20px] font-semibold leading-[1.4] tracking-[-0.3px] text-[#29231f] transition-colors duration-300 group-hover:text-[#ad8954] sm:text-[19px] lg:text-[20px]">
                    {blog.title}
                  </h3>
                </Link>

      
                <p className="mt-3 text-[13px] leading-[1.95] text-[#817970]">
                  {blog.description}
                </p>

      
                <div className="mt-auto pt-5">
                  <Link
                    href={blog.href}
                    className="group/link inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[1.2px] text-[#34302d] transition-colors duration-300 hover:text-[#ad8954]"
                  >
                    <ArrowRightCircle
                      size={14}
                      fill="currentColor"
                      className="text-[#34302d] transition-all duration-300 group-hover/link:translate-x-1 group-hover/link:text-[#ad8954]"
                    />

                    {content.readLabel}

                    <ArrowRight
                      size={13}
                      className="ml-0.5 opacity-0 transition-all duration-300 group-hover/link:translate-x-1 group-hover/link:opacity-100"
                    />
                  </Link>
                </div>
              </div>

      
              <div className="mt-5 h-px w-full bg-[#eae5dd] transition-all duration-500 group-hover:bg-[#ad8954]" />
            </motion.article>
          ))}

        </div>

      
        <div className="mt-9 flex justify-center sm:hidden">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-3 rounded-full bg-[#ad8954] px-7 py-3.5 text-[12px] font-semibold text-white transition-all duration-300 hover:bg-[#ad8954]"
          >
            {content.buttonLabel}
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

      </div>
    </section>
  );
}
