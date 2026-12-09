"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  FolderOpen,
  Heart,
  MessageCircle,
  Quote,
  Search,
  Send,
  Share2,
  Sparkles,
  Tag,
  User,
} from "lucide-react";

const recentPosts = [
  {
    id: 1,
    title: "Spring is in the Air and So Are These Amazing Spa Offers",
    date: "July 1, 2024",
    image: "/images/blog-1.webp",
    slug: "/blog/blog-details",
  },
  {
    id: 2,
    title: "The Art of Aromatherapy: Essential Oils for Deep Relaxation",
    date: "June 24, 2024",
    image: "/images/blog-2.webp",
    slug: "/blog/blog-details",
  },
  {
    id: 3,
    title: "VIP Holistic Wellness Rituals for Mind & Body Renewal",
    date: "June 15, 2024",
    image: "/images/blog-3.webp",
    slug: "/blog/blog-details",
  },
];

const categories = [
  { name: "Facial & Skin Care", count: 8 },
  { name: "Aromatherapy", count: 5 },
  { name: "Body Treatments", count: 6 },
  { name: "Holistic Wellness", count: 9 },
  { name: "Spa Rituals", count: 4 },
];

const tags = [
  "Wellness",
  "Aromatherapy",
  "Luxury Spa",
  "Skin Care",
  "Massage",
  "Relaxation",
  "Self Care",
  "Organic",
];

const initialComments = [
  {
    id: 1,
    name: "Sophia Laurent",
    date: "July 3, 2024",
    avatar: "/images/blog-2.webp",
    text: "This guide captured the exact feeling of my last visit. The botanical facial and warm stone ritual left my skin glowing for days!",
  },
  {
    id: 2,
    name: "Elena Rostova",
    date: "July 5, 2024",
    avatar: "/images/blog-3.webp",
    text: "I love how you blend ancient holistic techniques with modern skincare. Cannot wait to book the spring renewal package.",
  },
];

