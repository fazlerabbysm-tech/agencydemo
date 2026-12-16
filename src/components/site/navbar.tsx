"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { serviceMegaMenu } from "@/lib/site-config";
import BrandLogo from "@/components/site/brand-logo";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenForPath, setMobileOpenForPath] = useState<string | null>(
    null
  );
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);
  const servicesTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const companyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mobileOpen = mobileOpenForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openContactModal = () => {
    setMobileOpenForPath(null);
    setServicesDropdownOpen(false);
    setCompanyDropdownOpen(false);
    window.dispatchEvent(new CustomEvent("open-contact-modal"));
  };

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium transition-colors ${
      active ? "text-white font-semibold" : "text-white/75 hover:text-white"
    }`;

  return (
    <header
      className={`kd-site-header fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#040102]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
          : "bg-[#040102]/40 backdrop-blur-md border-b border-white/[0.06]"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 h-16 md:h-20 flex items-center justify-between gap-6"
      >
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="inline-flex items-center shrink-0"
          onClick={() => setMobileOpenForPath(null)}
        >
          <BrandLogo size="md" />
        </Link>

        {/* Center: Clean Horizontal Links (Desktop) */}
        <div className="hidden lg:flex items-center gap-8">
          <Link href="/" className={navLinkClass(pathname === "/")}>
            Home
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => {
              if (servicesTimeoutRef.current)
                clearTimeout(servicesTimeoutRef.current);
              setServicesDropdownOpen(true);
            }}
            onMouseLeave={() => {
              servicesTimeoutRef.current = setTimeout(
                () => setServicesDropdownOpen(false),
                120
              );
            }}
          >
            <Link
              href="/services"
              className={`inline-flex items-center gap-1 ${navLinkClass(
                pathname.startsWith("/services")
              )}`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  servicesDropdownOpen ? "rotate-180 text-[#FF2E55]" : ""
                }`}
              />
            </Link>

            <AnimatePresence>
              {servicesDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full pt-3 w-[320px]"
                >
                  <div className="rounded-2xl border border-white/15 bg-[#080204]/95 backdrop-blur-2xl p-3 shadow-[0_24px_60px_rgba(0,0,0,0.8)]">
                    {serviceMegaMenu.map((group) => (
                      <div key={group.title} className="space-y-1">
                        {group.items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setServicesDropdownOpen(false)}
                            className="block rounded-xl px-3.5 py-2.5 hover:bg-white/[0.06] transition-colors"
                          >
                            <p className="text-sm font-semibold text-white">
                              {item.label}
                            </p>
                            {item.description && (
                              <p className="text-xs text-white/55 mt-0.5 line-clamp-1">
                                {item.description}
                              </p>
                            )}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/packages"
            className={navLinkClass(pathname.startsWith("/packages"))}
          >
            Package
          </Link>

          {/* Company Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => {
              if (companyTimeoutRef.current)
                clearTimeout(companyTimeoutRef.current);
              setCompanyDropdownOpen(true);
            }}
            onMouseLeave={() => {
              companyTimeoutRef.current = setTimeout(
                () => setCompanyDropdownOpen(false),
                120
              );
            }}
          >
            <button
              type="button"
              className={`inline-flex items-center gap-1 cursor-pointer ${navLinkClass(
                pathname.startsWith("/about") || pathname.startsWith("/blog")
              )}`}
            >
              <span>Company</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  companyDropdownOpen ? "rotate-180 text-[#FF2E55]" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {companyDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full pt-3 w-[200px]"
                >
                  <div className="rounded-2xl border border-white/15 bg-[#080204]/95 backdrop-blur-2xl p-2 shadow-[0_24px_60px_rgba(0,0,0,0.8)] space-y-1">
                    <Link
                      href="/about"
                      onClick={() => setCompanyDropdownOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-sm font-medium text-white/85 hover:text-white hover:bg-white/[0.06] transition-colors"
                    >
                      About Us
                    </Link>
                    <Link
                      href="/blog"
                      onClick={() => setCompanyDropdownOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-sm font-medium text-white/85 hover:text-white hover:bg-white/[0.06] transition-colors"
                    >
                      Blog
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/contact"
            className={navLinkClass(pathname.startsWith("/contact"))}
          >
            Contact
          </Link>
        </div>

        {/* Right: Pill CTA ("Let's Talk ↗") + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openContactModal}
            className="hidden lg:inline-flex items-center gap-2 rounded-full bg-white hover:bg-white/92 text-[#050203] px-5 py-2.5 text-sm font-bold tracking-tight transition-all duration-200 cursor-pointer shadow-[0_6px_22px_rgba(0,0,0,0.4)]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-4 w-4 text-[#EB0F38]" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpenForPath(mobileOpen ? null : pathname)}
            className="lg:hidden h-10 w-10 rounded-xl border border-white/15 bg-white/[0.06] flex items-center justify-center text-white"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-[#040102]/98 backdrop-blur-2xl border-t border-white/10 max-h-[calc(100svh-64px)] overflow-y-auto"
          >
            <div className="px-5 sm:px-6 py-6 flex flex-col gap-3">
              <Link
                href="/"
                onClick={() => setMobileOpenForPath(null)}
                className="py-2 text-lg font-display font-semibold text-white border-b border-white/[0.08]"
              >
                Home
              </Link>

              <div className="border-b border-white/[0.08] pb-2">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  className="w-full py-2 flex items-center justify-between text-lg font-display font-semibold text-white"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#EB0F38] transition-transform ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-2 pt-2 space-y-3 pb-3"
                    >
                      <Link
                        href="/services"
                        onClick={() => setMobileOpenForPath(null)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FF4D73]"
                      >
                        All Services <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      {serviceMegaMenu.map((group) => (
                        <ul key={group.title} className="space-y-1.5">
                          {group.items.map((item) => (
                            <li key={`${item.href}-${item.label}`}>
                              <Link
                                href={item.href}
                                onClick={() => setMobileOpenForPath(null)}
                                className="block py-1 text-sm text-white/80 hover:text-white"
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/packages"
                onClick={() => setMobileOpenForPath(null)}
                className="py-2 text-lg font-display font-semibold text-white border-b border-white/[0.08]"
              >
                Package
              </Link>

              <div className="border-b border-white/[0.08] py-2 space-y-2">
                <p className="text-lg font-display font-semibold text-white">
                  Company
                </p>
                <div className="pl-3 flex flex-col gap-1.5">
                  <Link
                    href="/about"
                    onClick={() => setMobileOpenForPath(null)}
                    className="py-1 text-sm text-white/80 hover:text-white"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/blog"
                    onClick={() => setMobileOpenForPath(null)}
                    className="py-1 text-sm text-white/80 hover:text-white"
                  >
                    Blog
                  </Link>
                </div>
              </div>

              <Link
                href="/contact"
                onClick={() => setMobileOpenForPath(null)}
                className="py-2 text-lg font-display font-semibold text-white border-b border-white/[0.08]"
              >
                Contact
              </Link>

              <div className="mt-3">
                <button
                  type="button"
                  onClick={openContactModal}
                  className="kd-cta-glow w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold text-white"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
