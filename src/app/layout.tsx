import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import GlobalContactModal from "@/components/site/global-contact-modal";
import ScrollToTop from "@/components/site/scroll-to-top";
import CursorGlow from "@/components/site/cursor-glow";
import { siteConfig } from "@/lib/site-config";
import {
  JsonLd,
  getOrganizationSchema,
  getWebsiteSchema,
} from "@/components/seo/json-ld";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const HOME_META_TITLE =
  "Top Contractor Digital Marketing Agency in Orange County, California";
const HOME_META_DESC =
  "Best digital marketing agency in Orange County, California for contractors. Proven SEO, web design, social media & ads to win local homeowner leads.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: HOME_META_TITLE,
    template: "%s",
  },
  description: HOME_META_DESC,
  keywords: [
    "best contractor digital marketing agency Orange County",
    "top contractor marketing agency California",
    "proven contractor SEO Orange County CA",
    "home remodeling contractor marketing California",
    "roofer plumber HVAC marketing Orange County",
    "contractor Google Ads California",
    "contractor web design Orange County",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: HOME_META_TITLE,
    description: HOME_META_DESC,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_META_TITLE,
    description: HOME_META_DESC,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <JsonLd data={getOrganizationSchema()} />
        <JsonLd data={getWebsiteSchema()} />
      </head>
      <body
        className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} kd-canvas-bg antialiased text-white font-sans selection:bg-[#C71F42] selection:text-white`}
      >
        {/* Google Tag Manager (GTM-WNZ7HZKC) */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WNZ7HZKC');`,
          }}
        />
        {/* Google Analytics / Tag Verification (GTM-NKTGZ7MM) */}
        <Script
          id="gtm-nktgz7mm-src"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NKTGZ7MM"
          strategy="afterInteractive"
        />
        <Script
          id="gtm-nktgz7mm-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        {/* Microsoft Clarity (zvyj4xdjwi) */}
        <Script
          id="ms-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "zvyj4xdjwi");`,
          }}
        />
        <ScrollToTop />
        <CursorGlow />
        {children}
        <GlobalContactModal />
        <Toaster />
      </body>
    </html>
  );
}
