"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, X } from "lucide-react";
import { serviceMegaMenu } from "@/lib/site-config";
import BrandLogo from "@/components/site/brand-logo";

function StaggeredMenuIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <line x1="6" y1="7" x2="18" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="8" y1="17" x2="16" y2="17" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpenForPath, setMenuOpenForPath] = useState<string | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);

  const menuOpen = menuOpenForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openContactModal = () => {
    setMenuOpenForPath(null);
    window.dispatchEvent(new CustomEvent("open-contact-modal"));
  };

  return (
    <header
      className={`kd-site-header fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-[#040102]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      {/* Minimalist Top Bar: Brand Logo Left + Circular Menu Trigger Right */}
      <nav
        aria-label="Main navigation"
        className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 h-16 md:h-20 flex items-center justify-between gap-4"
      >
        <Link
          href="/"
          className="inline-flex items-center group"
          onClick={() => setMenuOpenForPath(null)}
        >
          <BrandLogo size="md" />
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpenForPath(menuOpen ? null : pathname)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="relative h-11 w-11 rounded-full border border-white/25 hover:border-[#FF2E55] bg-white/[0.04] hover:bg-[#EB0F38]/15 flex items-center justify-center text-white transition-all duration-200 cursor-pointer"
        >
          {/* Subtle crimson arc highlight on ring */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[1px] rounded-full border border-transparent border-t-[#EB0F38]/80 border-r-[#FF2E55]/45"
          />
          {menuOpen ? (
            <X className="h-4 w-4 text-white" />
          ) : (
            <StaggeredMenuIcon className="h-4 w-4 text-white" />
          )}
        </button>
      </nav>

      {/* Slide-Down Navigation Drawer (Desktop & Mobile) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden bg-[#040102]/98 backdrop-blur-2xl border-t border-white/10 max-h-[calc(100svh-64px)] overflow-y-auto"
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 py-6 sm:py-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-7 flex flex-col gap-2">
                  <Link
                    href="/"
                    onClick={() => setMenuOpenForPath(null)}
                    className="py-2.5 text-xl sm:text-2xl font-display font-bold text-white hover:text-[#FF2E55] border-b border-white/[0.08] transition-colors"
                  >
                    Home
                  </Link>

                  {/* Expandable Services */}
                  <div className="border-b border-white/[0.08] pb-2">
                    <button
                      type="button"
                      onClick={() => setServicesOpen((v) => !v)}
                      className="w-full py-2.5 flex items-center justify-between text-xl sm:text-2xl font-display font-bold text-white hover:text-[#FF2E55] transition-colors cursor-pointer"
                    >
                      <span>Services</span>
                      <ChevronDown
                        className={`h-5 w-5 text-[#EB0F38] transition-transform ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pl-2 pt-2 space-y-3 pb-3"
                        >
                          <Link
                            href="/services"
                            onClick={() => setMenuOpenForPath(null)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FF4D73]"
                          >
                            All Services <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                          {serviceMegaMenu.map((group) => (
                            <ul
                              key={group.title}
                              className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                            >
                              {group.items.map((item) => (
                                <li key={`${item.href}-${item.label}`}>
                                  <Link
                                    href={item.href}
                                    onClick={() => setMenuOpenForPath(null)}
                                    className="block rounded-xl border border-white/10 bg-white/[0.03] hover:border-[#FF2E55]/45 px-3.5 py-2.5 text-sm text-white/85 hover:text-white transition-colors"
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
                    onClick={() => setMenuOpenForPath(null)}
                    className="py-2.5 text-xl sm:text-2xl font-display font-bold text-white hover:text-[#FF2E55] border-b border-white/[0.08] transition-colors"
                  >
                    Package
                  </Link>

                  <div className="border-b border-white/[0.08] py-2.5 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xl sm:text-2xl font-display font-bold text-white">
                      Company
                    </span>
                    <div className="flex items-center gap-4">
                      <Link
                        href="/about"
                        onClick={() => setMenuOpenForPath(null)}
                        className="text-sm font-medium text-white/75 hover:text-white"
                      >
                        About Us
                      </Link>
                      <Link
                        href="/blog"
                        onClick={() => setMenuOpenForPath(null)}
                        className="text-sm font-medium text-white/75 hover:text-white"
                      >
                        Blog
                      </Link>
                    </div>
                  </div>

                  <Link
                    href="/contact"
                    onClick={() => setMenuOpenForPath(null)}
                    className="py-2.5 text-xl sm:text-2xl font-display font-bold text-white hover:text-[#FF2E55] border-b border-white/[0.08] transition-colors"
                  >
                    Contact
                  </Link>
                </div>

                <div className="md:col-span-5 md:pl-6 flex flex-col justify-between gap-5 pt-2 md:pt-0">
                  <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-5 space-y-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF6B8A]">
                      Free Strategy Audit
                    </p>
                    <p className="text-sm text-white/75 leading-relaxed">
                      Get a 30-minute growth roadmap tailored for your home
                      remodeling or trade business.
                    </p>
                    <button
                      type="button"
                      onClick={openContactModal}
                      className="kd-cta-glow w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white cursor-pointer"
                    >
                      <span>Free Consultation</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
