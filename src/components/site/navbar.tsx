"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Sun,
  Moon,
} from "lucide-react";
import { siteConfig, serviceMegaMenu } from "@/lib/site-config";
import BrandLogo from "@/components/site/brand-logo";

function XIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.95L0 24l6.31-1.65a11.9 11.9 0 0 0 5.75 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42zM12.06 21.8h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.9 9.88zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mobileOpenForPath, setMobileOpenForPath] = useState<string | null>(
    null
  );
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mobileOpen = mobileOpenForPath === pathname;

  useEffect(() => {
    const saved =
      document.documentElement.getAttribute("data-theme") === "light"
        ? "light"
        : "dark";
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(saved);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("kd-theme", next);
    } catch {
      // Ignore storage errors in private mode
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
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
    closeTimeoutRef.current = setTimeout(() => setMegaOpen(false), 140);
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
          ? "bg-[#060000]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
          : "bg-[#060000]/45 backdrop-blur-md border-b border-white/[0.06]"
      }`}
    >
      {/* Top Utility Bar — desktop only, collapses smoothly on scroll */}
      <div
        className={`kd-topbar hidden lg:block overflow-hidden transition-all duration-300 border-b border-white/[0.07] bg-[#060000]/65 ${
          scrolled ? "max-h-0 opacity-0 border-b-0" : "max-h-10 opacity-100"
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 h-9 flex items-center justify-between text-[11px] text-white/70">
          <div className="flex items-center gap-5">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="h-3 w-3 text-[#C71F42]" />
              <span>{siteConfig.phone}</span>
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="h-3 w-3 text-[#C71F42]" />
              <span>{siteConfig.email}</span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-white/60">
              <MapPin className="h-3 w-3 text-[#C71F42]" />
              <span>{siteConfig.address.short}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-white/60">
              <Clock className="h-3 w-3 text-[#C71F42]" />
              <span>{siteConfig.hours}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-white/40 font-mono uppercase tracking-[0.16em] text-[10px]">
              Follow:
            </span>
            {siteConfig.socials.map((social) => {
              const isPlaceholder = social.href === "#";
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={isPlaceholder ? undefined : "_blank"}
                  rel={isPlaceholder ? undefined : "noopener noreferrer"}
                  onClick={(e) => {
                    if (isPlaceholder) e.preventDefault();
                  }}
                  aria-label={social.label}
                  className="text-white/60 hover:text-[#C71F42] transition-colors"
                >
                  {social.label === "Facebook" && (
                    <Facebook className="h-3.5 w-3.5" />
                  )}
                  {social.label === "Instagram" && (
                    <Instagram className="h-3.5 w-3.5" />
                  )}
                  {social.label === "LinkedIn" && (
                    <Linkedin className="h-3.5 w-3.5" />
                  )}
                  {social.label === "X" && <XIcon className="h-3 w-3" />}
                  {social.label === "YouTube" && (
                    <Youtube className="h-3.5 w-3.5" />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Main navigation"
        className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-4"
      >
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={() => {
            setMegaOpen(false);
            setMobileOpenForPath(null);
          }}
          className="flex items-center group shrink-0"
          aria-label="Katella Digital Home"
        >
          <BrandLogo size="md" />
        </Link>

        {/* Desktop Nav Links: Home, Services, Package, Company, Contact */}
        <div className="hidden lg:flex items-center gap-7">
          <Link
            href="/"
            className={`text-[14.5px] font-medium tracking-wide transition-colors ${
              isActive("/")
                ? "text-white font-semibold"
                : "text-white/75 hover:text-white"
            }`}
          >
            Home
          </Link>

          {/* Services Dropdown (Services Only — No Packages) */}
          <div
            ref={megaRef}
            className="relative"
            onMouseEnter={openMega}
            onMouseLeave={scheduleCloseMega}
          >
            <button
              type="button"
              onClick={() => setMegaOpen((prev) => !prev)}
              aria-expanded={megaOpen}
              className={`inline-flex items-center gap-1.5 text-[14.5px] font-medium tracking-wide transition-colors py-2 cursor-pointer ${
                isActive("/services") || megaOpen
                  ? "text-white font-semibold"
                  : "text-white/75 hover:text-white"
              }`}
            >
              Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  megaOpen ? "rotate-180 text-[#C71F42]" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleCloseMega}
                  className="kd-mega-menu fixed left-1/2 -translate-x-1/2 top-[76px] w-[min(620px,calc(100vw-48px))] rounded-2xl border border-white/14 bg-[#070204]/96 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.78)] overflow-hidden z-50"
                >
                  <div className="p-6">
                    {serviceMegaMenu.map((group) => (
                      <div key={group.title}>
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF5C7F] mb-3">
                          {group.title}
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {group.items.map((item) => (
                            <li key={`${item.href}-${item.label}`}>
                              <Link
                                href={item.href}
                                onClick={() => setMegaOpen(false)}
                                className="block rounded-xl px-3.5 py-3 hover:bg-white/[0.06] transition-colors border border-transparent hover:border-white/10"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[13.5px] font-semibold text-white">
                                    {item.label}
                                  </span>
                                  {item.badge && (
                                    <span className="rounded-full border border-[#FF5C7F]/40 bg-[#D61B44]/20 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#FFD0DA]">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                {item.description && (
                                  <p className="text-[11.5px] text-white/55 mt-1 leading-snug">
                                    {item.description}
                                  </p>
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Mega-Menu Footer Strip */}
                  <div className="kd-mega-footer flex items-center justify-between px-6 py-3.5 border-t border-white/10 bg-[#040102]/85">
                    <p className="text-xs text-white/65">
                      Built for home remodeling &amp; trade contractors.
                    </p>
                    <Link
                      href="/services"
                      onClick={() => setMegaOpen(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:text-[#FF5C7F] transition-colors"
                    >
                      All Services
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/packages"
            className={`text-[14.5px] font-medium tracking-wide transition-colors ${
              isActive("/packages")
                ? "text-white font-semibold"
                : "text-white/75 hover:text-white"
            }`}
          >
            Package
          </Link>

          {/* Company Dropdown (About Us & Blog) */}
          <div className="relative group">
            <Link
              href="/about"
              className={`inline-flex items-center gap-1.5 text-[14.5px] font-medium tracking-wide transition-colors py-2 ${
                isActive("/about") || isActive("/blog")
                  ? "text-white font-semibold"
                  : "text-white/75 hover:text-white"
              }`}
            >
              Company
              <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
            </Link>
            <div className="pointer-events-none opacity-0 group-hover:pointer-events-auto group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full pt-2 w-52 z-50">
              <div className="rounded-2xl border border-white/14 bg-[#070204]/96 backdrop-blur-2xl shadow-[0_18px_50px_rgba(0,0,0,0.75)] p-2 space-y-1">
                <Link
                  href="/about"
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/85 hover:text-white hover:bg-white/[0.06] transition-colors"
                >
                  About Us
                </Link>
                <Link
                  href="/blog"
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/85 hover:text-white hover:bg-white/[0.06] transition-colors"
                >
                  Blog
                </Link>
              </div>
            </div>
          </div>

          <Link
            href="/contact"
            className={`text-[14.5px] font-medium tracking-wide transition-colors ${
              isActive("/contact")
                ? "text-white font-semibold"
                : "text-white/75 hover:text-white"
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Right Utility Cluster: WhatsApp + Dark/Light Mode + Free Consultation */}
        <div className="hidden lg:flex items-center gap-2.5">
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="Chat with us on WhatsApp"
            className="h-10 w-10 rounded-full border border-[#25D366]/45 bg-[#25D366]/15 hover:bg-[#25D366] text-[#25D366] hover:text-white flex items-center justify-center transition-all duration-200 shadow-[0_0_18px_rgba(37,211,102,0.18)] hover:shadow-[0_0_24px_rgba(37,211,102,0.5)]"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="h-10 w-10 rounded-full border border-white/15 bg-white/[0.06] hover:border-[#D61B44]/60 hover:bg-[#D61B44]/15 text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-[#FF8CA4]" />
            ) : (
              <Moon className="h-4 w-4 text-[#D61B44]" />
            )}
          </button>

          <button
            type="button"
            onClick={openContactModal}
            className="group inline-flex items-center gap-2 rounded-full bg-white hover:bg-white/92 text-[#050203] px-5 py-2.5 text-xs font-bold tracking-[0.06em] uppercase transition-all duration-200 cursor-pointer shadow-[0_6px_22px_rgba(0,0,0,0.4)]"
          >
            Free Consultation
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Mobile Actions: WhatsApp + Theme Toggle + Hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="h-9 w-9 rounded-full border border-[#25D366]/45 bg-[#25D366]/15 text-[#25D366] flex items-center justify-center"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="h-9 w-9 rounded-full border border-white/15 bg-white/[0.06] text-white flex items-center justify-center"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-[#FF8CA4]" />
            ) : (
              <Moon className="h-4 w-4 text-[#C71F42]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpenForPath(mobileOpen ? null : pathname)}
            className="h-9 w-9 rounded-lg border border-white/15 bg-white/[0.06] flex items-center justify-center text-white"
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
            className="kd-mobile-drawer lg:hidden overflow-hidden bg-[#060000]/98 border-t border-white/10 max-h-[calc(100svh-64px)] overflow-y-auto"
          >
            <div className="px-5 sm:px-6 py-6 flex flex-col gap-3">
              <Link
                href="/"
                onClick={() => setMobileOpenForPath(null)}
                className="py-2 text-lg font-display font-semibold text-white border-b border-white/[0.08]"
              >
                Home
              </Link>

              {/* Expandable Services Accordion */}
              <div className="border-b border-white/[0.08] pb-2">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  className="w-full py-2 flex items-center justify-between text-lg font-display font-semibold text-white"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#C71F42] transition-transform ${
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
                      className="overflow-hidden pl-2 pt-2 space-y-4 pb-3"
                    >
                      <Link
                        href="/services"
                        onClick={() => setMobileOpenForPath(null)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FF4D73]"
                      >
                        All Services <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      {serviceMegaMenu.map((group) => (
                        <div key={group.title}>
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 mb-2">
                            {group.title}
                          </p>
                          <ul className="space-y-1.5">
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
                        </div>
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

              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={openContactModal}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#050203] px-5 py-3.5 text-sm font-bold tracking-[0.04em] uppercase"
                >
                  Free Consultation
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366]/50 bg-[#25D366]/15 text-[#25D366] px-5 py-3.5 text-sm font-semibold"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp Chat
                </a>
              </div>

              <div className="pt-4 mt-2 border-t border-white/10 space-y-2 text-xs text-white/60">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C71F42]" />
                  {siteConfig.phone}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 text-[#C71F42]" />
                  {siteConfig.email}
                </a>
                <p className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#C71F42]" />
                  {siteConfig.address.short}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
