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
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);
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
    `text-base font-medium transition-colors duration-200 ${
      active
        ? "text-white font-semibold"
        : "text-white/70 hover:text-white"
    }`;

  return (
    <header className="kd-site-header fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 md:px-10 pointer-events-none">
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpenForPath(null)}
          className="fixed inset-0 z-0 pointer-events-auto lg:hidden bg-black/30"
        />
      )}
      <nav
        aria-label="Main navigation"
        className={`relative z-10 pointer-events-auto mx-auto max-w-[1380px] rounded-full px-4 sm:px-6 h-14 md:h-[66px] flex items-center justify-between gap-4 backdrop-blur-md lg:backdrop-blur-2xl transition-all duration-300 ${
          scrolled || mobileOpen
            ? "border border-[#FF5C7F]/55 bg-gradient-to-r from-[#280510]/90 via-[#47091b]/88 to-[#22040d]/90 shadow-[0_18px_54px_rgba(235,15,56,0.28),inset_0_1px_0_rgba(255,255,255,0.24)]"
            : "border border-[#FF5C7F]/40 bg-gradient-to-r from-[#24040e]/78 via-[#400818]/72 to-[#1d030b]/78 shadow-[0_14px_45px_rgba(180,12,44,0.22),inset_0_1px_0_rgba(255,255,255,0.2)]"
        }`}
      >
        {/* Left: Brand Logo */}
        <Link
          prefetch={false}
          href="/"
          className="inline-flex items-center shrink-0 pl-1"
          onClick={() => setMobileOpenForPath(null)}
        >
          <BrandLogo size="md" />
        </Link>

        {/* Center: Clean Horizontal Navigation Links (Desktop) */}
        <div className="hidden lg:flex items-center gap-7">
          <Link
          prefetch={false} href="/" className={navLinkClass(pathname === "/")}>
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
          prefetch={false}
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
                  className="absolute left-0 top-full pt-3 w-max min-w-[260px]"
                >
                  <div className="rounded-2xl border border-[#FF5C7F]/40 bg-gradient-to-b from-[#2c0511]/95 via-[#1a030a]/96 to-[#110207]/96 backdrop-blur-2xl p-2 shadow-[0_24px_60px_rgba(180,12,44,0.3)]">
                    {serviceMegaMenu.map((group) => (
                      <div key={group.title} className="space-y-1">
                        {group.items.map((item) => (
                          <Link
          prefetch={false}
                            key={item.href}
                            href={item.href}
                            onClick={() => setServicesDropdownOpen(false)}
                            className="block rounded-xl px-3.5 py-2 text-sm font-medium text-white/85 hover:text-white hover:bg-[#EB0F38]/18 whitespace-nowrap transition-colors"
                          >
                            {item.label}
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
          prefetch={false}
            href="/packages"
            className={navLinkClass(pathname.startsWith("/packages"))}
          >
            Package
          </Link>

          <Link
          prefetch={false}
            href="/industries"
            className={`whitespace-nowrap ${navLinkClass(
              pathname.startsWith("/industries")
            )}`}
          >
            Industries We Serve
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
                pathname.startsWith("/about") ||
                  pathname.startsWith("/blog") ||
                  pathname.startsWith("/partners") ||
                  pathname.startsWith("/contact")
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
                  <div className="rounded-2xl border border-[#FF5C7F]/40 bg-gradient-to-b from-[#2c0511]/95 via-[#1a030a]/96 to-[#110207]/96 backdrop-blur-2xl p-2 shadow-[0_24px_60px_rgba(180,12,44,0.3)] space-y-1">
                    <Link
          prefetch={false}
                      href="/about"
                      onClick={() => setCompanyDropdownOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-sm font-medium text-white/85 hover:text-white hover:bg-[#EB0F38]/18 transition-colors"
                    >
                      About Us
                    </Link>
                    <Link
          prefetch={false}
                      href="/partners"
                      onClick={() => setCompanyDropdownOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-sm font-medium text-white/85 hover:text-white hover:bg-[#EB0F38]/18 transition-colors"
                    >
                      Partner Program
                    </Link>
                    <Link
          prefetch={false}
                      href="/blog"
                      onClick={() => setCompanyDropdownOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-sm font-medium text-white/85 hover:text-white hover:bg-[#EB0F38]/18 transition-colors"
                    >
                      Blog
                    </Link>
                    <Link
          prefetch={false}
                      href="/contact"
                      onClick={() => setCompanyDropdownOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-sm font-medium text-white/85 hover:text-white hover:bg-[#EB0F38]/18 transition-colors"
                    >
                      Contact
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Pill CTA ("Let's Talk ↗") + Mobile Circular Menu Button */}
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
            className="lg:hidden h-10 w-10 rounded-full border border-[#FF5C7F]/35 bg-white/[0.06] flex items-center justify-center text-white"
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
            initial={{ opacity: 0, y: -8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.985 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className="relative z-10 pointer-events-auto lg:hidden mt-2.5 mx-auto max-w-[1380px] rounded-3xl overflow-hidden bg-gradient-to-b from-[#2c0511]/98 via-[#1a030a]/98 to-[#110207]/99 border border-[#FF5C7F]/40 shadow-[0_24px_64px_rgba(180,12,44,0.3)] max-h-[calc(100svh-88px)] overflow-y-auto will-change-transform"
          >
            <div className="px-5 sm:px-6 py-5 flex flex-col gap-2.5">
              <Link
          prefetch={false}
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
                    className={`h-5 w-5 text-[#EB0F38] transition-transform duration-150 ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="pl-2 pt-1.5 space-y-2.5 pb-2">
                    <Link
          prefetch={false}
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
          prefetch={false}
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
                  </div>
                )}
              </div>

              <Link
          prefetch={false}
                href="/packages"
                onClick={() => setMobileOpenForPath(null)}
                className="py-2 text-lg font-display font-semibold text-white border-b border-white/[0.08]"
              >
                Package
              </Link>

              <Link
          prefetch={false}
                href="/industries"
                onClick={() => setMobileOpenForPath(null)}
                className="py-2 text-lg font-display font-semibold text-white border-b border-white/[0.08]"
              >
                Industries We Serve
              </Link>

              <div className="border-b border-white/[0.08] pb-2">
                <button
                  type="button"
                  onClick={() => setMobileCompanyOpen((v) => !v)}
                  className="w-full py-2 flex items-center justify-between text-lg font-display font-semibold text-white"
                >
                  <span>Company</span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#EB0F38] transition-transform duration-150 ${
                      mobileCompanyOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileCompanyOpen && (
                  <div className="pl-3 pt-1 flex flex-col gap-1.5 pb-2">
                    <Link
          prefetch={false}
                      href="/about"
                      onClick={() => setMobileOpenForPath(null)}
                      className="py-1 text-sm text-white/80 hover:text-white"
                    >
                      About Us
                    </Link>
                    <Link
          prefetch={false}
                      href="/partners"
                      onClick={() => setMobileOpenForPath(null)}
                      className="py-1 text-sm text-white/80 hover:text-white"
                    >
                      Partner Program
                    </Link>
                    <Link
          prefetch={false}
                      href="/blog"
                      onClick={() => setMobileOpenForPath(null)}
                      className="py-1 text-sm text-white/80 hover:text-white"
                    >
                      Blog
                    </Link>
                    <Link
          prefetch={false}
                      href="/contact"
                      onClick={() => setMobileOpenForPath(null)}
                      className="py-1 text-sm text-white/80 hover:text-white"
                    >
                      Contact
                    </Link>
                  </div>
                )}
              </div>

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
