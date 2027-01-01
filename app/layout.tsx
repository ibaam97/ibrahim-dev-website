import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { name, siteUrl, tagline } from "./content";
import "./globals.css";

// next/font downloads the font at build time and serves it from this site.
const body = Hanken_Grotesk({ variable: "--font-body", subsets: ["latin"], weight: ["400", "700"], display: "swap" });

const description =
  "Ibrahim Ayodeji is a full-stack engineer in Dublin building web, mobile and AI products with React, React Native, TypeScript, Python and .NET.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${name}: full-stack engineer in Dublin`,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: name,
    description: tagline,
    url: "/",
    siteName: name,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${name}: ${tagline} Beside it, Fret, a small black creature, plays guitar.` }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#c8321f" },
    { media: "(prefers-color-scheme: dark)", color: "#a32617" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} font-sans antialiased`}>
      <body>{children}</body>
    </html>
  );
}
