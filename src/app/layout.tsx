import type { Metadata, Viewport } from "next";
import { Hedvig_Letters_Serif, Geist } from "next/font/google";
import "./globals.css";
import React from "react";
import { PERSONAL_INFO } from "@/data/content";

const hedvig = Hedvig_Letters_Serif({
  variable: "--font-hedvig",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B0A09",
  width: "device-width",
  initialScale: 1,
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sujalkanu-stack.github.io/portfolio";

export const metadata: Metadata = {
  title: "Sujal Kumar Kanu | Portfolio",
  description:
    "Third-year Computer Science & Engineering student at BMSIT&M Bengaluru building full-stack applications, blockchain smart contracts, and applied generative AI systems.",
  keywords: [
    "Sujal Kumar Kanu",
    "Sujal Kanu",
    "BMSIT",
    "Full Stack Developer",
    "Blockchain Engineer",
    "AgriChain",
    "Solidity",
    "Bengaluru",
  ],
  authors: [{ name: "Sujal Kumar Kanu", url: "https://github.com/SujalKanu-stack" }],
  creator: "Sujal Kumar Kanu",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Sujal Kumar Kanu | Portfolio",
    description:
      "Third-year B.E. CSE student at BMSIT&M Bengaluru building full-stack web, blockchain smart contracts, and applied AI systems.",
    url: siteUrl,
    siteName: "Sujal Kumar Kanu Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sujal Kumar Kanu | Portfolio",
    description:
      "Third-year B.E. CSE student at BMSIT&M Bengaluru building full-stack web, blockchain smart contracts, and applied AI systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sujal Kumar Kanu",
    jobTitle: "Computer Science & Engineering Student",
    url: siteUrl,
    sameAs: [PERSONAL_INFO.socials.github, PERSONAL_INFO.socials.linkedin],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "BMS Institute of Technology & Management (VTU)",
    },
    knowsAbout: [
      "Full-stack Web Development",
      "Blockchain & Smart Contracts",
      "Solidity",
      "Applied Generative AI",
      "React",
      "Node.js",
      "FastAPI",
    ],
  };

  return (
    <html lang="en" className={`${hedvig.variable} ${geist.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.hallmarkSlots=(m)=>{for(const[k,v]of Object.entries(m)){const s=document.querySelector('[data-slot="'+k+'"]');if(!s)continue;const im=new Image();im.src=typeof v==='string'?v:v.src;im.alt=(typeof v==='object'&&v.alt)||s.dataset.alt||'';s.querySelectorAll(':scope > img').forEach((o)=>o.remove());s.prepend(im);}};document.querySelectorAll('[data-slot] img').forEach((i)=>{if(i.complete&&!i.naturalWidth)i.remove();else i.addEventListener('error',()=>i.remove(),{once:true});});`,
          }}
        />
      </body>
    </html>
  );
}
