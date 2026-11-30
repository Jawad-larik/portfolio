import type { Metadata, Viewport } from "next";
import { Inter, Caveat } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import LoadingScreen from "@/components/LoadingScreen";
import ScrollProgress from "@/components/ScrollProgress";
import ParticleCanvas from "@/components/ParticleCanvas";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-hand", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  authors: [{ name: site.name }],
  openGraph: { type: "website", url: "/", siteName: site.name, title: site.title, description: site.description },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};
export const viewport: Viewport = { themeColor: "#05101f" };

const person = {
  "@context": "https://schema.org", "@type": "Person", name: site.name, jobTitle: "Python & AI Developer",
  url: site.url, email: site.email, alumniOf: "University of Sindh",
  sameAs: [site.social.github, site.social.linkedin, site.social.x].filter(Boolean),
};

const initScript = `try{var d=document.documentElement;if(localStorage.getItem('theme')==='light')d.classList.add('light');if(sessionStorage.getItem('jl_loaded')==='1'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('loader-done')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${hand.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>
        <LoadingScreen />
        <ScrollProgress />
        <ParticleCanvas />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
