"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Clock,
  CreditCard,
  FileText,
  Gift,
  HeartHandshake,
  Mail,
  Scale,
  Sparkles,
} from "lucide-react";

const termsSections = [
  {
    id: "appointments-booking",
    icon: Clock,
    title: "1. Appointments & Arrival",
    summary:
      "We strive to provide every guest with an unhurried, punctual sanctuary experience.",
    points: [
      "Please arrive 15–20 minutes prior to your scheduled treatment to check in and unwind in our relaxation lounge.",
      "Late arrivals may result in a shortened treatment time so that subsequent guests are not delayed, with the full service fee still applying.",
      "All bookings are subject to therapist and suite availability at the time of confirmation.",
    ],
  },
  {
    id: "cancellations-rescheduling",
    icon: Calendar,
    title: "2. Cancellations & Rescheduling",
    summary:
      "Your reserved time is held exclusively for you and your dedicated therapist.",
    points: [
      "We kindly require at least 24 hours' notice for any cancellation or rescheduling request.",
      "Cancellations made within 24 hours of the appointment may incur a 50% service charge.",
      "No-shows without prior notice will be charged 100% of the reserved treatment value.",
    ],
  },
  {
    id: "payments-pricing",
    icon: CreditCard,
    title: "3. Payments & Pricing",
    summary:
      "Transparent pricing with flexible payment options for your convenience.",
    points: [
      "All listed service prices are in USD and exclude applicable local taxes or optional gratuities.",
      "We accept major credit cards, debit cards, and Sparelax gift cards at checkout.",
      "Seasonal packages and promotional offers cannot be combined with other discounts unless stated.",
    ],
  },
  {
    id: "gift-cards-memberships",
    icon: Gift,
    title: "4. Gift Cards & Memberships",
    summary:
      "Share the gift of serenity or enjoy ongoing monthly wellness privileges.",
    points: [
      "Gift cards are valid for 12 months from the date of purchase and are non-refundable and non-redeemable for cash.",
      "Monthly Serenity Membership credits roll over for up to 60 days if unused.",
      "Membership cancellations require 15 days' written notice prior to the next billing cycle.",
    ],
  },
  {
    id: "health-etiquette",
    icon: HeartHandshake,
    title: "5. Health, Safety & Spa Etiquette",
    summary:
      "A peaceful, respectful environment ensures complete renewal for every guest.",
    points: [
      "Please inform your therapist of any allergies, injuries, pregnancy, or medical conditions prior to treatment.",
      "To preserve tranquility, we ask that mobile phones remain on silent throughout the sanctuary.",
      "Sparelax reserves the right to refuse service to anyone behaving inappropriately toward staff or guests.",
    ],
  },
];

export default function TermsConditionSection() {
  const [activeId, setActiveId] = useState(termsSections[0].id);

  return (
    <section className="relative overflow-x-clip bg-[#faf7f0] py-12 sm:py-16 lg:py-20 w-full">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[2.5px] text-[#ad8954]">
            <Scale size={14} />
            Sanctuary Guidelines
          </span>
          <h2 className="mt-2 font-serif text-[30px] font-semibold leading-tight text-[#29231f] sm:text-[38px]">
            Terms &amp; Conditions
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[#817970]">
            Please review our booking policies, spa etiquette, and service terms
            designed to ensure a harmonious experience for every guest.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#dfd5c7] bg-white px-4 py-1.5 text-[12px] text-[#6d655d] shadow-sm">
            <FileText size={13} className="text-[#ad8954]" />
            Effective Date: <strong className="text-[#29231f]">December 2026</strong>
          </div>
        </motion.div>

        {/* 2-Column Layout */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Quick Navigation */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start"
          >
            <div className="rounded-[22px] border border-[#eae5dd] bg-white p-6 shadow-sm sm:p-7">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[2px] text-[#ad8954]">
                <Sparkles size={13} />
                Quick Navigation
              </span>
              <h3 className="mt-1.5 font-serif text-[22px] font-semibold text-[#29231f]">
                Terms Overview
              </h3>

              <nav className="mt-5 space-y-2">
                {termsSections.map((sec, index) => {
                  const Icon = sec.icon;
                  const isActive = activeId === sec.id;
                  return (
                    <a
                      key={index}
                      href={`#${sec.id}`}
                      onClick={() => setActiveId(sec.id)}
                      className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-medium transition-all duration-300 ${
                        isActive
                          ? "bg-[#ad8954] text-white shadow-sm"
                          : "bg-[#faf7f0]/70 text-[#4a433d] hover:bg-[#f4ebde] hover:text-[#29231f]"
                      }`}
                    >
                      <Icon
                        size={16}
                        className={
                          isActive
                            ? "text-white"
                            : "text-[#ad8954] transition-transform duration-300 group-hover:scale-110"
                        }
                      />
                      <span className="truncate">{sec.title}</span>
                    </a>
                  );
                })}
              </nav>

              {/* Concierge Help Box */}
              <div className="mt-7 rounded-2xl bg-[#29231f] p-5 text-white">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#ad8954]">
                  <Mail size={13} />
                  Need Clarification?
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-[#d6cec3]">
                  Our concierge team is happy to answer any questions about our
                  booking or membership terms.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#ad8954] transition-colors hover:text-white"
                >
                  Contact Concierge
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </motion.aside>

          {/* Right Terms Cards */}
          <div className="space-y-6 lg:col-span-8">
            {termsSections.map((sec, index) => {
              const Icon = sec.icon;
              return (
                <motion.div
                  key={index}
                  id={sec.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  onViewportEnter={() => setActiveId(sec.id)}
                  className="group scroll-mt-28 rounded-[22px] border border-[#eae5dd] bg-white p-7 shadow-[0_6px_24px_rgba(41,35,31,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ad8954]/60 hover:shadow-[0_14px_34px_rgba(93,70,39,0.08)] sm:p-9"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f4ebde] text-[#ad8954] transition-colors duration-300 group-hover:bg-[#ad8954] group-hover:text-white">
                      <Icon size={20} strokeWidth={1.6} />
                    </div>
                    <div>
                      <h3 className="font-serif text-[22px] font-semibold text-[#29231f] sm:text-[24px]">
                        {sec.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-[#766c60]">
                        {sec.summary}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3 border-t border-[#f0ebe3] pt-5">
                    {sec.points.map((point, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-[13.5px] leading-[1.8] text-[#5e564f]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ad8954]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
