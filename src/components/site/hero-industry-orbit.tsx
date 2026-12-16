"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Bath,
  Building2,
  Droplets,
  Hammer,
  HardHat,
  Paintbrush,
  Sun,
  Wind,
  Zap,
} from "lucide-react";

import { INDUSTRY_NODES, type IndustryNode } from "@/data/industries";

function IndustryIcon({
  type,
  className,
}: {
  type: IndustryNode["icon"];
  className?: string;
}) {
  switch (type) {
    case "roofing":
      return <HardHat className={className} />;
    case "plumbing":
      return <Droplets className={className} />;
    case "electrical":
      return <Zap className={className} />;
    case "hvac":
      return <Wind className={className} />;
    case "kitchen-bath":
      return <Bath className={className} />;
    case "remodeling":
      return <Hammer className={className} />;
    case "solar":
      return <Sun className={className} />;
    case "painting":
      return <Paintbrush className={className} />;
  }
}

export default function HeroIndustryOrbit() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<IndustryNode | null>(null);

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
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHovered(null);
  };

  const innerNodes = INDUSTRY_NODES.filter((n) => n.ring === "inner");
  const outerNodes = INDUSTRY_NODES.filter((n) => n.ring === "outer");

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex flex-col items-center justify-center min-h-[380px] sm:min-h-[450px] lg:min-h-[480px] select-none"
      style={{ perspective: 950 }}
    >
      {/* Subtle Ambient Crimson Core Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#D61B44]/18 blur-[80px]"
      />

      {/* Mouse-Responsive 3D Orbit Stage */}
      <motion.div
        style={{ rotateX, rotateY, x: parallaxX, y: parallaxY }}
        className="relative h-[340px] w-[340px] sm:h-[420px] sm:w-[420px] flex items-center justify-center"
      >
        {/* Outer Orbit Ring */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-white/12"
        />
        {/* Middle Dashed Ring */}
        <div
          aria-hidden="true"
          className="absolute inset-[14%] rounded-full border border-dashed border-white/15"
        />
        {/* Inner Orbit Ring */}
        <div
          aria-hidden="true"
          className="absolute inset-[30%] rounded-full border border-white/10"
        />

        {/* Center Hub */}
        <div className="relative z-10 h-20 w-20 sm:h-24 sm:w-24 rounded-full border border-[#FF5C7F]/45 bg-gradient-to-b from-[#3d0614] to-[#0a0204] shadow-[0_0_40px_rgba(214,27,68,0.4)] flex flex-col items-center justify-center text-center px-2">
          <Building2 className="h-5 w-5 sm:h-6 sm:w-6 text-[#FF5C7F]" />
          <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.12em] text-white/85 mt-1 leading-tight">
            {hovered ? hovered.shortLabel : "Trades"}
          </span>
        </div>

        {/* Outer Ring Rotating Container */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 pointer-events-none"
        >
          {outerNodes.map((node) => {
            const rad = (node.angleDeg * Math.PI) / 180;
            const rPct = 50;
            const left = `${50 + rPct * Math.cos(rad)}%`;
            const top = `${50 + rPct * Math.sin(rad)}%`;
            const isHovered = hovered?.slug === node.slug;

            return (
              <div
                key={node.slug}
                style={{ left, top }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
              >
                {/* Counter-rotate so icons stay upright */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                >
                  <Link
                    href={`/industries/${node.slug}`}
                    onMouseEnter={() => setHovered(node)}
                    onMouseLeave={() => setHovered(null)}
                    aria-label={`Explore ${node.name}`}
                    className={`group relative flex items-center justify-center rounded-full transition-all duration-200 ${
                      node.featured
                        ? "h-12 w-12 sm:h-14 sm:w-14 bg-white text-[#0A0305] shadow-[0_0_24px_rgba(255,255,255,0.22)] hover:scale-115 hover:bg-[#FF4D73] hover:text-white"
                        : "h-10 w-10 sm:h-11 sm:w-11 bg-white/15 border border-white/25 backdrop-blur-md text-white hover:scale-115 hover:bg-white hover:text-[#0A0305]"
                    } ${isHovered ? "ring-4 ring-[#E81C49]/45" : ""}`}
                  >
                    <IndustryIcon
                      type={node.icon}
                      className={
                        node.featured
                          ? "h-5 w-5 sm:h-6 sm:w-6 stroke-[2]"
                          : "h-4 w-4 sm:h-5 sm:w-5 stroke-[2]"
                      }
                    />

                    {/* Tooltip label */}
                    <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#090204]/95 border border-white/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                      {node.shortLabel}
                    </span>
                  </Link>
                </motion.div>
              </div>
            );
          })}
        </motion.div>

        {/* Inner Ring Counter-Rotating Container */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[20%] pointer-events-none"
        >
          {innerNodes.map((node) => {
            const rad = (node.angleDeg * Math.PI) / 180;
            const rPct = 50;
            const left = `${50 + rPct * Math.cos(rad)}%`;
            const top = `${50 + rPct * Math.sin(rad)}%`;
            const isHovered = hovered?.slug === node.slug;

            return (
              <div
                key={node.slug}
                style={{ left, top }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
              >
                {/* Counter-rotate so icons stay upright */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
                >
                  <Link
                    href={`/industries/${node.slug}`}
                    onMouseEnter={() => setHovered(node)}
                    onMouseLeave={() => setHovered(null)}
                    aria-label={`Explore ${node.name}`}
                    className={`group relative flex items-center justify-center rounded-full transition-all duration-200 ${
                      node.featured
                        ? "h-11 w-11 sm:h-13 sm:w-13 bg-white text-[#0A0305] shadow-[0_0_22px_rgba(255,255,255,0.2)] hover:scale-115 hover:bg-[#FF4D73] hover:text-white"
                        : "h-9 w-9 sm:h-10 sm:w-10 bg-white/15 border border-white/25 backdrop-blur-md text-white hover:scale-115 hover:bg-white hover:text-[#0A0305]"
                    } ${isHovered ? "ring-4 ring-[#E81C49]/45" : ""}`}
                  >
                    <IndustryIcon
                      type={node.icon}
                      className={
                        node.featured
                          ? "h-5 w-5 stroke-[2]"
                          : "h-4 w-4 stroke-[2]"
                      }
                    />

                    <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#090204]/95 border border-white/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                      {node.shortLabel}
                    </span>
                  </Link>
                </motion.div>
              </div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Bottom Interactive Hint Pill */}
      <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/14 bg-[#090204]/80 px-4 py-1.5 text-xs text-white/75 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-[#E81C49]" />
        {hovered ? (
          <span className="inline-flex items-center gap-1 text-white font-medium">
            {hovered.name} — Click to open
            <ArrowUpRight className="h-3.5 w-3.5 text-[#FF5C7F]" />
          </span>
        ) : (
          <span>Hover &amp; click any remodeling trade</span>
        )}
      </div>
    </div>
  );
}
