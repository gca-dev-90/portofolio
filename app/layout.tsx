import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap"
});

const description =
  "Portfolio for George C Angheluta, a Computer Science student and web developer in Gravesend, Kent, building practical web solutions with Next.js, React, Python, and databases.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: "George C Angheluta - Web Developer Portfolio",
  description,
  authors: [{ name: profile.name }],
  alternates: {
    canonical: profile.siteUrl
  },
  openGraph: {
    title: "George C Angheluta - Web Developer Portfolio",
    description,
    url: profile.siteUrl,
    siteName: "George C Angheluta Portfolio",
    type: "website",
    locale: "en_GB"
  },
  twitter: {
    card: "summary_large_image",
    title: "George C Angheluta - Web Developer Portfolio",
    description
  }
};

export const viewport: Viewport = {
  themeColor: "#0E0E0E",
  colorScheme: "dark light"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sameAs = [
    profile.links.githubHref,
    profile.links.linkedinHref
  ].filter((href) => href.startsWith("https://"));

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: profile.siteUrl,
    jobTitle: profile.role,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gravesend",
      addressRegion: "Kent",
      addressCountry: "GB"
    },
    sameAs
  };

  return (
    <html lang="en-GB" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
