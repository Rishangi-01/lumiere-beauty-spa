"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Flower2,
  MapPin,
  Phone,
  Mail,
  Clock,
  Sparkles,
} from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import Image from "next/image";

import { spaContentData } from "@/data";

const socialIcons: Record<string, typeof FaFacebook> = {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function Footer() {
  const content = spaContentData.footer;
  const navigation = spaContentData.navigation;
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative isolate overflow-hidden bg-[#211d19] text-black">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${content.backgroundImage}')`,
        }}
      />

      {/* <div className="absolute inset-0 -z-10 bg-[#201a16]/90" /> */}

      <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-80 w-80 rounded-full bg-[#bd9860]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#bd9860]/10 blur-[130px]" />

      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 sm:gap-12 lg:grid-cols-[1.35fr_0.8fr_1fr_1.15fr] lg:gap-10 lg:py-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-[340px]"
          >
            <Link
              href="/"
              className="relative z-50 flex shrink-0 items-center"
              aria-label={navigation.homeAriaLabel}
            >
              <Image
                src={navigation.logo}
                alt={navigation.logoAlt}
                width={170}
                height={75}
                priority
                className="h-[65px] w-[145px] object-contain sm:w-[165px]"
              />
            </Link>

            <p className="mt-6 text-[13px] leading-[2] text-black/60">
              {content.about}
            </p>

            <div className="mt-7 flex items-center gap-3">
              {content.socials.map((social, index) => {
                const Icon = socialIcons[social.icon];

                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5, scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-black/75 transition-all duration-300 hover:border-[#bd9860] hover:bg-[#bd9860] hover:text-black"
                  >
                    <Icon size={16} strokeWidth={1.7} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="mb-7 font-serif text-[21px] text-black">
              {content.quickLinksTitle}
            </h3>

            <div className="mb-5 h-px w-10 bg-[#bd9860]" />

            <ul className="space-y-4">
              {content.quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-[13px] text-black/60 transition-all duration-300 hover:translate-x-1 hover:text-[#d6b17c]"
                  >
                    <ArrowRight
                      size={12}
                      className="text-[#bd9860] opacity-0 transition-all duration-300 group-hover:opacity-100"
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="mb-7 font-serif text-[21px] text-black">
              {content.servicesTitle}
            </h3>

            <div className="mb-5 h-px w-10 bg-[#bd9860]" />

            <ul className="space-y-4">
              {content.services.map((service, index) => (
                <li key={index}>
                  <Link
                    href={service.href}
                    className="group inline-flex items-center gap-2 text-[13px] text-black/60 transition-all duration-300 hover:translate-x-1 hover:text-[#d6b17c]"
                  >
                    <ArrowRight
                      size={12}
                      className="text-[#bd9860] opacity-0 transition-all duration-300 group-hover:opacity-100"
                    />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="mb-7 font-serif text-[21px] text-black">
              {content.contactTitle}
            </h3>

            <div className="mb-5 h-px w-10 bg-[#bd9860]" />

            <div className="space-y-6">
              <div className="group flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#bd9860]/40 text-[#d0aa76] transition-all duration-300 group-hover:bg-[#bd9860] group-hover:text-black">
                  <MapPin size={17} />
                </div>

                <div>
                  <h4 className="mb-1 text-[12px] font-semibold text-black">
                    {content.locationTitle}
                  </h4>

                  <p className="text-[12px] leading-[1.8] text-black/60">
                    {content.addressLines[0]}
                    <br />
                    {content.addressLines[1]}
                  </p>
                </div>
              </div>

              <div className="group flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#bd9860]/40 text-[#d0aa76] transition-all duration-300 group-hover:bg-[#bd9860] group-hover:text-black">
                  <Phone size={16} />
                </div>

                <div>
                  <h4 className="mb-1 text-[12px] font-semibold text-black">
                    {content.phoneTitle}
                  </h4>

                  <a
                    href={content.phoneHref}
                    className="text-[12px] text-black/60 transition-colors hover:text-[#d6b17c]"
                  >
                    {content.phone}
                  </a>
                </div>
              </div>

              <div className="group flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#bd9860]/40 text-[#d0aa76] transition-all duration-300 group-hover:bg-[#bd9860] group-hover:text-black">
                  <Mail size={16} />
                </div>

                <div>
                  <h4 className="mb-1 text-[12px] font-semibold text-black">
                    {content.emailTitle}
                  </h4>

                  <a
                    href={content.emailHref}
                    className="break-all text-[12px] text-black/60 transition-colors hover:text-[#d6b17c]"
                  >
                    {content.email}
                  </a>
                </div>
              </div>

              <div className="group flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#bd9860]/40 text-[#d0aa76] transition-all duration-300 group-hover:bg-[#bd9860] group-hover:text-black">
                  <Clock size={16} />
                </div>

                <div>
                  <h4 className="mb-1 text-[12px] font-semibold text-black">
                    {content.hoursTitle}
                  </h4>

                  <p className="text-[12px] leading-[1.8] text-black/60">
                    {content.hoursLines[0]}
                    <br />
                    {content.hoursLines[1]}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/15 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-[11px] leading-6 text-black/50">
            {content.copyrightPrefix}
            <span className="font-semibold text-[#d0aa76]">
              {content.copyrightName}
            </span>
            {content.copyrightSuffix}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link
              href={content.privacyHref}
              className="text-[11px] text-black/50 transition-colors hover:text-[#d0aa76]"
            >
              {content.privacyLabel}
            </Link>

            <span className="h-3 w-px bg-white/20" />

            <Link
              href={content.termsHref}
              className="text-[11px] text-black/50 transition-colors hover:text-[#d0aa76]"
            >
              {content.termsLabel}
            </Link>

            <span className="h-3 w-px bg-white/20" />

            <p className="text-[11px] text-black/50">
              {content.tagline}
            </p>
          </div>

          {/* BACK TO TOP */}
          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.9 }}
            aria-label={content.backToTopLabel}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#bd9860]/60 text-[#d0aa76] transition-all duration-300 hover:bg-[#bd9860] hover:text-black"
          >
            <ArrowUp size={17} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
