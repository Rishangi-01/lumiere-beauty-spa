
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowRightCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { spaContentData } from "@/data";

const ITEMS_PER_PAGE = 3;

export default function BlogSection() {
  const content = spaContentData.home.blog;
  const blogs = [...content.posts, ...content.posts];
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(blogs.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedBlogs = blogs.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <section
      id="team"
      className="relative overflow-hidden bg-[#faf7f0] py-8 sm:py-12 lg:py-12 w-full"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
          {paginatedBlogs.map((blog, index) => (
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
                href={content.listingHref}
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

      
                <Link href={content.listingHref}>
                  <h3 className="font-serif text-[20px] font-semibold leading-[1.4] tracking-[-0.3px] text-[#29231f] transition-colors duration-300 group-hover:text-[#ad8954] sm:text-[19px] lg:text-[20px]">
                    {blog.title}
                  </h3>
                </Link>

      
                <p className="mt-3 text-[13px] leading-[1.95] text-[#817970]">
                  {blog.description}
                </p>

      
                <div className="mt-auto pt-5">
                  <Link
                    href={content.listingHref}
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

        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              aria-label={content.previousPageLabel}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd5c7] bg-white text-[#29231f] transition-colors duration-300 hover:border-[#ad8954] hover:bg-[#ad8954] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#dfd5c7] disabled:hover:bg-white disabled:hover:text-[#29231f]"
            >
              <ChevronLeft size={16} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentPage(page)}
                aria-label={content.pageLabelTemplate.replace("{page}", String(page))}
                aria-current={currentPage === page ? "page" : undefined}
                className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-medium transition-colors duration-300 ${
                  currentPage === page
                    ? "border-[#ad8954] bg-[#ad8954] text-white"
                    : "border-[#dfd5c7] bg-white text-[#29231f] hover:border-[#ad8954] hover:text-[#ad8954]"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              aria-label={content.nextPageLabel}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd5c7] bg-white text-[#29231f] transition-colors duration-300 hover:border-[#ad8954] hover:bg-[#ad8954] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#dfd5c7] disabled:hover:bg-white disabled:hover:text-[#29231f]"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