export default function BlogDetailsSec() {
  const [searchQuery, setSearchQuery] = useState("");
  const [comments, setComments] = useState(initialComments);

  return (
    <section className="relative overflow-x-clip bg-[#faf7f0] py-12 sm:py-16 lg:py-20 w-full">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">

          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-8"
          >

            <div className="group relative h-[280px] w-full overflow-hidden rounded-[18px] bg-[#eee7dd] shadow-[0_12px_35px_rgba(41,35,31,0.08)] sm:h-[380px] lg:h-[460px]">
              <Image
                src="/images/blog-1.webp"
                alt="Spring is in the Air and So Are These Amazing Spa Offers"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />


              <div className="absolute bottom-5 left-5 z-10 flex h-[70px] w-[64px] flex-col items-center justify-center rounded-lg bg-[#ad8954] text-white shadow-lg transition-transform duration-500 group-hover:-translate-y-1">
                <span className="font-serif text-[26px] font-semibold leading-none">
                  01
                </span>
                <span className="mt-1 text-[10px] font-medium tracking-widest">
                  JUL
                </span>
              </div>
            </div>


            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-[#eae5dd] pb-5 text-[12px] text-[#817970]">
              <span className="inline-flex items-center gap-2 transition-colors hover:text-[#ad8954]">
                <User size={14} className="text-[#ad8954]" />
                By <strong className="font-medium text-[#29231f]">Ismail</strong>
              </span>
              <span className="inline-flex items-center gap-2 transition-colors hover:text-[#ad8954]">
                <FolderOpen size={14} className="text-[#ad8954]" />
                Holistic Wellness
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock size={14} className="text-[#ad8954]" />
                5 Min Read
              </span>
              <span className="inline-flex items-center gap-2">
                <MessageCircle size={14} className="text-[#ad8954]" />
                {comments.length} Comments
              </span>
            </div>


            <h1 className="mt-6 font-serif text-[28px] font-semibold leading-[1.3] tracking-[-0.4px] text-[#29231f] sm:text-[34px] lg:text-[40px]">
              Spring is in the Air and So Are These Amazing Spa Offers
            </h1>

            <p className="mt-5 text-[15px] leading-[1.9] text-[#6d655d]">
              As the seasons shift, our skin and senses naturally crave renewal.
              Delivering the best spa service means crafting unhurried rituals
              that restore equilibrium from the inside out. From botanical
              steam infusions to deeply restorative lymphatic facials, every
              detail is designed to quiet the mind and awaken your natural
              radiance.
            </p>

            <p className="mt-4 text-[15px] leading-[1.9] text-[#6d655d]">
              Whether you are stepping away from a busy week or celebrating a
              personal milestone, our seasonal treatments combine organic cold-pressed
              oils, warm volcanic stones, and gentle aromatherapy to melt away
              deep-seated tension.
            </p>


            <motion.blockquote
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative my-8 overflow-hidden rounded-r-[14px] border-l-4 border-[#ad8954] bg-[#f4ebde] p-6 sm:p-8"
            >
              <Quote
                size={36}
                className="absolute right-6 top-5 text-[#ad8954]/20"
              />
              <p className="relative z-10 font-serif text-[19px] italic leading-[1.65] text-[#29231f] sm:text-[21px]">
                “True luxury is not rushing through self-care—it is giving
                yourself permission to pause, breathe deeply, and emerge
                completely renewed.”
              </p>
              <footer className="mt-3 text-[12px] font-semibold uppercase tracking-[1.5px] text-[#ad8954]">
                — Sparelax Wellness Philosophy
              </footer>
            </motion.blockquote>


            <h2 className="mt-8 font-serif text-[24px] font-semibold text-[#29231f]">
              What Makes Our Seasonal Rituals Special
            </h2>
            <p className="mt-3 text-[15px] leading-[1.9] text-[#6d655d]">
              Each treatment is tailored to your skin type and energy levels,
              ensuring a bespoke experience every time you visit our sanctuary:
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                "100% organic botanical & essential oil blends",
                "Personalized skin analysis before every facial",
                "Heated massage tables & tranquil soundscapes",
                "Complimentary herbal tea in our relaxation lounge",
              ].map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-[#eae5dd] bg-white/70 p-3.5 text-[13.5px] text-[#4a433d] transition-all duration-300 hover:border-[#ad8954]/60 hover:bg-white hover:shadow-sm"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-[#ad8954]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>


            <div className="my-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="group relative h-[220px] overflow-hidden rounded-[14px] bg-[#eee7dd] sm:h-[250px]">
                <Image
                  src="/images/blog-2.webp"
                  alt="Luxury aromatherapy treatment"
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>
              <div className="group relative h-[220px] overflow-hidden rounded-[14px] bg-[#eee7dd] sm:h-[250px]">
                <Image
                  src="/images/blog-3.webp"
                  alt="VIP spa massage ritual"
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>
            </div>


            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-[#eae5dd] py-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[#29231f]">
                  <Tag size={14} className="text-[#ad8954]" />
                  Tags:
                </span>
                {["Wellness", "Luxury Spa", "Spring Offers"].map((tag, index) => (
                  <span
                    key={index}
                    className="cursor-pointer rounded-full border border-[#dfd5c7] bg-white px-3.5 py-1 text-[12px] text-[#6d655d] transition-all duration-300 hover:border-[#ad8954] hover:bg-[#ad8954] hover:text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>


            <div className="mt-8 flex flex-col items-start gap-5 rounded-[16px] border border-[#eae5dd] bg-[#f4ebde]/70 p-6 sm:flex-row sm:items-center">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#ad8954]">
                <Image
                  src="/images/blog-1.webp"
                  alt="Ismail"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#ad8954]">
                  Written By
                </span>
                <h3 className="mt-0.5 font-serif text-[20px] font-semibold text-[#29231f]">
                  Ismail — Lead Wellness Editor
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.7] text-[#766c60]">
                  Passionate about holistic skincare, botanical aromatherapy,
                  and mindful living. Sharing curated rituals to help you feel
                  restored every day.
                </p>
              </div>
            </div>
          </motion.article>


          <aside className="space-y-8 lg:col-span-4 lg:sticky lg:top-24 lg:self-start">

            <div className="rounded-[18px] border border-[#eae5dd] bg-white p-6 shadow-sm">
              <h3 className="font-serif text-[20px] font-semibold text-[#29231f]">
                Search Articles
              </h3>
              <div className="relative mt-4">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search wellness topics..."
                  className="w-full rounded-full border border-[#dfd5c7] bg-[#faf7f0] py-2.5 pl-4 pr-11 text-[13px] text-[#29231f] outline-none transition-colors focus:border-[#ad8954]"
                />
                <Search
                  size={16}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#ad8954]"
                />
              </div>
            </div>


            <div className="rounded-[18px] border border-[#eae5dd] bg-white p-6 shadow-sm">
              <h3 className="font-serif text-[20px] font-semibold text-[#29231f]">
                Categories
              </h3>
              <ul className="mt-4 divide-y divide-[#f0ebe3]">
                {categories.map((cat, index) => (
                  <li key={index}>
                    <Link
                      href="/blog"
                      className="group flex items-center justify-between py-3 text-[13.5px] text-[#6d655d] transition-colors hover:text-[#ad8954]"
                    >
                      <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                        {cat.name}
                      </span>
                      <span className="rounded-full bg-[#faf7f0] px-2.5 py-0.5 text-[11px] font-medium text-[#ad8954] transition-colors group-hover:bg-[#ad8954] group-hover:text-white">
                        {cat.count}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>


            <div className="rounded-[18px] border border-[#eae5dd] bg-white p-6 shadow-sm">
              <h3 className="font-serif text-[20px] font-semibold text-[#29231f]">
                Recent Posts
              </h3>
              <div className="mt-5 space-y-4">
                {recentPosts.map((post, index) => (
                  <Link
                    key={index}
                    href={post.slug}
                    className="group flex items-center gap-3.5"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#eee7dd]">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] text-[#ad8954]">
                        {post.date}
                      </span>
                      <h4 className="mt-0.5 line-clamp-2 font-serif text-[14px] font-medium leading-snug text-[#29231f] transition-colors group-hover:text-[#ad8954]">
                        {post.title}
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>


            <div className="rounded-[18px] border border-[#eae5dd] bg-white p-6 shadow-sm">
              <h3 className="font-serif text-[20px] font-semibold text-[#29231f]">
                Popular Tags
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <Link
                    key={index}
                    href="/blog"
                    className="rounded-full border border-[#dfd5c7] bg-[#faf7f0] px-3.5 py-1.5 text-[12px] text-[#6d655d] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ad8954] hover:bg-[#ad8954] hover:text-white"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>


            <div className="relative overflow-hidden rounded-[18px] bg-[#29231f] p-7 text-white shadow-lg">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#ad8954]/20 blur-2xl" />
              <Sparkles size={26} className="text-[#ad8954]" />
              <h3 className="mt-4 font-serif text-[22px] font-semibold leading-snug">
                Ready for Your Moment of Calm?
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#d6cec3]">
                Book a personalized facial, massage, or holistic wellness
                ritual with our therapists today.
              </p>
              <Link
                href="/services"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#ad8954] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[1.4px] text-white transition-all duration-300 hover:bg-[#957343]"
              >
                Explore Services
                <ArrowRight size={14} />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
