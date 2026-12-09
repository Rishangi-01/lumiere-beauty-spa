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
    <section className="relative overflow-hidden bg-[#faf7f0] py-12 sm:py-16 lg:py-20 w-full">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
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
                    <Star size={14} className="fill-[#ad8954] text-[#ad8954]" />
                    <span>4.9 (180+ Reviews)</span>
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
                  icon: Clock,
                  label: "Availability",
                  value: "Tue – Sun, 9:00 AM – 7:00 PM",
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
                href="#book-therapist"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#ad8954] px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[1.5px] text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#957343] hover:shadow-lg"
              >
                <Sparkles size={15} />
                Book Session With Cody
              </a>
            </div>
          </motion.div>
        </div>

        {/* Skills & Certifications */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Skills Progress */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[20px] border border-[#eae5dd] bg-white p-7 shadow-sm sm:p-9 lg:col-span-6"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[2px] text-[#ad8954]">
              Expertise
            </span>
            <h2 className="mt-1.5 font-serif text-[26px] font-semibold text-[#29231f]">
              Therapeutic Specialties
            </h2>

            <div className="mt-6 space-y-5">
              {skills.map((skill, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between text-[13.5px] font-medium text-[#29231f]">
                    <span>{skill.name}</span>
                    <span className="text-[#ad8954]">{skill.level}%</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#f4ebde]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: index * 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-[#ad8954] to-[#c9a66b]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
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

        {/* Book Consultation Form */}
        <motion.div
          id="book-therapist"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mt-14 rounded-[24px] border border-[#eae5dd] bg-[#f4ebde]/70 p-7 sm:p-10 lg:p-12"
        >
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[2px] text-[#ad8954]">
              <Calendar size={14} />
              Private Appointment
            </span>
            <h2 className="mt-2 font-serif text-[28px] font-semibold text-[#29231f] sm:text-[34px]">
              Schedule a Session With Cody
            </h2>
            <p className="mt-2 text-[14px] text-[#766c60]">
              Select your preferred treatment and date, and our concierge will
              confirm your reservation shortly.
            </p>
          </div>

          {booked ? (
            <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-[#ad8954]/40 bg-white p-6 text-center shadow-sm">
              <CheckCircle2
                size={36}
                className="mx-auto text-[#ad8954]"
              />
              <h3 className="mt-3 font-serif text-[22px] font-semibold text-[#29231f]">
                Request Received!
              </h3>
              <p className="mt-1.5 text-[13.5px] text-[#6d655d]">
                Thank you for booking with Cody Fisher. Our spa concierge will
                reach out to confirm your exact time slot.
              </p>
              <button
                type="button"
                onClick={() => setBooked(false)}
                className="mt-5 rounded-full border border-[#ad8954] px-6 py-2 text-[12px] font-semibold text-[#ad8954] transition-colors hover:bg-[#ad8954] hover:text-white"
              >
                Book Another Session
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 max-w-3xl space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Your Full Name *"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#dfd5c7] bg-white px-4 py-3 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954]"
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email Address *"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#dfd5c7] bg-white px-4 py-3 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <select
                  value={formData.service}
                  onChange={(e) =>
                    setFormData({ ...formData, service: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#dfd5c7] bg-white px-4 py-3 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954]"
                >
                  <option>Signature Deep Tissue Massage</option>
                  <option>Hot Volcanic Stone Ritual</option>
                  <option>Aromatherapy Relaxation Session</option>
                  <option>Holistic Lymphatic Drainage</option>
                </select>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#dfd5c7] bg-white px-4 py-3 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954]"
                />
              </div>

              <textarea
                rows={3}
                placeholder="Any specific preferences or focus areas..."
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                className="w-full rounded-xl border border-[#dfd5c7] bg-white px-4 py-3 text-[13.5px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954]"
              />

              <div className="pt-2 text-center">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#ad8954] px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[1.5px] text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#957343] hover:shadow-lg"
                >
                  Confirm Appointment
                  <Send size={14} />
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
