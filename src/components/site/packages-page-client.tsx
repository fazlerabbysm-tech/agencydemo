"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Minus,
  Rocket,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import {
  GROWTH_PACKAGES,
  PACKAGE_COMPARISON_ROWS,
  type GrowthPackage,
} from "@/data/packages";

type PackageChoiceId = GrowthPackage["id"] | "custom-plan";

const PACKAGE_CHOICES: {
  id: PackageChoiceId;
  label: string;
  price: string;
  serviceValue: string;
}[] = [
  {
    id: "launch-plan",
    label: "Launch Plan",
    price: "$1,250 / mo",
    serviceValue: "Launch Plan — $1,250/mo (No Website Yet)",
  },
  {
    id: "growth-plan",
    label: "Growth Plan",
    price: "$1,000 / mo",
    serviceValue: "Growth Plan — $1,000/mo Pilot (Have Website)",
  },
  {
    id: "scale-plan",
    label: "Scale Plan",
    price: "$2,500 / mo",
    serviceValue: "Scale Plan — $2,500/mo (Growth + Paid Ads)",
  },
  {
    id: "custom-plan",
    label: "Custom Plan",
    price: "Custom · Free Consult",
    serviceValue: "Custom Plan — Pick Individual Services",
  },
];

const QUICK_FIT_OPTIONS: {
  id: PackageChoiceId;
  situation: string;
  recommendation: string;
}[] = [
  {
    id: "launch-plan",
    situation: "No website yet",
    recommendation: "Launch Plan · $1,250/mo",
  },
  {
    id: "growth-plan",
    situation: "Have a site, want steady leads",
    recommendation: "Growth Pilot · $1,000/mo",
  },
  {
    id: "scale-plan",
    situation: "Want fast leads + Paid Ads",
    recommendation: "Scale Plan · $2,500/mo",
  },
  {
    id: "custom-plan",
    situation: "Need only specific services",
    recommendation: "Custom Plan · Free Consult",
  },
];

const PILOT_STEPS = [
  {
    step: "01",
    title: "Free 30-Min Audit",
    desc: "We review your current website, Google Maps rankings, and local competitors — zero cost or pressure.",
  },
  {
    step: "02",
    title: "$1,000 Pilot Month",
    desc: "Experience our execution, communication, and lead quality first before making any long-term commitment.",
  },
  {
    step: "03",
    title: "1-Year Brand Partnership",
    desc: "Once you love the results, we take full ownership of your marketing with clear monthly & 3-month reporting.",
  },
];

const PACKAGE_FAQS = [
  {
    q: "How does the $1,000/mo Growth Pilot Program work?",
    a: "If you already have a website, you can start with our $1,000/mo Pilot to test our SEO, website care, and social media execution first. Once you see the quality and results, we transition into a 1-Year Full Brand Partnership.",
  },
  {
    q: "What is the difference between Launch Plan and Growth Plan?",
    a: "Launch Plan ($1,250/mo) is built for contractors who don't have a website yet — it includes a custom contractor website build plus ongoing maintenance, local SEO, and social setup. Growth Plan ($1,000/mo Pilot) is for contractors who already have a website and want to grow rankings and leads.",
  },
  {
    q: "Does Scale Plan ($2,500/mo) include Google & Meta ad spend?",
    a: "The $2,500/mo fee covers full-service management of SEO, website care, social media, Google Search Ads, and Facebook/Instagram Lead Ads. Your ad budget is paid directly to Google and Meta so you have 100% transparency.",
  },
  {
    q: "Can I pick just one or two services instead of a full package?",
    a: "Yes! Select the Custom Plan in the form below (or book a free consultation) and we'll put together a tailored scope for only the services you need.",
  },
];

function PlanIcon({ id }: { id: GrowthPackage["id"] }) {
  if (id === "launch-plan") return <Rocket className="h-5 w-5 text-[#FF6B8A]" />;
  if (id === "growth-plan")
    return <TrendingUp className="h-5 w-5 text-white" />;
  return <Zap className="h-5 w-5 text-[#FF6B8A]" />;
}

