"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Flower2, ChevronLeft, ChevronRight } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import { spaContentData } from "@/data";

import { useState } from "react";

const ITEMS_PER_PAGE = 3;

export default function TeamSection() {
  const content = spaContentData.teamPage;
  const teamMembers = content.members;
  const socialIcons: Record<string, typeof FaFacebook> = {
    FaFacebook,
    FaInstagram,
    FaLinkedin,
    FaGithub,
  };
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(teamMembers.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedMembers = teamMembers.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <section
      id="team"
      className="relative overflow-hidden bg-[#faf7f0] py-8 sm:py-12 lg:py-12 w-full"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
          {paginatedMembers.map((member, index) => (
            <div key={index} className="h-auto">
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                className="group relative isolate h-[390px] overflow-hidden rounded-[22px] bg-[#e9e5e1] shadow-[0_5px_20px_rgba(50,35,25,0.04)] sm:h-[430px] lg:h-[410px] xl:h-[430px]"
              >
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 33vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />

                <div className="absolute inset-0 bg-[#292522]/0 transition-all duration-500 group-hover:bg-[#292522]/55" />

                <div className="absolute right-5 top-1/2 z-20 flex -translate-y-1/2 translate-x-4 flex-col gap-5 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
                  {member.socials.map((social, index) => {
                    const Icon = socialIcons[social.icon];

                    return (
                      <motion.a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={content.socialLabelTemplate.replace("{name}", member.name)}
                        whileHover={{ scale: 1.25, x: -3 }}
                        className="text-white transition-colors duration-300 hover:text-[#eab4a2]"
                      >
                        <Icon size={17} strokeWidth={1.8} />
                      </motion.a>
                    );
                  })}
                </div>

                <a href={content.detailHref} className="absolute bottom-0 left-1/2 z-30 w-[82%] -translate-x-1/2 translate-y-0 bg-[#f8f3e9] px-4 py-4 text-center shadow-[0_-5px_20px_rgba(0,0,0,0.04)] transition-all duration-500 group-hover:translate-y-0 group-hover:bg-[#ad8954] sm:bottom-[-1px] sm:py-4">
                  <Flower2
                    size={25}
                    strokeWidth={1}
                    className="absolute left-3 top-2 text-white/0 transition-all duration-500 group-hover:text-white/70"
                  />

                  <h3 className="relative font-serif text-[19px] font-semibold text-[#29231f] transition-colors duration-500 group-hover:text-white sm:text-[21px]">
                    {member.name}
                  </h3>

                  <p className="mt-1.5 text-[12px] text-[#888078] transition-colors duration-500 group-hover:text-white/90">
                    {member.role}
                  </p>
                </a>

                <div className="absolute bottom-0 left-0 z-40 h-[3px] w-0 bg-white/80 transition-all duration-700 group-hover:w-full" />
              </motion.div>
            </div>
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
