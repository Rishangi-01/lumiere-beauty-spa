"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles, X, ZoomIn } from "lucide-react";
import { spaContentData } from "@/data";

export default function GallerySection() {
  const content = spaContentData.gallery;
  const categories = content.categories;
  const galleryItems = content.items;
  const [activeCategory, setActiveCategory] = useState(content.allLabel);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === content.allLabel
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const selectedItem =
    selectedIndex !== null ? filteredItems[selectedIndex] : null;

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex(
      (selectedIndex - 1 + filteredItems.length) % filteredItems.length
    );
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % filteredItems.length);
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") {
        setSelectedIndex(
          (prev) =>
            prev !== null
              ? (prev - 1 + filteredItems.length) % filteredItems.length
              : null
        );
      }
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev !== null ? (prev + 1) % filteredItems.length : null
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, filteredItems.length]);

  return (
    <section className="relative overflow-hidden bg-[#faf7f0] py-12 sm:py-16 lg:py-20 w-full">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[2.5px] text-[#ad8954]">
            <Sparkles size={14} />
            {content.eyebrow}
          </span>
          <h2 className="mt-2 font-serif text-[30px] font-semibold leading-tight text-[#29231f] sm:text-[38px]">
            {content.title}
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[#817970]">
            {content.description}
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {categories.map((category, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                setActiveCategory(category);
                setSelectedIndex(null);
              }}
              className={`rounded-full border px-5 py-2 text-[12px] font-medium tracking-wide transition-all duration-300 ${
                activeCategory === category
                  ? "border-[#ad8954] bg-[#ad8954] text-white shadow-md"
                  : "border-[#dfd5c7] bg-white text-[#29231f] hover:border-[#ad8954] hover:text-[#ad8954]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={index}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                onClick={() => setSelectedIndex(index)}
                className="group relative h-[280px] cursor-pointer overflow-hidden rounded-[18px] bg-[#eee7dd] shadow-[0_8px_25px_rgba(41,35,31,0.06)] sm:h-[310px] lg:h-[330px]"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Hover Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#29231f]/85 via-[#29231f]/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Top-right Zoom Badge */}
                <div className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white/90 text-[#29231f] opacity-0 shadow-md backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <ZoomIn size={18} className="text-[#ad8954]" />
                </div>

                {/* Bottom Caption */}
                <div className="absolute inset-x-0 bottom-0 translate-y-4 p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="inline-block rounded-full bg-[#ad8954] px-3 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-white">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-serif text-[21px] font-semibold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[12.5px] text-[#e6dfd5]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Image Popup / Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[lab(8 2.1 2.94 / 0)] p-4 backdrop-blur-md sm:p-6"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label={content.closeLabel}
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black text-white transition-all duration-300 hover:bg-[#ad8954] hover:border-[#ad8954]"
            >
              <X size={20} />
            </button>

            {/* Previous Button */}
            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label={content.previousLabel}
                className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black text-white transition-all duration-300 hover:bg-[#ad8954] hover:border-[#ad8954] sm:left-8"
              >
                <ChevronLeft size={22} />
              </button>
            )}

            {/* Next Button */}
            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label={content.nextLabel}
                className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black text-white transition-all duration-300 hover:bg-[#ad8954] hover:border-[#ad8954] sm:right-8"
              >
                <ChevronRight size={22} />
              </button>
            )}

            {/* Modal Content */}
            <motion.div
              key={selectedItem.id}
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[20px] bg-[#29231f] shadow-2xl"
            >
              <div className="relative h-[55vh] w-full sm:h-[65vh]">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
