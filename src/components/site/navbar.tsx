"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig, serviceMegaMenu } from "@/lib/site-config";
import BrandLogo from "@/components/site/brand-logo";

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
      // Ignore storage errors
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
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
          ? "bg-[#050203]/88 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto max-w-[1360px] px-5 sm:px-8 md:px-12 h-16 md:h-[72px] flex items-center justify-between gap-4"
      >
        <Link
          href="/"
          onClick={() => {
            setMegaOpen(false);
            setMobileOpenForPath(null);
          }}
          className="flex items-center shrink-0"
          aria-label="Katella Digital Home"
        >
          <BrandLogo size="md" />
        </Link>

        {/* Clean Single-Row Desktop Nav */}
        <div className="hidden lg:flex items-center gap-7">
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
              className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors py-2 cursor-pointer ${
                isActive("/services") || megaOpen
                  ? "text-white font-semibold"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  megaOpen ? "rotate-180 text-[#E81C49]" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleCloseMega}
                  className="kd-mega-menu fixed left-1/2 -translate-x-1/2 top-[70px] w-[min(740px,calc(100vw-48px))] rounded-2xl border border-white/12 bg-[#080305]/96 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.8)] overflow-hidden z-50"
                >
                  <div className="grid grid-cols-2 gap-6 p-6">
                    {serviceMegaMenu.map((group) => (
                      <div key={group.title}>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5C7F] mb-3">
                          {group.title}
                        </p>
                        <ul className="space-y-1">
                          {group.items.map((item) => (
                            <li key={`${item.href}-${item.label}`}>
                              <Link
                                href={item.href}
                                onClick={() => setMegaOpen(false)}
                                className="block rounded-xl px-3 py-2 hover:bg-white/[0.06] transition-colors"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-sm font-semibold text-white">
                                    {item.label}
                                  </span>
                                  {item.badge && (
                                    <span className="rounded-full bg-[#E81C49]/20 border border-[#E81C49]/40 px-2 py-0.5 font-mono text-[9px] uppercase text-[#FF8CA4]">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                {item.description && (
                                  <p className="text-xs text-white/55 mt-0.5">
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {[
            { label: "Packages", href: "/packages" },
            { label: "Portfolio", href: "/portfolio" },
            { label: "Blog", href: "/blog" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "text-white font-semibold"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="h-9 w-9 rounded-full border border-white/12 bg-white/[0.04] hover:border-[#25D366]/50 hover:text-[#25D366] text-white/70 flex items-center justify-center transition-colors"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="h-9 w-9 rounded-full border border-white/12 bg-white/[0.04] hover:border-white/25 text-white/75 flex items-center justify-center transition-colors cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4 text-[#D61B44]" />
            )}
          </button>

          <button
            type="button"
            onClick={openContactModal}
            className="inline-flex items-center gap-2 rounded-full bg-[#E81C49] hover:bg-[#ff2857] text-white px-5 py-2.5 text-xs font-semibold tracking-wide transition-colors cursor-pointer"
          >
            <span>Book Free Call</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="h-9 w-9 rounded-full border border-white/12 bg-white/[0.04] text-white flex items-center justify-center"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4 text-[#C71F42]" />
            )}
          </button>

          <button
            type="button"
            onClick={() =>
              setMobileOpenForPath(mobileOpen ? null : pathname)
            }
            aria-label="Toggle menu"
            className="h-9 w-9 rounded-full border border-white/12 bg-white/[0.04] text-white flex items-center justify-center"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-white/10 bg-[#070204]/98 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-5 py-6 space-y-4">
              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((p) => !p)}
                  className="w-full flex items-center justify-between py-2 text-base font-medium text-white"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="pl-3 pt-1 pb-2 space-y-2 border-l border-white/10">
                    {serviceMegaMenu
                      .flatMap((g) => g.items)
                      .map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpenForPath(null)}
                          className="block py-1 text-sm text-white/70 hover:text-white"
                        >
                          {item.label}
                        </Link>
                      ))}
                  </div>
                )}
              </div>

              {[
                { label: "Packages", href: "/packages" },
                { label: "Portfolio", href: "/portfolio" },
                { label: "Blog", href: "/blog" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpenForPath(null)}
                  className="block py-2 text-base font-medium text-white/85 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}

              <button
                type="button"
                onClick={openContactModal}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#E81C49] text-white px-5 py-3 text-sm font-semibold"
              >
                <span>Book Free Call</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
