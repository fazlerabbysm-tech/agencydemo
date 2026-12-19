"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  RotateCcw,
  Video,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const CONSULTATION_TOPICS = [
  "Local SEO, Google Maps & AI Search",
  "Google Ads & Paid Search",
  "Web Design & Development",
  "Brand Strategy & Identity",
  "Full Digital Growth Consultation",
];

export default function CalendlyBooking() {
  const [step, setStep] = useState<"details" | "calendar">("details");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(CONSULTATION_TOPICS[0]);
  const [notes, setNotes] = useState("");
  const [booked, setBooked] = useState(false);
  const [savingBooking, setSavingBooking] = useState(false);
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileError, setTurnstileError] = useState("");
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const recordedRef = useRef(false);

  // Sync Calendly widget theme with site dark/light mode
  useEffect(() => {
    const checkTheme = () => {
      setIsLightTheme(
        document.documentElement.getAttribute("data-theme") === "light"
      );
    };
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  // Load Cloudflare Turnstile widget on details step
  useEffect(() => {
    if (step !== "details") return;

    type TurnstileWindow = Window & {
      turnstile?: {
        render: (
          el: HTMLElement,
          opts: {
            sitekey: string;
            callback: (token: string) => void;
            "expired-callback"?: () => void;
            "error-callback"?: () => void;
            theme?: string;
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
          "0x4AAAAAAG3hIkYzptR-m1Vx",
        callback: (token: string) => {
          setTurnstileToken(token);
          setTurnstileError("");
        },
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
  }, [step]);

  // Listen for official Calendly postMessage scheduling event
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (
        typeof e.origin === "string" &&
        !e.origin.includes("calendly.com")
      ) {
        return;
      }
      const data = e.data as
        | {
            event?: string;
            payload?: {
              event?: { uri?: string };
              invitee?: { uri?: string };
            };
          }
        | undefined;

      if (data?.event === "calendly.event_scheduled" && !recordedRef.current) {
        recordedRef.current = true;
        setBooked(true);
        setSavingBooking(true);

        void fetch("/api/calendly/booked", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            service,
            notes: notes.trim(),
            eventUri: data.payload?.event?.uri,
            inviteeUri: data.payload?.invitee?.uri,
            ...(turnstileToken ? { turnstileToken } : {}),
          }),
        }).finally(() => {
          setSavingBooking(false);
        });
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [name, email, phone, service, notes, turnstileToken]);

  const calendlyIframeSrc = useMemo(() => {
    const url = new URL(siteConfig.calendlyUrl);
    url.searchParams.set("embed_domain", "katelladigital.com");
    url.searchParams.set("embed_type", "Inline");
    url.searchParams.set("hide_gdpr_banner", "1");
    url.searchParams.set("primary_color", "c71f42");
    if (isLightTheme) {
      url.searchParams.set("background_color", "ffffff");
      url.searchParams.set("text_color", "1a0a0e");
    } else {
      url.searchParams.set("background_color", "100307");
      url.searchParams.set("text_color", "ffffff");
    }
    if (name.trim()) url.searchParams.set("name", name.trim());
    if (email.trim()) url.searchParams.set("email", email.trim());
    if (notes.trim()) url.searchParams.set("a1", `${service} — ${notes.trim()}`);
    else if (service) url.searchParams.set("a1", service);
    return url.toString();
  }, [name, email, service, notes, isLightTheme]);

  const handleOpenCalendar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    if (widgetIdRef.current && !turnstileToken) {
      setTurnstileError("Please complete the security check before continuing.");
      return;
    }
    setTurnstileError("");
    recordedRef.current = false;
    setBooked(false);
    setStep("calendar");
  };

  return (
    <div className="kd-obsidian-card rounded-3xl p-6 sm:p-8 lg:p-10 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF4D73] inline-flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5" />
            Direct Scheduling · Calendly
          </p>
          <h2 className="font-display font-bold tracking-[-0.03em] text-2xl sm:text-3xl lg:text-4xl text-white">
            Book a 30-minute strategy consultation.
          </h2>
          <p className="text-sm sm:text-base text-white/70 leading-relaxed">
            Prefer to pick a time directly on our calendar? Enter your details
            below and choose a slot that works for you — no pressure, just real
            local data and practical next steps.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="kd-glass-tile inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-white/85">
            <Clock className="h-3.5 w-3.5 text-[#FF4D73]" />
            30 Minutes
          </span>
          <span className="kd-glass-tile inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-white/85">
            <Video className="h-3.5 w-3.5 text-[#FF4D73]" />
            Video / Phone
          </span>
        </div>
      </div>

      {booked && (
        <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/12 p-5 flex items-start gap-3.5">
          <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-sm">
            <p className="font-bold text-white">
              Consultation scheduled! We&apos;re looking forward to speaking with
              you{name ? `, ${name.split(/\s+/)[0]}` : ""}.
            </p>
            <p className="text-white/75 text-xs">
              A calendar invitation has been sent to{" "}
              <strong className="text-white">{email || "your inbox"}</strong>.{" "}
              {savingBooking
                ? "Syncing your details with our strategy team..."
                : "Our Anaheim team has received your booking details."}
            </p>
          </div>
        </div>
      )}

      {step === "details" ? (
        <form onSubmit={handleOpenCalendar} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="cal-name"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-white/60 mb-1.5"
              >
                Your Name *
              </label>
              <input
                id="cal-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Carter"
                className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#E81C49] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="cal-email"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-white/60 mb-1.5"
              >
                Work Email *
              </label>
              <input
                id="cal-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@company.com"
                className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#E81C49] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="cal-phone"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-white/60 mb-1.5"
              >
                Phone Number
              </label>
              <input
                id="cal-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (714) 555-0192"
                className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#E81C49] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="cal-service"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-white/60 mb-1.5"
              >
                Focus Area
              </label>
              <select
                id="cal-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#120307] px-4 py-3 text-sm text-white focus:border-[#E81C49] focus:outline-none"
              >
                {CONSULTATION_TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="cal-notes"
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-white/60 mb-1.5"
            >
              Website or Quick Note (Optional)
            </label>
            <input
              id="cal-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. yourwebsite.com — looking to grow local calls in Orange County"
              className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#E81C49] focus:outline-none"
            />
          </div>

          <div className="space-y-2 max-w-full overflow-x-auto">
            <div ref={turnstileRef} className="min-h-[20px]" />
            {turnstileError && (
              <p className="text-xs text-[#FF8CA4]">{turnstileError}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <button
              type="submit"
              className="kd-cta-glow inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white cursor-pointer"
            >
              <Calendar className="h-4 w-4" />
              Choose a Date &amp; Time
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                recordedRef.current = false;
                setBooked(false);
                setStep("calendar");
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-white/60 hover:text-white transition-colors cursor-pointer"
            >
              Skip details and open calendar directly
              <ExternalLink className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-white/70">
              {name && email ? (
                <>
                  Pre-filled for <strong className="text-white">{name}</strong>{" "}
                  ({email}) · Select your preferred slot below.
                </>
              ) : (
                "Select your preferred date and time below."
              )}
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep("details")}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] px-3.5 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Edit Details
              </button>
              <a
                href={siteConfig.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#FF8CA4] hover:text-white transition-colors"
              >
                Open in new tab
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#100307]">
            <iframe
              title="Schedule a 30-Minute Consultation with Katella Digital"
              src={calendlyIframeSrc}
              className="w-full h-[680px] sm:h-[700px] border-0"
              loading="lazy"
            />
          </div>
        </div>
      )}
    </div>
  );
}
