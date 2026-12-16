"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Code2, Globe, Megaphone, Search, Share2 } from "lucide-react";
import { BrandMark } from "@/components/site/brand-logo";

const SERVICE_NODES = [
  {
    slug: "seo",
    href: "/services/seo",
    label: "SEO & Local Search",
    angleDeg: -45,
    icon: Search,
  },
  {
    slug: "website-maintenance",
    href: "/services/website-maintenance",
    label: "Website & Maintenance",
    angleDeg: 45,
    icon: Code2,
  },
  {
    slug: "paid-ads",
    href: "/services/paid-ads",
    label: "Google & Social Ads",
    angleDeg: 135,
    icon: Megaphone,
  },
  {
    slug: "social-media-management",
    href: "/services/social-media-management",
    label: "Social Media Management",
    angleDeg: 225,
    icon: Share2,
  },
];

const INNER_ACCENT_ANGLES = [0, 120, 240];

export default function HeroIndustryOrbit() {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const parallaxX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const parallaxY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center min-h-[380px] sm:min-h-[450px] lg:min-h-[480px] select-none"
      style={{ perspective: 950 }}
    >
      {/* Subtle Ambient Crimson Core Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#D61B44]/20 blur-[90px]"
      />

      {/* Mouse-Responsive 3D Orbit Stage */}
      <motion.div
        style={{ rotateX, rotateY, x: parallaxX, y: parallaxY }}
        className="relative h-[330px] w-[330px] sm:h-[420px] sm:w-[420px] flex items-center justify-center"
      >
        {/* Outer Orbit Ring */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-white/14"
        />
        {/* Middle Dashed Ring */}
        <div
          aria-hidden="true"
          className="absolute inset-[18%] rounded-full border border-dashed border-white/15"
        />
        {/* Inner Orbit Ring */}
        <div
          aria-hidden="true"
          className="absolute inset-[34%] rounded-full border border-white/10"
        />

        {/* Center Brand Hub (Zero Text) */}
        <div className="relative z-10 h-20 w-20 sm:h-24 sm:w-24 rounded-full border border-[#FF5C7F]/50 bg-gradient-to-b from-[#3d0614] to-[#0a0204] shadow-[0_0_45px_rgba(214,27,68,0.45)] flex items-center justify-center">
          <BrandMark className="h-9 w-9 sm:h-11 sm:w-11" />
        </div>

        {/* Outer Ring: 4 Large Service Icon Nodes */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 pointer-events-none"
        >
          {SERVICE_NODES.map((node) => {
            const Icon = node.icon;
            const rad = (node.angleDeg * Math.PI) / 180;
            const left = `${50 + 50 * Math.cos(rad)}%`;
            const top = `${50 + 50 * Math.sin(rad)}%`;

            return (
              <div
                key={node.slug}
                style={{ left, top }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
              >
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
                >
                  <Link
                    href={node.href}
                    aria-label={node.label}
                    className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-white text-[#0A0305] shadow-[0_0_32px_rgba(255,255,255,0.28)] hover:scale-115 hover:bg-[#E81C49] hover:text-white hover:shadow-[0_0_40px_rgba(232,28,73,0.65)] transition-all duration-200"
                  >
                    <Icon className="h-7 w-7 sm:h-9 sm:w-9 stroke-[1.9]" />
                  </Link>
                </motion.div>
              </div>
            );
          })}
        </motion.div>

        {/* Inner Ring: Subtle Small Accent Nodes (Zero Text) */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[24%] pointer-events-none"
        >
          {INNER_ACCENT_ANGLES.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const left = `${50 + 50 * Math.cos(rad)}%`;
            const top = `${50 + 50 * Math.sin(rad)}%`;

            return (
              <div
                key={deg}
                style={{ left, top }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <div className="h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-white/12 border border-white/25 backdrop-blur-md flex items-center justify-center">
                  <Globe className="h-2.5 w-2.5 text-white/65" />
                </div>
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </div>
  );
}