function ComparisonCell({
  val,
  highlighted = false,
}: {
  val: string | boolean;
  highlighted?: boolean;
}) {
  if (val === true) {
    return (
      <span className="inline-flex h-7 w-7 rounded-full bg-emerald-400/18 border border-emerald-400/50 text-emerald-300 items-center justify-center shadow-[0_0_12px_rgba(52,211,153,0.3)]">
        <Check className="h-4 w-4 stroke-[2.8]" />
      </span>
    );
  }
  if (val === false) {
    return (
      <span className="inline-flex h-7 w-7 rounded-full bg-white/[0.03] border border-white/10 text-white/25 items-center justify-center">
        <Minus className="h-3.5 w-3.5" />
      </span>
    );
  }
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3 py-1 rounded-full border whitespace-nowrap ${
        highlighted
          ? "bg-emerald-400/14 border-emerald-400/40 text-emerald-200"
          : "bg-white/[0.04] border-white/14 text-white/85"
      }`}
    >
      <Check className="h-3.5 w-3.5 text-emerald-300 shrink-0 stroke-[2.8]" />
      {val}
    </span>
  );
}

export default function PackagesPageClient() {
  const [selectedPlanId, setSelectedPlanId] =
    useState<PackageChoiceId>("growth-plan");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    details: "",
  });
  const [mathQ, setMathQ] = useState({ a: 4, b: 3, answer: "" });
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const a = Math.floor(Math.random() * 7) + 2;
    const b = Math.floor(Math.random() * 7) + 2;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMathQ({ a, b, answer: "" });
  }, []);

  useEffect(() => {
    if (status === "success") return;

    type TurnstileWindow = Window & {
      turnstile?: {
        render: (
          container: HTMLElement,
          options: {
            sitekey: string;
            callback: (token: string) => void;
            "expired-callback"?: () => void;
            "error-callback"?: () => void;
            theme?: "light" | "dark" | "auto";
          }
        ) => string;
        remove?: (widgetId: string) => void;
      };
    };

    const renderWidget = () => {
      const w = window as TurnstileWindow;
      if (!w.turnstile || !turnstileRef.current) return;
      if (widgetIdRef.current && w.turnstile.remove) {
        w.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
      widgetIdRef.current = w.turnstile.render(turnstileRef.current, {
        sitekey:
          process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
          "0x4AAAAAAGA9ybOPDfkQVn6e",
        callback: (token: string) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(null),
        "error-callback": () => setTurnstileToken(null),
        theme: "dark",
      });
    };

    const w = window as TurnstileWindow;
    let scriptEl = document.getElementById(
      "cf-turnstile-script"
    ) as HTMLScriptElement | null;

    if (w.turnstile) {
      renderWidget();
    } else if (scriptEl) {
      scriptEl.addEventListener("load", renderWidget);
    } else {
      scriptEl = document.createElement("script");
      scriptEl.id = "cf-turnstile-script";
      scriptEl.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      scriptEl.async = true;
      scriptEl.defer = true;
      scriptEl.addEventListener("load", renderWidget);
      document.head.appendChild(scriptEl);
    }

    return () => {
      scriptEl?.removeEventListener("load", renderWidget);
      const win = window as TurnstileWindow;
      if (widgetIdRef.current && win.turnstile?.remove) {
        win.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [status]);

  const activeChoice =
    PACKAGE_CHOICES.find((c) => c.id === selectedPlanId) || PACKAGE_CHOICES[1];

  const mathValid =
    mathQ.answer.trim() !== "" && Number(mathQ.answer) === mathQ.a + mathQ.b;

  const selectAndScrollToForm = (planId: PackageChoiceId) => {
    setSelectedPlanId(planId);
    const el = document.getElementById("package-quote-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mathValid || status === "submitting") return;
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || "Not provided",
          service: activeChoice.serviceValue,
          details: form.details.trim(),
          mathAnswer: mathQ.answer,
          mathExpected: mathQ.a + mathQ.b,
          ...(turnstileToken ? { turnstileToken } : {}),
        }),
      });

      const data = (await res.json()) as { success?: boolean; error?: string };
      if (res.ok && data.success) {
        setStatus("success");
        setTurnstileToken(null);
        setForm({ name: "", phone: "", email: "", details: "" });
        const a = Math.floor(Math.random() * 7) + 2;
        const b = Math.floor(Math.random() * 7) + 2;
        setMathQ({ a, b, answer: "" });
      } else {
        setStatus("error");
        setErrorMsg(
          data.error || "Could not submit your inquiry. Please try again."
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again in a moment.");
    }
  };

  return (
    <div className="pt-28 sm:pt-32 lg:pt-40 pb-20">
      {/* 01 — Hero */}
      <section
        data-shape="prism"
        data-ax="0.80"
        data-ay="0.46"
        className="pb-14 sm:pb-18"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#FF5C7F] mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#FF5C7F]" />
            Monthly Growth Packages · Home Remodeling &amp; Service Brands
          </p>
          <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[0.98] text-4xl sm:text-6xl lg:text-[68px] text-white max-w-4xl">
            Simple, clear packages for{" "}
            <span className="italic font-light text-[#FF6B8A]">
              every stage of growth.
            </span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-white/72 leading-relaxed max-w-2xl">
            Start fresh with a new website, test our{" "}
            <strong className="text-white">$1,000 / month Pilot</strong> before
            moving into a 1-Year Brand Partnership, or scale faster with Google
            &amp; Social Ads — every plan starts with a{" "}
            <strong className="text-white">100% Free Consultation</strong>.
          </p>

          {/* Interactive Quick Plan Finder */}
          <div className="mt-8 sm:mt-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50 mb-3">
              Not sure where to start? Pick your current stage:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {QUICK_FIT_OPTIONS.map((opt) => {
                const active = selectedPlanId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => selectAndScrollToForm(opt.id)}
                    className={`text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                      active
                        ? "border-[#FF2E55] bg-[#EB0F38]/18 shadow-[0_0_24px_rgba(235,15,56,0.22)]"
                        : "border-white/15 bg-white/[0.03] hover:border-white/35"
                    }`}
                  >
                    <p className="text-xs text-white/65">{opt.situation}</p>
                    <p className="mt-1 font-display font-bold text-sm text-white flex items-center justify-between gap-2">
                      <span>{opt.recommendation}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#FF2E55] shrink-0" />
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 02 — 3-Column Package Cards */}
      <section
        data-shape="growth-arrow"
        data-ax="0.22"
        data-ay="0.50"
        className="py-10 sm:py-14 border-t border-white/10"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
            {GROWTH_PACKAGES.map((pkg, idx) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`group relative flex flex-col rounded-3xl p-7 sm:p-9 transition-all duration-300 kd-obsidian-card kd-obsidian-card-hover ${
                  pkg.featured
                    ? "border-2 border-[#FF2E55] shadow-[0_28px_84px_rgba(235,15,56,0.28)] lg:-translate-y-2"
                    : "border border-white/25 hover:border-[#FF2E55]/55"
                }`}
              >
                {pkg.featured && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF5C7F] to-transparent"
                  />
                )}

                {/* Card Header */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 border ${
                        pkg.featured
                          ? "bg-[#D61B44] border-[#FF6B8A]/60 shadow-[0_8px_24px_rgba(214,27,68,0.45)]"
                          : "bg-white/[0.04] border-white/15"
                      }`}
                    >
                      <PlanIcon id={pkg.id} />
                    </div>
                    <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#FF6B8A]">
                      Plan {pkg.planNo} · {pkg.audienceTag}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h2 className="font-display font-bold text-3xl tracking-tight text-white leading-tight">
                      {pkg.name}
                    </h2>
                    {pkg.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#D61B44]/25 border border-[#FF5C7F]/45 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#FFD0DA]">
                        <Sparkles className="h-3 w-3 text-[#FF5C7F]" />
                        Pilot
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm sm:text-[15px] text-white/70 leading-relaxed">
                    {pkg.tagline}
                  </p>
                </div>

                {/* Price Block with explicit "/ month" */}
                <div className="relative z-10 mt-7 pb-7 border-b border-white/12">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-display font-extrabold text-5xl sm:text-[52px] tracking-tight text-white leading-none tabular-nums">
                      {pkg.startingPrice}
                    </span>
                    <span className="font-mono text-sm uppercase tracking-[0.14em] text-[#FF6B8A] font-semibold">
                      {pkg.priceUnit}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs sm:text-sm text-white/55">
                    {pkg.priceSublabel}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {pkg.pillTags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-semibold px-3 py-1 rounded-full border bg-white/[0.04] border-white/15 text-white/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* What's Included — Glowing Emerald Check Circles */}
                <div className="relative z-10 mt-7 flex-1">
                  <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-white/45 mb-5">
                    What&apos;s Included
                  </p>
                  <ul className="space-y-4">
                    {pkg.visualItems.map((item) => (
                      <li key={item.title} className="flex items-start gap-3.5">
                        <span className="mt-0.5 h-6 w-6 rounded-full flex items-center justify-center shrink-0 bg-emerald-400/15 border border-emerald-400/45 text-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.28)]">
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                        </span>
                        <div className="leading-snug">
                          <span className="block text-[15px] font-semibold text-white">
                            {item.title}
                          </span>
                          <span className="block text-xs sm:text-sm text-white/60 mt-0.5">
                            {item.meta}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Bottom CTA */}
                <div className="relative z-10 mt-9 pt-2">
                  <button
                    type="button"
                    onClick={() => selectAndScrollToForm(pkg.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase cursor-pointer transition-all duration-200 ${
                      pkg.featured
                        ? "bg-white text-[#050203] hover:bg-white/92 shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
                        : "border border-white/22 bg-white/[0.05] text-white hover:bg-white hover:text-[#050203]"
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Custom Plan + 100% Free Consultation Callout */}
          <div className="mt-8 rounded-3xl border border-white/18 bg-gradient-to-r from-[#180308]/90 via-[#090204]/95 to-[#050102] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <span className="h-11 w-11 rounded-2xl bg-[#EB0F38]/18 border border-[#FF2E55]/40 text-[#FF2E55] flex items-center justify-center shrink-0">
                <SlidersHorizontal className="h-5 w-5" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-1">
                  <h3 className="font-display font-bold text-xl text-white">
                    Need a Custom Plan?
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/12 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300">
                    <ShieldCheck className="h-3 w-3" />
                    100% Free Consultation Included
                  </span>
                </div>
                <p className="text-sm text-white/70 leading-relaxed">
                  Only need SEO, a new website, or paid ads by itself? Build a
                  custom scope tailored to your trade and budget — starting with
                  a free 30-minute strategy call.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => selectAndScrollToForm("custom-plan")}
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.06] hover:bg-white hover:text-[#050203] px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white transition-all cursor-pointer"
            >
              <span>Request Custom Plan</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* 02B — How Our $1,000 Pilot → 1-Year Partnership Works */}
          <div className="mt-16 md:mt-20">
            <div className="text-center mb-10">
              <span className="font-mono text-xs tracking-[0.22em] uppercase text-[#FF2E55]">
                How It Works
              </span>
              <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-white">
                Start with a Pilot.{" "}
                <span className="italic font-light text-[#FF6B8A]">
                  Scale for the year.
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {PILOT_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="kd-obsidian-card rounded-2xl p-6 sm:p-7 space-y-3"
                >
                  <span className="inline-flex font-mono text-xs font-bold tracking-[0.18em] text-[#FF2E55]">
                    STEP {item.step}
                  </span>
                  <h3 className="font-display font-bold text-xl text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 03 — Compare All 3 Plans at a Glance Table */}
          <div className="mt-16 md:mt-24">
            <div className="text-center mb-10">
              <span className="font-mono text-xs tracking-[0.22em] uppercase text-[#FF5C7F]">
                Quick Comparison
              </span>
              <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-white">
                Compare all 3 plans{" "}
                <span className="italic font-light text-[#FF6B8A]">
                  at a glance
                </span>
              </h2>
            </div>

            <div className="rounded-3xl overflow-hidden kd-obsidian-card">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/14 bg-white/[0.03]">
                      <th className="py-5 px-6 font-mono text-xs tracking-[0.18em] uppercase text-white/55">
                        Capability
                      </th>
                      <th className="py-5 px-4 text-center font-display font-bold text-base text-white">
                        Launch Plan
                        <span className="block font-mono text-xs font-normal text-[#FF8CA4] mt-0.5">
                          $1,250 / mo
                        </span>
                      </th>
                      <th className="py-5 px-4 text-center font-display font-bold text-base text-white bg-[#D61B44]/14">
                        Growth Plan ★
                        <span className="block font-mono text-xs font-normal text-emerald-300 mt-0.5">
                          $1,000 / mo · Pilot
                        </span>
                      </th>
                      <th className="py-5 px-4 text-center font-display font-bold text-base text-white">
                        Scale Plan
                        <span className="block font-mono text-xs font-normal text-[#FF8CA4] mt-0.5">
                          $2,500 / mo
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {PACKAGE_COMPARISON_ROWS.map((row) => (
                      <tr
                        key={row.capability}
                        className="border-b border-white/[0.08] last:border-b-0 hover:bg-white/[0.03] transition-colors"
                      >
                        <td className="py-4 px-6 text-sm sm:text-[15px] font-medium text-white/90">
                          {row.capability}
                        </td>
                        <td className="py-4 px-4 text-center">
                          <ComparisonCell val={row.launch} />
                        </td>
                        <td className="py-4 px-4 text-center bg-[#D61B44]/[0.06]">
                          <ComparisonCell val={row.growth} highlighted />
                        </td>
                        <td className="py-4 px-4 text-center">
                          <ComparisonCell val={row.scale} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* 03B — Package FAQs */}
          <div className="mt-16 md:mt-20 max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <span className="font-mono text-xs tracking-[0.22em] uppercase text-[#FF2E55]">
                Common Questions
              </span>
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-white">
                Package &amp; Pilot FAQs
              </h2>
            </div>

            <div className="space-y-3">
              {PACKAGE_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="kd-obsidian-card rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-display font-semibold text-sm sm:text-base text-white">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#FF2E55] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-4 text-sm text-white/70 leading-relaxed border-t border-white/[0.08] pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 04 — Minimal Package Consultation Form */}
          <div
            id="package-quote-form"
            className="mt-16 md:mt-24 scroll-mt-28 max-w-3xl mx-auto"
          >
            <div className="kd-obsidian-card rounded-3xl p-6 sm:p-9">
              <div className="mb-6">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-emerald-300 mb-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  100% Free Consultation
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                  Start with a package
                </h2>
                <p className="mt-1.5 text-sm text-white/60">
                  Pick a plan and share your goals — we&apos;ll reply within 24
                  hours.
                </p>
              </div>

              {status === "success" ? (
                <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/12 p-6 text-center space-y-3">
                  <CheckCircle2 className="h-9 w-9 text-emerald-400 mx-auto" />
                  <h3 className="font-display font-bold text-lg text-white">
                    Request Received!
                  </h3>
                  <p className="text-sm text-white/75 max-w-md mx-auto">
                    Thank you! We&apos;ve received your inquiry for{" "}
                    <strong className="text-white">{activeChoice.label}</strong>{" "}
                    and sent a confirmation email.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setTurnstileToken(null);
                    }}
                    className="mt-2 inline-flex items-center rounded-full border border-white/20 bg-white/[0.06] px-5 py-2 text-xs font-semibold text-white hover:bg-white/[0.14] cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-mono tracking-[0.14em] uppercase text-[#FF6B8A] mb-1.5 block">
                        Package *
                      </label>
                      <select
                        required
                        value={selectedPlanId}
                        onChange={(e) =>
                          setSelectedPlanId(e.target.value as PackageChoiceId)
                        }
                        className="w-full bg-[#050203]/85 border border-white/15 rounded-xl px-3.5 py-3 text-white text-sm focus:border-[#FF5C7F] focus:outline-none transition-colors cursor-pointer"
                      >
                        {PACKAGE_CHOICES.map((choice) => (
                          <option
                            key={choice.id}
                            value={choice.id}
                            className="bg-[#0b0406] text-white"
                          >
                            {choice.label} ({choice.price})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-mono tracking-[0.14em] uppercase text-[#FF6B8A] mb-1.5 block">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Your full name"
                        className="w-full bg-[#050203]/85 border border-white/15 rounded-xl px-3.5 py-3 text-white text-sm placeholder:text-white/35 focus:border-[#FF5C7F] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-mono tracking-[0.14em] uppercase text-[#FF6B8A] mb-1.5 block">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@yourbusiness.com"
                        className="w-full bg-[#050203]/85 border border-white/15 rounded-xl px-3.5 py-3 text-white text-sm placeholder:text-white/35 focus:border-[#FF5C7F] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-mono tracking-[0.14em] uppercase text-[#FF6B8A] mb-1.5 block">
                        Phone{" "}
                        <span className="text-white/35 normal-case">
                          (optional)
                        </span>
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="+1 (555) 123-4567"
                        className="w-full bg-[#050203]/85 border border-white/15 rounded-xl px-3.5 py-3 text-white text-sm placeholder:text-white/35 focus:border-[#FF5C7F] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-mono tracking-[0.14em] uppercase text-[#FF6B8A] mb-1.5 block">
                      Project Details *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={form.details}
                      onChange={(e) =>
                        setForm({ ...form, details: e.target.value })
                      }
                      placeholder={`Tell us about your business and goals for ${activeChoice.label}...`}
                      className="w-full bg-[#050203]/85 border border-white/15 rounded-xl px-3.5 py-3 text-white text-sm placeholder:text-white/35 focus:border-[#FF5C7F] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <div ref={turnstileRef} className="min-h-[20px]" />

                  {status === "error" && errorMsg && (
                    <p className="text-xs text-[#FF8CA4] font-medium">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <div className="flex items-center gap-2.5">
                      <div className="flex items-center gap-2 bg-[#050203]/85 border border-white/15 rounded-xl px-3.5 py-2.5">
                        <span className="text-white text-xs font-mono">
                          {mathQ.a} + {mathQ.b} =
                        </span>
                        <input
                          type="number"
                          required
                          value={mathQ.answer}
                          onChange={(e) =>
                            setMathQ({ ...mathQ, answer: e.target.value })
                          }
                          placeholder="?"
                          aria-label="Math verification answer"
                          className="w-12 bg-transparent border-b border-white/30 text-white text-sm text-center focus:border-[#FF5C7F] focus:outline-none"
                        />
                      </div>
                      <span className="text-[11px] font-mono tracking-[0.12em] uppercase text-white/45">
                        Verify
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={!mathValid || status === "submitting"}
                      className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 ${
                        mathValid && status !== "submitting"
                          ? "bg-white hover:bg-white/92 text-[#050203] cursor-pointer shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
                          : "bg-white/10 text-white/35 border border-white/10 cursor-not-allowed"
                      }`}
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Request Quote
                          <Send className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
