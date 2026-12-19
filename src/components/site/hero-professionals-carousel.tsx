"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface TradeProfessional {
  name: string;
  role: string;
  slug: string;
  image: string;
}

const PROFESSIONALS: TradeProfessional[] = [
  {
    name: "Roofer",
    role: "Roofing Contractors",
    slug: "roofing",
    image: "/images/professionals/roofer.webp",
  },
  {
    name: "Electrician",
    role: "Electrical Contractors",
    slug: "electrical",
    image: "/images/professionals/electrician.webp",
  },
  {
    name: "Plumber",
    role: "Plumbing Specialists",
    slug: "plumbing",
    image: "/images/professionals/plumber.webp",
  },
  {
    name: "HVAC Tech",
    role: "HVAC & Climate Pros",
    slug: "hvac",
    image: "/images/professionals/hvac.webp",
  },
  {
    name: "Remodeler",
    role: "Home Remodeling Pros",
    slug: "general-remodeling",
    image: "/images/professionals/remodeler.webp",
  },
];

export default function HeroProfessionalsCarousel() {
  const [frontIdx, setFrontIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const targetOffsetRef = useRef<number | null>(null);
  const angleRef = useRef(0);
  const frontIdxRef = useRef(0);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startAngle: number;
    moved: boolean;
  }>({ active: false, startX: 0, startAngle: 0, moved: false });

  const applyPositions = (angleOffset: number) => {
    const total = PROFESSIONALS.length;
    const stepAngle = (Math.PI * 2) / total;

    let bestIdx = 0;
    let bestDepth = -Infinity;

    for (let i = 0; i < total; i++) {
      const theta = i * stepAngle - angleOffset;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);
      const normDepth = (cosT + 1) / 2;

      if (cosT > bestDepth) {
        bestDepth = cosT;
        bestIdx = i;
      }

      const el = cardRefs.current[i];
      if (el) {
        const translateX = sinT * 175;
        const translateY = (1 - normDepth) * 18;
        const scale = 0.58 + normDepth * 0.46;
        const opacity = 0.32 + Math.pow(normDepth, 1.35) * 0.68;
        const zIndex = Math.round(normDepth * 40) + 10;

        el.style.transform = `translate3d(${translateX.toFixed(1)}px, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      }
    }

    if (bestIdx !== frontIdxRef.current) {
      frontIdxRef.current = bestIdx;
      setFrontIdx(bestIdx);
    }
  };

  useEffect(() => {
    applyPositions(angleRef.current);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (dragRef.current.active) {
        // Controlled directly by pointer drag
      } else if (targetOffsetRef.current !== null) {
        const diff = targetOffsetRef.current - angleRef.current;
        if (Math.abs(diff) < 0.002) {
          angleRef.current = targetOffsetRef.current;
          targetOffsetRef.current = null;
        } else {
          angleRef.current += diff * Math.min(1, dt * 7);
        }
        applyPositions(angleRef.current);
      } else if (!paused) {
        // Slow, smooth continuous rotation (~16 seconds per full loop)
        angleRef.current += dt * ((Math.PI * 2) / 16);
        applyPositions(angleRef.current);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused]);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (!dragRef.current.active) return;
      const dx = e.clientX - dragRef.current.startX;
      if (Math.abs(dx) > 5) {
        dragRef.current.moved = true;
      }
      const nextAngle = dragRef.current.startAngle - dx * 0.0085;
      angleRef.current = nextAngle;
      applyPositions(nextAngle);
    };

    const onPointerUp = () => {
      if (!dragRef.current.active) return;
      dragRef.current.active = false;
      setIsDragging(false);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    targetOffsetRef.current = null;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startAngle: angleRef.current,
      moved: false,
    };
    setIsDragging(true);
  };

  const focusIndex = (idx: number) => {
    const stepAngle = (Math.PI * 2) / PROFESSIONALS.length;
    const desired = idx * stepAngle;
    const current = angleRef.current;
    const twoPi = Math.PI * 2;
    let delta = ((desired - current) % twoPi + twoPi) % twoPi;
    if (delta > Math.PI) delta -= twoPi;
    targetOffsetRef.current = current + delta;
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex flex-col items-center justify-center select-none py-4"
    >
      {/* Ambient Deep Crimson Spotlight Behind Center Professional */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(235,15,56,0.34)_0%,rgba(130,8,30,0.16)_48%,transparent_72%)]"
      />

      {/* 3D Depth Orbit Stage — Drag with mouse to rotate */}
      <div
        onPointerDown={handleStagePointerDown}
        className={`relative w-full h-[430px] xl:h-[470px] flex items-center justify-center overflow-visible touch-pan-y ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {PROFESSIONALS.map((pro, idx) => {
          const isFront = idx === frontIdx;

          return (
            <div
              key={pro.slug}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="absolute will-change-transform"
            >
              {isFront ? (
                <Link
                  href="/industries"
                  draggable={false}
                  onClick={(e) => {
                    if (dragRef.current.moved) e.preventDefault();
                  }}
                  className="group relative block w-[235px] xl:w-[260px] aspect-[3/4] rounded-3xl overflow-hidden border border-[#FF5C7F]/55 bg-[#070204] shadow-[0_28px_70px_rgba(0,0,0,0.85),0_0_45px_rgba(235,15,56,0.32)] transition-[border-color,box-shadow] duration-300 hover:border-[#FF8CA4]"
                >
                  <img
                    src={pro.image}
                    alt={`${pro.role} — Katella Digital`}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top pointer-events-none"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040102] via-transparent to-transparent opacity-90" />
                  <div className="absolute inset-x-0 bottom-0 p-4 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8CA4]">
                        Built For
                      </p>
                      <p className="font-display font-bold text-lg text-white leading-tight">
                        {pro.name}
                      </p>
                    </div>
                    <span className="h-8 w-8 shrink-0 rounded-full bg-[#EB0F38] text-white flex items-center justify-center shadow-[0_4px_14px_rgba(235,15,56,0.5)] group-hover:scale-110 transition-transform">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    if (!dragRef.current.moved) focusIndex(idx);
                  }}
                  aria-label={`Focus ${pro.name}`}
                  className="block w-[235px] xl:w-[260px] aspect-[3/4] rounded-3xl overflow-hidden border border-white/15 bg-[#070204] shadow-[0_20px_50px_rgba(0,0,0,0.7)] cursor-pointer"
                >
                  <img
                    src={pro.image}
                    alt={pro.role}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top pointer-events-none"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040102]/90 via-transparent to-transparent" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Interactive Trade Selector Pills */}
      <div className="relative z-40 mt-2 flex flex-wrap items-center justify-center gap-2">
        {PROFESSIONALS.map((pro, idx) => {
          const active = idx === frontIdx;
          return (
            <button
              key={pro.slug}
              type="button"
              onClick={() => focusIndex(idx)}
              className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                active
                  ? "border border-[#FF5C7F]/75 bg-[#EB0F38]/25 text-white shadow-[0_0_16px_rgba(235,15,56,0.35)]"
                  : "border border-white/12 bg-white/[0.03] text-white/55 hover:text-white hover:border-white/30"
              }`}
            >
              {pro.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
