"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { siteConfig, serviceMegaMenu } from "@/lib/site-config";
import BrandLogo from "@/components/site/brand-logo";

const NAV_LINKS = [
  { label: "Packages", href: "/packages" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenForPath, setMobileOpenForPath] = useState<string | null>(
    null
  );
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mobileOpen = mobileOpenForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpenForPath(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const openMega = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => setMegaOpen(false), 150);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const openContactModal = () => {
    setMobileOpenForPath(null);
    setMegaOpen(false);
    window.dispatchEvent(new CustomEvent("open-contact-modal"));
  };

  return (
    <header
      className={`kd-site-header fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen || megaOpen
          ? "bg-[#040102]/95 backdrop-blur-md border-b border-[#F7F3F4]/10"
          : "bg-[#040102]/92 backdrop-blur-md border-b border-[#F7F3F4]/10 lg:bg-transparent lg:backdrop-blur-none lg:border-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14 h-[72px] lg:h-[76px] flex items-center justify-between gap-4"
      >
        <Link
          href="/"
          onClick={() => {
            setMegaOpen(false);
            setMobileOpenForPath(null);
          }}
          className="group flex items-center shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E81C49]"
          aria-label="Katella Digital Home"
        >
          <BrandLogo size="md" forceDarkSurface />
        </Link>

        {/* Desktop Editorial Links */}
        <div className="hidden lg:flex items-center gap-9">
          <div
            ref={megaRef}
            className="relative"
            onMouseEnter={openMega}
            onMouseLeave={scheduleCloseMega}
          >
            <Link
              href="/services"
              id="nav-services-trigger"
              onClick={() => setMegaOpen(false)}
              aria-expanded={megaOpen}
              className={`inline-flex items-center gap-1.5 text-[13px] tracking-[0.02em] py-2 transition-colors ${
                isActive("/services") || megaOpen
                  ? "text-[#F7F3F4] font-semibold"
                  : "text-[#A99DA0] hover:text-[#F7F3F4] font-medium"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  megaOpen ? "rotate-180 text-[#E81C49]" : ""
                }`}
              />
            </Link>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleCloseMega}
                  className="fixed left-1/2 -translate-x-1/2 top-[76px] w-[min(820px,calc(100vw-48px))] bg-[#080305] border border-[#F7F3F4]/12 shadow-[0_32px_90px_rgba(0,0,0,0.85)] overflow-hidden z-50"
                >
                  <div className="h-[2px] w-full bg-gradient-to-r from-[#D61B44] via-[#FF5C7F]/60 to-transparent" />
                  <div className="grid grid-cols-2 divide-x divide-[#F7F3F4]/10">
                    {serviceMegaMenu.map((group) => (
                      <div key={group.title} className="p-7">
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF5C7F] mb-5">
                          {group.title}
                        </p>
                        <ul className="space-y-1">
                          {group.items.map((item) => (
                            <li key={`${item.href}-${item.label}`}>
                              <Link
                                href={item.href}
                                onClick={() => setMegaOpen(false)}
                                className="group/item flex items-start justify-between gap-3 py-2.5 px-3 -mx-3 hover:bg-[#F7F3F4]/[0.04] transition-colors"
                              >
                                <div>
                                  <div className="flex items-center gap-2.5">
                                    <span className="text-sm font-medium text-[#F7F3F4] group-hover/item:text-white transition-colors">
                                      {item.label}
                                    </span>
                                    {item.badge && (
                                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#FF5C7F] border border-[#D61B44]/40 px-1.5 py-0.5">
                                        {item.badge}
                                      </span>
                                    )}
                                  </div>
                                  {item.description && (
                                    <p className="text-xs text-[#A99DA0] mt-1 leading-relaxed">
                                      {item.description}
                                    </p>
                                  )}
                                </div>
                                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 mt-1 text-[#6D6064] group-hover/item:text-[#E81C49] transition-colors" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="px-7 py-3.5 bg-[#0D0608] border-t border-[#F7F3F4]/10 flex items-center justify-between text-xs">
                    <span className="text-[#A99DA0]">
                      Not sure where to start? Get a free 30-min local market audit.
                    </span>
                    <Link
                      href="/services"
                      onClick={() => setMegaOpen(false)}
                      className="font-mono uppercase tracking-[0.14em] text-[11px] text-[#F7F3F4] hover:text-[#FF5C7F] inline-flex items-center gap-1 transition-colors"
                    >
                      All Services
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-[13px] tracking-[0.02em] py-2 transition-colors ${
                  active
                    ? "text-[#F7F3F4] font-semibold"
                    : "text-[#A99DA0] hover:text-[#F7F3F4] font-medium kd-editorial-underline"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#E81C49]"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right Editorial Actions */}
        <div className="hidden lg:flex items-center gap-6">
          <a
            href={siteConfig.phoneHref}
            className="hidden xl:inline-block font-mono text-[11px] tracking-[0.08em] text-[#A99DA0] hover:text-[#F7F3F4] transition-colors"
          >
            {siteConfig.phone}
          </a>

          <button
            type="button"
            id="nav-book-call-btn"
            onClick={openContactModal}
            className="group inline-flex items-center gap-2 bg-[#D61B44] hover:bg-[#E81C49] text-white px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
          >
            <span>Book Free Call</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex lg:hidden items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={openContactModal}
            className="h-10 inline-flex items-center justify-center whitespace-nowrap bg-[#D61B44] hover:bg-[#E81C49] text-white px-3.5 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
          >
            Free Call
          </button>
          <button
            type="button"
            id="nav-mobile-toggle"
            onClick={() =>
              setMobileOpenForPath(mobileOpen ? null : pathname)
            }
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="h-10 w-10 border border-[#F7F3F4]/15 bg-[#0A0507] text-[#F7F3F4] flex items-center justify-center shrink-0 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer + Full-Height Scrim */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpenForPath(null)}
              aria-hidden="true"
              className="lg:hidden fixed inset-0 top-[72px] bg-[#040102]/80 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden relative z-50 border-t border-[#F7F3F4]/10 bg-[#040102] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.9)]"
            >
            <div className="px-6 py-7 space-y-1 divide-y divide-[#F7F3F4]/8">
              <div className="pb-3">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((p) => !p)}
                  className="w-full flex items-center justify-between py-2.5 text-base font-medium text-[#F7F3F4] cursor-pointer"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#A99DA0] transition-transform ${
                      mobileServicesOpen ? "rotate-180 text-[#E81C49]" : ""
                    }`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="pl-4 pt-1 pb-2 space-y-2 border-l border-[#D61B44]/50">
                    {serviceMegaMenu
                      .flatMap((g) => g.items)
                      .map((item) => (
                        <Link
                          key={`${item.href}-${item.label}`}
                          href={item.href}
                          onClick={() => setMobileOpenForPath(null)}
                          className="block py-1 text-sm text-[#A99DA0] hover:text-[#F7F3F4]"
                        >
                          {item.label}
                        </Link>
                      ))}
                  </div>
                )}
              </div>

              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpenForPath(null)}
                  className="block py-3.5 text-base font-medium text-[#F7F3F4]/90 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}

              <div className="pt-6 space-y-3 border-none">
                <a
                  href={siteConfig.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpenForPath(null)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#D61B44] hover:bg-[#E81C49] text-white px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>Book Free 30-Min Call</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.phoneHref}
                  className="block text-center font-mono text-xs text-[#A99DA0] py-1"
                >
                  {siteConfig.phone} · {siteConfig.email}
                </a>
              </div>
            </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
