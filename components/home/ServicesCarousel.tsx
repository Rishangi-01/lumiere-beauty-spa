"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Flower2, Leaf, Sparkles, Waves } from "lucide-react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { SpaContentData } from "@/data";

type Service = SpaContentData["home"]["services"]["items"][number];

const serviceIcons: Record<string, typeof Flower2> = {
  Flower2,
  Leaf,
  Waves,
  Sparkles,
};

export default function ServicesCarousel({
  services,
  cardAction,
}: {
  services: Service[];
  cardAction: string;
}) {
  return (
    <Swiper
      modules={[Autoplay]}
      loop={true}
      speed={900}
      autoplay={{
        delay: 2600,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      grabCursor={true}
      watchOverflow={true}
      spaceBetween={16}
      slidesPerView={1.15}
      breakpoints={{
        480: {
          slidesPerView: 1.6,
          spaceBetween: 16,
        },
        640: {
          slidesPerView: 2,
          spaceBetween: 18,
        },
        768: {
          slidesPerView: 2.5,
          spaceBetween: 18,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 18,
        },
        1280: {
          slidesPerView: 4,
          spaceBetween: 16,
        },
      }}
      className="services-swiper !overflow-visible !pb-3"
    >
      {services.map((service, index) => {
        const Icon = serviceIcons[service.icon];

        return (
          <SwiperSlide key={index} className="h-auto">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              className="group relative lg:min-h-[338px] h-full overflow-hidden rounded-[17px] bg-[#f4ebde] shadow-[0_5px_22px_rgba(93,70,39,0.045)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_18px_35px_rgba(93,70,39,0.13)]"
            >
              <Link
                href={service.href}
                className="relative block h-[155px] overflow-hidden sm:h-[165px] xl:h-[165px]"
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 85vw, (max-width: 1024px) 40vw, 25vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/10" />
              </Link>

              <div className="relative z-10 -mt-[27px] flex justify-center">
                <div className="flex h-[54px] w-[54px] items-center justify-center rounded-full border border-[#d2b888] bg-[#faf4e9] text-[#ad8b53] shadow-[0_4px_12px_rgba(0,0,0,0.06)] transition-all duration-500 group-hover:rotate-[12deg] group-hover:scale-110 group-hover:bg-[#bd985f] group-hover:text-white">
                  <Icon
                    size={24}
                    strokeWidth={1.35}
                    className="transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>

              <div className="px-4 pb-6 pt-3 text-center sm:px-3 xl:px-4">
                <h3 className="font-serif text-[19px] leading-tight text-[#30251d] transition-colors duration-300 group-hover:text-[#a6814d] xl:text-[18px]">
                  {service.title}
                </h3>
                <p className="mx-auto mt-2 max-w-[190px] text-[12px] leading-[1.6] text-[#766c60]">
                  {service.description}
                </p>
                <Link
                  href={service.href}
                  className="mt-3 inline-flex translate-y-2 items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#a78350] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  {cardAction}
                  <ArrowRight size={12} />
                </Link>
              </div>
            </motion.div>
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}
