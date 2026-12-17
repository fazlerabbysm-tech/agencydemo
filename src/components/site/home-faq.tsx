"use client";

import EditorialFaq, { type EditorialFaqItem } from "@/components/site/editorial-faq";

const homeFaqs: EditorialFaqItem[] = [
  {
    q: "Which home remodeling & trade contractors do you work with?",
    a: "We specialize in roofers, plumbers, electricians, HVAC teams, kitchen & bath remodelers, and general contractors — helping local trades turn online searches into booked estimates.",
  },
  {
    q: "How does the $1,000/mo Growth Pilot work?",
    a: "If you already have a website, our $1,000/mo Growth Pilot lets you test our execution risk-free across Local & Google Maps SEO, Website Maintenance & CRO, and Social Media Management before moving into a 1-year partnership.",
  },
  {
    q: "What if I'm starting fresh and don't have a website yet?",
    a: "Our Launch Plan ($1,250/mo) is built for contractors starting from scratch — we design and launch a fast, mobile-first contractor website, set up your Google Business Profile & local SEO, and establish your social presence.",
  },
  {
    q: "How do you track and report calls, leads, and ROI?",
    a: "Every month you receive a clear scorecard showing tracked phone calls, form submissions, Google Maps rankings, and cost per lead — followed by a deeper 3-month ROI and growth review.",
  },
  {
    q: "Can I pick a single service instead of a monthly package?",
    a: "Yes. Through our Custom Plan you can choose any individual service — SEO & Local Search, Website & Maintenance, Social Media Management, or Google & Social Ads — tailored to your market.",
  },
  {
    q: "Is the 30-minute strategy consultation really 100% free?",
    a: "Yes, completely free with zero obligation. We review your website, Google Maps visibility, and local competitors so you leave with an honest, practical roadmap.",
  },
];

export default function HomeFaq() {
  return (
    <EditorialFaq
      id="faq"
      eyebrow="( 05 ) — QUESTIONS"
      rightNote="STILL CURIOUS? REACH OUT ANYTIME."
      faqs={homeFaqs}
    />
  );
}
