"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Flower2 } from "lucide-react";
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { SpaContentData } from "@/data";

type TeamMember = SpaContentData["home"]["team"]["members"][number];

const socialIcons: Record<string, typeof FaFacebook> = {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
};

export default function TeamCarousel({
  teamMembers,
  socialLabelTemplate,
  onSwiper,
}: {
  teamMembers: TeamMember[];
  socialLabelTemplate: string;
  onSwiper: (swiper: SwiperType) => void;
}) {
  return (
    <Swiper
      modules={[Autoplay]}
      onSwiper={onSwiper}
      loop={true}
      speed={850}
      autoplay={{
        delay: 2800,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      grabCursor={true}
      spaceBetween={20}
      slidesPerView={1}
      breakpoints={{
        480: {
          slidesPerView: 1.5,
          spaceBetween: 18,
        },
        640: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 2.5,
          spaceBetween: 22,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 24,
        },
      }}
      className="team-swiper overflow-visible !pb-5"
    >
      {teamMembers.map((member, index) => (
        <SwiperSlide key={index} className="h-auto">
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
                    aria-label={socialLabelTemplate.replace("{name}", member.name)}
                    whileHover={{ scale: 1.25, x: -3 }}
                    className="text-white transition-colors duration-300 hover:text-[#eab4a2]"
                  >
                    <Icon size={17} strokeWidth={1.8} />
                  </motion.a>
                );
              })}
            </div>
            <div className="absolute bottom-0 left-1/2 z-30 w-[82%] -translate-x-1/2 translate-y-0 bg-[#f8f3e9] px-4 py-4 text-center shadow-[0_-5px_20px_rgba(0,0,0,0.04)] transition-all duration-500 group-hover:translate-y-0 group-hover:bg-[#ad8954] sm:bottom-[-1px] sm:py-4">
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
            </div>
            <div className="absolute bottom-0 left-0 z-40 h-[3px] w-0 bg-white/80 transition-all duration-700 group-hover:w-full" />
          </motion.div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
