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
  "Local & Organic SEO (Contractors)",
  "PPC & Paid Ads (Google / Meta)",
  "Web Development & Redesign",
  "Social Media Management",
  "$1,000/mo Growth Pilot Program",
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
  const recordedRef = useRef(false);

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
          }),
        }).finally(() => {
          setSavingBooking(false);
        });
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [name, email, phone, service, notes]);

  const calendlyIframeSrc = useMemo(() => {
    const url = new URL(siteConfig.calendlyUrl);
    url.searchParams.set("embed_domain", "katella.digital");
    url.searchParams.set("embed_type", "Inline");
    url.searchParams.set("hide_gdpr_banner", "1");
    url.searchParams.set("primary_color", "d61b44");
    url.searchParams.set("background_color", "ffffff");
    url.searchParams.set("text_color", "111111");
    if (name.trim()) url.searchParams.set("name", name.trim());
    if (email.trim()) url.searchParams.set("email", email.trim());
    if (notes.trim()) url.searchParams.set("a1", `${service} — ${notes.trim()}`);
    else if (service) url.searchParams.set("a1", service);
    return url.toString();
  }, [name, email, service, notes]);

  const handleOpenCalendar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    recordedRef.current = false;
    setBooked(false);
    setStep("calendar");
  };

  return (
    <div className="rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8 lg:p-10 shadow-[0_16px_50px_rgba(0,0,0,0.05)] space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-neutral-100 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D61B44] font-semibold inline-flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5" />
            Direct Scheduling · Calendly
          </p>
          <h2 className="font-display font-bold tracking-[-0.03em] text-2xl sm:text-3xl text-neutral-950">
            Book a 30-minute strategy call.
          </h2>
          <p className="text-sm sm:text-base text-neutral-600">
            Pick a slot directly on our calendar — zero pressure, just clear
            local data and next steps.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-neutral-700 font-medium">
            <Clock className="h-3.5 w-3.5 text-[#D61B44]" />
            30 Minutes
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-neutral-700 font-medium">
            <Video className="h-3.5 w-3.5 text-[#D61B44]" />
            Video / Phone
          </span>
        </div>
      </div>

      {booked && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 flex items-start gap-3.5">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="space-y-1 text-sm">
            <p className="font-bold text-neutral-950">
              Consultation scheduled! Looking forward to speaking with you
              {name ? `, ${name.split(/\s+/)[0]}` : ""}.
            </p>
            <p className="text-neutral-600 text-xs">
              Calendar invite sent to{" "}
              <strong className="text-neutral-950">
                {email || "your inbox"}
              </strong>
              .{" "}
              {savingBooking
                ? "Syncing details..."
                : "Our team has received your booking."}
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
                className="block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-1.5"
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
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:bg-white focus:border-[#D61B44] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="cal-email"
                className="block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-1.5"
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
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:bg-white focus:border-[#D61B44] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="cal-phone"
                className="block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-1.5"
              >
                Phone Number
              </label>
              <input
                id="cal-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (714) 555-0192"
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:bg-white focus:border-[#D61B44] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="cal-service"
                className="block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-1.5"
              >
                Focus Area
              </label>
              <select
                id="cal-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-950 focus:bg-white focus:border-[#D61B44] focus:outline-none"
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
              className="block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-1.5"
            >
              Website or Quick Note (Optional)
            </label>
            <input
              id="cal-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. yourwebsite.com — roofing contractor looking for more local calls"
              className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:bg-white focus:border-[#D61B44] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#D61B44] hover:bg-[#b91539] px-7 py-3.5 text-sm font-semibold text-white cursor-pointer transition-colors"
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
              className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-950 transition-colors cursor-pointer"
            >
              Skip details and open calendar directly
              <ExternalLink className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-neutral-600">
              {name && email ? (
                <>
                  Pre-filled for{" "}
                  <strong className="text-neutral-950">{name}</strong> ({email}
                  ) · Select your preferred slot below.
                </>
              ) : (
                "Select your preferred date and time below."
              )}
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep("details")}
                className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 hover:bg-neutral-100 px-3.5 py-1.5 text-xs font-medium text-neutral-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Edit Details
              </button>
              <a
                href={siteConfig.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#D61B44] hover:underline"
              >
                Open in new tab
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-neutral-200 bg-white">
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
