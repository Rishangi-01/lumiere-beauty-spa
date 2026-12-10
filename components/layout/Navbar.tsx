
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { spaContentData } from "@/data";

export default function Navbar() {
  const navigation = spaContentData.navigation;
  const navLinks = navigation.links;
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const normalizePath = (path: string) => path.replace(/\/+$/, "") || "/";
  const currentPath = normalizePath(pathname);
  const isRouteActive = (href: string) => {
    if (!href) return false;

    const route = normalizePath(href);
    return (
      currentPath === route ||
      (route !== "/" && currentPath.startsWith(`${route}/`))
    );
  };
  const isLinkActive = (link: (typeof navLinks)[number]) =>
    isRouteActive(link.href) ||
    Boolean(link.dropdown?.some((item) => isRouteActive(item.href)));

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="absolute top-0 left-0 z-50 w-full bg-[#f8f3eb]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-[82px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12 xl:px-12">

        {/* LOGO */}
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

        {/* DESKTOP NAVIGATION */}
        <nav aria-label={navigation.ariaLabel} className="hidden items-center gap-7 xl:flex">
          {navLinks.map((link, index) => {
            const active = isLinkActive(link);

            return (
            <div
              key={index}
              className="group relative"
              onMouseEnter={() =>
                link.dropdown && setActiveDropdown(link.name)
              }
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={link.href}
                aria-current={isRouteActive(link.href) ? "page" : undefined}
                className={`relative flex items-center gap-1 py-3 text-[13px] font-medium tracking-wide transition-colors duration-300 ${
                  active
                    ? "text-[#59472f]"
                    : "text-[#39342e] hover:text-[#a9854e]"
                }`}
              >
                {link.name}

                {link.dropdown && (
                  <ChevronDown
                    size={13}
                    className="transition-transform duration-300 group-hover:rotate-180"
                  />
                )}

                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-[#b18c53] transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>

              {/* DROPDOWN */}
              <AnimatePresence>
                {link.dropdown && activeDropdown === link.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="absolute left-0 top-full min-w-[220px] overflow-hidden rounded-b-xl border border-[#e8dfd1] bg-[#faf6ef] py-3 shadow-[0_15px_40px_rgba(65,48,25,0.12)]"
                  >
                    {link.dropdown.map((item, index) => {
                      const itemActive = isRouteActive(item.href);

                      return (
                        <Link
                          key={index}
                          href={item.href}
                          aria-current={itemActive ? "page" : undefined}
                          className={`block px-5 py-3 text-[13px] transition-all duration-300 hover:bg-[#eee5d8] hover:pl-7 hover:text-[#a17b42] ${
                            itemActive
                              ? "bg-[#eee5d8] text-[#a17b42]"
                              : "text-[#514638]"
                          }`}
                        >
                          {item.name}
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            );
          })}
        </nav>

        {/* RIGHT ACTIONS */}
        <div className="hidden items-center gap-6 xl:flex">

          {/* CONTACT BUTTON */}
          <Link
            href={navigation.contactHref}
            aria-current={isRouteActive(navigation.contactHref) ? "page" : undefined}
            className={`group flex items-center gap-2 rounded-full px-7 py-3 text-[12px] font-medium text-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:bg-[#947344] hover:shadow-[0_8px_25px_rgba(153,119,67,0.25)] ${
              isRouteActive(navigation.contactHref)
                ? "bg-[#947344]"
                : "bg-[#b79560]"
            }`}
          >
            {navigation.contactLabel}
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* MOBILE ACTIONS */}
        <div className="flex items-center gap-3 xl:hidden">

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={
              mobileOpen
                ? navigation.closeMenuLabel
                : navigation.openMenuLabel
            }
            aria-expanded={mobileOpen}
            className="relative z-50 flex h-10 w-10 items-center justify-center text-[#59472f]"
          >
            {mobileOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 82px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="absolute left-0 top-full w-full overflow-y-auto border-t border-[#e9dfd1] bg-[#f8f3eb] xl:hidden"
          >
            <div className="flex flex-col px-7 pb-10 pt-5">

              {navLinks.map((link, index) => {
                const active = isLinkActive(link);

                return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className="border-b border-[#e8dfd2]"
                >
                  <div className="flex items-center justify-between">
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isRouteActive(link.href) ? "page" : undefined}
                      className={`flex-1 py-5 text-[15px] tracking-wide transition-colors ${
                        active
                          ? "text-[#a17b42]"
                          : "text-[#39342e] hover:text-[#a17b42]"
                      }`}
                    >
                      {link.name}
                    </Link>

                    {link.dropdown && (
                      <button
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === link.name
                              ? null
                              : link.name
                          )
                        }
                        aria-label={`Toggle ${link.name} submenu`}
                        className="p-3 text-[#59472f]"
                      >
                        <ChevronDown
                          size={18}
                          className={`transition-transform duration-300 ${activeDropdown === link.name
                              ? "rotate-180"
                              : ""
                            }`}
                        />
                      </button>
                    )}
                  </div>

                  <AnimatePresence>
                    {link.dropdown &&
                      activeDropdown === link.name && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-4 pl-5">
                            {link.dropdown.map((item, index) => {
                              const itemActive = isRouteActive(item.href);

                              return (
                                <Link
                                  key={index}
                                  href={item.href}
                                  onClick={() => setMobileOpen(false)}
                                  aria-current={itemActive ? "page" : undefined}
                                  className={`block py-3 text-sm transition-colors hover:text-[#b79560] ${
                                    itemActive
                                      ? "font-semibold text-[#a17b42]"
                                      : "text-[#756653]"
                                  }`}
                                >
                                  {item.name}
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                  </AnimatePresence>
                </motion.div>
                );
              })}

              {/* MOBILE CONTACT BUTTON */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-8"
              >
                <Link
                  href={navigation.contactHref}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isRouteActive(navigation.contactHref) ? "page" : undefined}
                  className={`group flex w-full items-center justify-center gap-3 rounded-full px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-[#947344] ${
                    isRouteActive(navigation.contactHref)
                      ? "bg-[#947344]"
                      : "bg-[#b79560]"
                  }`}
                >
                  {navigation.contactMobileLabel}
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>

              <p className="mt-8 text-center text-[11px] tracking-[3px] text-[#a18c70]">
                BEAUTY • WELLNESS • LIFESTYLE
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
