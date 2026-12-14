"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  CreditCard,
  Mail,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import { cancellationPolicySectionData } from "@/data";

const timelineTiers = cancellationPolicySectionData.timeline;
const policySections = cancellationPolicySectionData.sections;
const timelineIconMap = { CheckCircle2, Clock, AlertCircle };
const sectionIconMap = { CalendarClock, Users, RefreshCw, CreditCard };

export default function CancellationPolicySec() {
  const [activeId, setActiveId] = useState(policySections[0].id);

  return (
    <section className="relative overflow-x-clip bg-[#faf7f0] py-8 sm:py-12 lg:py-12 w-full">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[2.5px] text-[#ad8954]">
            <ShieldAlert size={14} />
            {cancellationPolicySectionData.eyebrow}
          </span>
          <h2 className="mt-2 font-serif text-[30px] font-semibold leading-tight text-[#29231f] sm:text-[38px]">
            {cancellationPolicySectionData.heading}
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[#817970]">
            {cancellationPolicySectionData.description}
          </p>
        </motion.div>

        {/* 3-Tier Visual Timeline */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {timelineTiers.map((tier, index) => {
            const Icon = timelineIconMap[tier.icon as keyof typeof timelineIconMap];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative overflow-hidden rounded-[22px] border border-[#eae5dd] bg-white p-7 shadow-[0_6px_24px_rgba(41,35,31,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#ad8954]/60 hover:shadow-[0_16px_36px_rgba(93,70,39,0.1)]"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#f4ebde] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#ad8954]">
                    {tier.badge}
                  </span>
                  <span className="font-serif text-[20px] font-semibold text-[#ad8954]">
                    {tier.highlight}
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#faf7f0] text-[#ad8954] transition-colors duration-300 group-hover:bg-[#ad8954] group-hover:text-white">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-serif text-[20px] font-semibold text-[#29231f]">
                    {tier.title}
                  </h3>
                </div>

                <p className="mt-3 text-[13.5px] leading-relaxed text-[#6d655d]">
                  {tier.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* 2-Column Detailed Policy */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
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
                {cancellationPolicySectionData.navigationLabel}
              </span>
              <h3 className="mt-1.5 font-serif text-[22px] font-semibold text-[#29231f]">
                {cancellationPolicySectionData.navigationHeading}
              </h3>

              <nav className="mt-5 space-y-2">
                {policySections.map((sec, index) => {
                  const Icon = sectionIconMap[sec.icon as keyof typeof sectionIconMap];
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

              {/* Reschedule CTA Box */}
              <div className="mt-7 rounded-2xl bg-[#29231f] p-5 text-white">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#ad8954]">
                  <Mail size={13} />
                  {cancellationPolicySectionData.cta.label}
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-[#d6cec3]">
                  {cancellationPolicySectionData.cta.description}
                </p>
                <Link
                  href={cancellationPolicySectionData.cta.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#ad8954] transition-colors hover:text-white"
                >
                  {cancellationPolicySectionData.cta.linkLabel}
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </motion.aside>

          {/* Right Policy Cards */}
          <div className="space-y-6 lg:col-span-8">
            {policySections.map((sec, index) => {
              const Icon = sectionIconMap[sec.icon as keyof typeof sectionIconMap];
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
