"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  Flower2,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
  Star,
} from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

const skills = [
  { name: "Swedish & Deep Tissue Massage", level: 96 },
  { name: "Aromatherapy & Essential Oils", level: 92 },
  { name: "Hot Volcanic Stone Therapy", level: 90 },
  { name: "Holistic Lymphatic Drainage", level: 88 },
];

const certifications = [
  {
    title: "CIDESCO International Diploma",
    subtitle: "Beauty & Spa Therapy Excellence",
    year: "2018",
  },
  {
    title: "Certified Holistic Aromatherapist",
    subtitle: "Botanical & Essential Oil Blending",
    year: "2020",
  },
  {
    title: "Master Stone & Thermal Specialist",
    subtitle: "Volcanic & Cryo-Thermal Rituals",
    year: "2022",
  },
];

export default function TeamDetailsSec() {
  const [booked, setBooked] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Signature Deep Tissue Massage",
    date: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    setBooked(true);
    setFormData({
      name: "",
      email: "",
      service: "Signature Deep Tissue Massage",
      date: "",
      notes: "",
    });
  };

  return (
    <section className="relative overflow-hidden bg-[#faf7f0] py-8 sm:py-12 lg:py-12 w-full">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">
        {/* Top Profile Showcase */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="group relative mx-auto max-w-[460px]">
              {/* Decorative Gold Frame */}
              <div className="absolute -bottom-4 -right-4 h-full w-full rounded-[24px] border-2 border-[#ad8954]/40 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1" />

              <div className="relative h-[440px] w-full overflow-hidden rounded-[24px] bg-[#e9e5e1] shadow-[0_18px_45px_rgba(41,35,31,0.12)] sm:h-[500px]">
                <Image
                  src="/images/team-1.webp"
                  alt="Cody Fisher - Senior Spa Therapist"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#29231f]/65 via-transparent to-transparent" />

                {/* Floating Experience Badge */}
                <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[12px] font-semibold text-[#29231f] shadow-md backdrop-blur-sm">
                  <Award size={15} className="text-[#ad8954]" />
                  8+ Years Experience
                </div>

                {/* Social Bar */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl bg-[#29231f]/80 px-5 py-3.5 text-white backdrop-blur-md">
                  <div className="flex items-center gap-1.5 text-[12px] text-[#e6dfd5]">
                    <span>Cody Fisher</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {[
                      { icon: FaFacebook, href: "https://facebook.com/" },
                      { icon: FaInstagram, href: "https://instagram.com/" },
                      { icon: FaLinkedin, href: "#" },
                    ].map((social, index) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={index}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Social profile"
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ad8954]"
                        >
                          <Icon size={14} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio & Details Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ad8954]/30 bg-[#f4ebde] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[2px] text-[#ad8954]">
              <Flower2 size={14} />
              Senior Spa & Massage Therapist
            </span>

            <h1 className="mt-4 font-serif text-[34px] font-semibold leading-tight text-[#29231f] sm:text-[42px]">
              Cody Fisher
            </h1>

            <p className="mt-3 font-serif text-[18px] italic text-[#ad8954]">
              “Healing begins the moment the mind feels safe enough to rest.”
            </p>

            <p className="mt-5 text-[15px] leading-[1.9] text-[#6d655d]">
              With over eight years of dedicated practice in luxury wellness
              sanctuaries, Cody specializes in restorative deep-tissue bodywork,
              warm volcanic stone rituals, and bespoke aromatherapy. Every
              session is thoughtfully tailored to release chronic tension,
              improve circulation, and restore your body’s natural rhythm.
            </p>

            {/* Quick Info Grid */}
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "cody.fisher@sparelax.com",
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+1 (555) 234-8910",
                },
                {
                  icon: MapPin,
                  label: "Sanctuary Suite",
                  value: "Serenity Wing, Room 04",
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="group flex items-center gap-3.5 rounded-2xl border border-[#eae5dd] bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ad8954]/60 hover:shadow-md"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#faf7f0] text-[#ad8954] transition-colors duration-300 group-hover:bg-[#ad8954] group-hover:text-white">
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-medium uppercase tracking-wider text-[#817970]">
                        {item.label}
                      </span>
                      <span className="block truncate text-[13.5px] font-medium text-[#29231f]">
                        {item.value}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <a
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#ad8954] px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[1.5px] text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#957343] hover:shadow-lg"
              >
                <Sparkles size={15} />
                Book Session With Cody
              </a>
            </div>
          </motion.div>
        </div>

      
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-1 lg:gap-12">

     
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-[20px] border border-[#eae5dd] bg-white p-7 shadow-sm sm:p-9 lg:col-span-6"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[2px] text-[#ad8954]">
              Credentials
            </span>
            <h2 className="mt-1.5 font-serif text-[26px] font-semibold text-[#29231f]">
              Certifications & Awards
            </h2>

            <div className="mt-6 space-y-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="group flex items-start justify-between gap-4 rounded-2xl border border-[#f0ebe3] bg-[#faf7f0]/70 p-4 transition-all duration-300 hover:border-[#ad8954]/60 hover:bg-white hover:shadow-sm"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-[#ad8954]"
                    />
                    <div>
                      <h3 className="font-serif text-[17px] font-semibold text-[#29231f] transition-colors group-hover:text-[#ad8954]">
                        {cert.title}
                      </h3>
                      <p className="mt-0.5 text-[12.5px] text-[#817970]">
                        {cert.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#f4ebde] px-3 py-1 text-[11px] font-semibold text-[#ad8954]">
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
