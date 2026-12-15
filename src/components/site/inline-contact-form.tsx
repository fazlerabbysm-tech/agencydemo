"use client";

import { useState, useEffect } from "react";
import {
  ArrowRight,
  Building2,
  Calendar,
  DollarSign,
  ShieldCheck,
  Loader2,
  User,
  Mail,
  Phone,
  MessageSquare,
  Check,
} from "lucide-react";
import ServiceSelect from "@/components/site/service-select";

interface InlineContactFormProps {
  defaultService?: string;
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
  showQualificationFields?: boolean;
}

const BUDGET_OPTIONS = [
  "Under $5k",
  "$5k – $15k",
  "$15k – $40k",
  "$40k+",
  "Not sure yet",
];

const TIMELINE_OPTIONS = [
  "ASAP",
  "This quarter",
  "Next 6 months",
  "Just exploring",
];

export default function InlineContactForm({
  defaultService = "",
  heading = "Tell us about your business",
  subheading = "We reply within 1 business day with a clear growth plan.",
  ctaLabel = "Send message",
  showQualificationFields = false,
}: InlineContactFormProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    budget: "",
    timeline: "",
    service: defaultService || "",
    details: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [mathQ, setMathQ] = useState({ a: 3, b: 4, answer: "" });
  const [mathVerified, setMathVerified] = useState(false);

  useEffect(() => {
    const a = Math.floor(Math.random() * 8) + 2;
    const b = Math.floor(Math.random() * 8) + 1;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMathQ({ a, b, answer: "" });
  }, []);

  const checkMath = (val: string) => {
    const num = parseInt(val, 10);
    setMathQ((prev) => ({ ...prev, answer: val }));
    setMathVerified(num === mathQ.a + mathQ.b);
  };

  const canSubmit =
    Boolean(form.name.trim()) &&
    Boolean(form.email.trim()) &&
    Boolean(form.service) &&
    Boolean(form.details.trim()) &&
    mathVerified;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    setStatus("submitting");
    setErrorMsg("");

    const metaLines: string[] = [];
    if (form.company.trim()) metaLines.push(`Company: ${form.company.trim()}`);
    if (form.budget) metaLines.push(`Budget Range: ${form.budget}`);
    if (form.timeline) metaLines.push(`Timeline: ${form.timeline}`);
    const enrichedDetails = metaLines.length
      ? `${metaLines.join(" | ")}\n\n${form.details.trim()}`
      : form.details.trim();

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone.trim() || "Not provided",
          service: form.service,
          details: enrichedDetails,
          mathAnswer: mathQ.answer,
          mathExpected: mathQ.a + mathQ.b,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setForm({
          name: "",
          email: "",
          phone: "",
          company: "",
          budget: "",
          timeline: "",
          service: defaultService || "",
          details: "",
        });
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  const fieldShell =
    "flex items-center gap-2.5 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 transition-all focus-within:bg-white focus-within:border-[#D61B44] focus-within:ring-2 focus-within:ring-[#D61B44]/15";
  const labelClass =
    "block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-1.5";

  return (
    <div className="rounded-3xl border border-neutral-200 bg-white shadow-[0_16px_50px_rgba(0,0,0,0.05)] overflow-visible relative">
      <div className="rounded-t-3xl px-6 sm:px-8 pt-7 pb-6 border-b border-neutral-100 bg-[#0B090A] text-white">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5C7F] mb-1">
          Direct Inquiry · 24h Response
        </p>
        <h3 className="font-display font-bold text-2xl text-white tracking-tight">
          {heading}
        </h3>
        <p className="mt-1 text-sm text-white/70">{subheading}</p>
      </div>

      <div className="p-6 sm:p-8">
        {status === "success" ? (
          <div className="rounded-2xl border border-neutral-200 bg-[#FAF9F6] p-8 text-center space-y-4">
            <div className="h-12 w-12 mx-auto rounded-full bg-[#D61B44] flex items-center justify-center">
              <Check className="h-6 w-6 text-white stroke-[2.5]" />
            </div>
            <h4 className="font-display font-bold text-2xl text-neutral-950">
              Thanks — message sent!
            </h4>
            <p className="text-sm text-neutral-600 max-w-md mx-auto">
              We&apos;ve received your inquiry and sent a confirmation email. We
              will follow up within 24 hours.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setMathVerified(false);
                setMathQ((prev) => ({ ...prev, answer: "" }));
              }}
              className="mt-2 inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white px-5 py-2 text-xs font-semibold text-neutral-900 hover:border-neutral-900 cursor-pointer"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Full Name *</label>
                <div className={fieldShell}>
                  <User className="h-4 w-4 text-neutral-400 shrink-0" />
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Carter"
                    className="w-full bg-transparent text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Work Email *</label>
                <div className={fieldShell}>
                  <Mail className="h-4 w-4 text-neutral-400 shrink-0" />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="alex@company.com"
                    className="w-full bg-transparent text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>
                  Phone <span className="normal-case text-neutral-400">(optional)</span>
                </label>
                <div className={fieldShell}>
                  <Phone className="h-4 w-4 text-neutral-400 shrink-0" />
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="+1 657-659-1056"
                    className="w-full bg-transparent text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Service *</label>
                <ServiceSelect
                  value={form.service}
                  onChange={(val) => setForm({ ...form, service: val })}
                />
              </div>
            </div>

            {showQualificationFields && (
              <div className="space-y-4">
                <div>
                  <label className={labelClass}>
                    Company / Website{" "}
                    <span className="normal-case text-neutral-400">(optional)</span>
                  </label>
                  <div className={fieldShell}>
                    <Building2 className="h-4 w-4 text-neutral-400 shrink-0" />
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) =>
                        setForm({ ...form, company: e.target.value })
                      }
                      placeholder="Summit Roofing · summit.com"
                      className="w-full bg-transparent text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>
                      <span className="inline-flex items-center gap-1">
                        <DollarSign className="h-3 w-3 text-[#D61B44]" />
                        Budget Range
                      </span>
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {BUDGET_OPTIONS.map((opt) => {
                        const active = form.budget === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setForm({
                                ...form,
                                budget: active ? "" : opt,
                              })
                            }
                            className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold border transition-all cursor-pointer ${
                              active
                                ? "bg-[#D61B44] border-[#D61B44] text-white"
                                : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-400"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-[#D61B44]" />
                        How Soon?
                      </span>
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {TIMELINE_OPTIONS.map((opt) => {
                        const active = form.timeline === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setForm({
                                ...form,
                                timeline: active ? "" : opt,
                              })
                            }
                            className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold border transition-all cursor-pointer ${
                              active
                                ? "bg-[#D61B44] border-[#D61B44] text-white"
                                : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-400"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div>
              <label className={labelClass}>Project Goals &amp; Details *</label>
              <div className="flex items-start gap-2.5 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 transition-all focus-within:bg-white focus-within:border-[#D61B44] focus-within:ring-2 focus-within:ring-[#D61B44]/15">
                <MessageSquare className="h-4 w-4 text-neutral-400 shrink-0 mt-0.5" />
                <textarea
                  required
                  rows={4}
                  value={form.details}
                  onChange={(e) =>
                    setForm({ ...form, details: e.target.value })
                  }
                  placeholder="Tell us your trade, service area, website URL, and lead goals..."
                  className="w-full bg-transparent text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none resize-none"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <div
                className={`inline-flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 transition-colors ${
                  mathVerified
                    ? "border-emerald-300 bg-emerald-50"
                    : "border-neutral-200 bg-neutral-50"
                }`}
              >
                <span className="font-mono text-xs text-neutral-700">
                  Verify: {mathQ.a} + {mathQ.b} =
                </span>
                <input
                  type="number"
                  value={mathQ.answer}
                  onChange={(e) => checkMath(e.target.value)}
                  placeholder="?"
                  aria-label="Math verification answer"
                  className="w-12 bg-transparent border-b border-neutral-300 text-center text-sm font-semibold text-neutral-950 focus:border-[#D61B44] focus:outline-none"
                />
                {mathVerified && (
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                )}
              </div>

              <button
                type="submit"
                disabled={!canSubmit || status === "submitting"}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all ${
                  canSubmit && status !== "submitting"
                    ? "bg-[#D61B44] hover:bg-[#b91539] text-white cursor-pointer"
                    : "bg-neutral-200 text-neutral-400 cursor-not-allowed"
                }`}
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <span>{ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>

            {status === "error" && (
              <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
                {errorMsg}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
