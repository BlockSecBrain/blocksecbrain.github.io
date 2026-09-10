import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BUSINESS, SOCIAL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://blocksecbrain.com"),
  // NOTE: no global `alternates.canonical` here - it is inherited by every
  // child route and would declare all pages duplicates of the homepage.
  // Each page sets its own canonical below / in generateServiceMetadata().
  title: {
    default: "BlockSecBrain - Independent Cybersecurity Services",
    template: "%s | BlockSecBrain",
  },
  description:
    "Independent firmware, IoT/OT, cloud, web, mobile and AI security assessments. Findings are reproduced and evidenced before they are reported.",
  keywords: [
    "penetration testing",
    "firmware security",
    "IoT security",
    "OT security",
    "cloud security",
    "AI security",
    "LLM red teaming",
    "RED & CRA compliance",
    "IEC 62443",
    "security assessment",
  ],
  authors: [{ name: "BlockSecBrain" }],
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "BlockSecBrain - Independent Cybersecurity Services",
    description:
      "Independent firmware, IoT/OT, cloud, web, mobile and AI security assessments. Findings are reproduced and evidenced before they are reported.",
    siteName: "BlockSecBrain",
    type: "website",
    url: "https://blocksecbrain.com",
    locale: "en_US",
    images: [
      {
        url: "/og-hero.png",
        width: 1200,
        height: 630,
        alt: "BlockSecBrain - independent security validation for firmware, IoT/OT, cloud, web, mobile and AI.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BlockSecBrain - Independent Cybersecurity Services",
    description:
      "Firmware, hardware, IoT/OT, cloud, and AI security assessments. Findings are reproduced and evidenced before they are reported.",
    images: ["/og-hero.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Content-Security-Policy.
//
// Delivered as a meta tag because the site is a static export on GitHub Pages
// and cannot set response headers itself. The production header is set at the
// edge via Cloudflare Transform Rules - see docs/security-headers.md, which is
// the authoritative copy and additionally carries frame-ancestors (a directive
// meta tags cannot express; X-Frame-Options: DENY covers it meanwhile).
//
// script-src needs 'unsafe-inline': Next.js static export emits inline
// bootstrap scripts whose hashes change every build, and a static export has
// no request cycle in which to issue a nonce. The remaining directives still
// carry real weight - object-src, base-uri and form-action close off common
// injection and exfiltration routes, and connect-src pins the exact set of
// origins this site is allowed to talk to.
const CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'self'",
  "frame-src 'none'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline'",
  // Contact form worker, plus the passive OSINT console's data sources.
  // connect-src is enforced on every redirect hop, so each RDAP registry has to
  // be named explicitly - a bootstrap redirector like rdap.org cannot work here.
  // Keep this list in step with RDAP_ENDPOINTS in the OSINT console component.
  [
    "connect-src 'self'",
    "https://form-handler.thelinuxr00tking.workers.dev",
    "https://dns.google",
    "https://cloudflare-dns.com",
    "https://ipwho.is",
    "https://ipapi.co",
    "https://rdap.verisign.com",
    "https://rdap.publicinterestregistry.org",
    "https://rdap.nixiregistry.in",
    "https://rdap.identitydigital.services",
    "https://pubapi.registry.google",
    "https://rdap.nominet.uk",
    "https://rdap.nic.fr",
    "https://rdap.nic.biz",
    "https://rdap.nic.tv",
    "https://rdap.centralnic.com",
    "https://rdap.radix.host",
    "https://rdap.registry.cloud",
    "https://rdap.cctld.au",
    "https://rdap.ca.fury.ca",
  ].join(" "),
].join("; ");

// Organization structured data - factual only (name, URL, contact, services,
// and the registered business identity from the Udyam certificate).
// No awards, ratings, review counts, or employee claims.
const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BlockSecBrain",
  legalName: BUSINESS.registeredName,
  url: "https://blocksecbrain.com",
  logo: "https://blocksecbrain.com/logo-white.svg",
  description:
    "Independent cybersecurity services. Firmware, hardware, IoT/OT, cloud, web, mobile, and AI security assessments.",
  email: BUSINESS.officialEmail,
  foundingDate: "2018-05-14",
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  identifier: {
    "@type": "PropertyValue",
    name: "Udyam Registration Number",
    value: BUSINESS.udyamNumber,
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "sales@blocksecbrain.com",
    availableLanguage: "English",
  },
  sameAs: [SOCIAL.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CSP} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_SCHEMA),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
            >
              Skip to main content
            </a>
            <SiteHeader />
            <main id="main" tabIndex={-1} className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
