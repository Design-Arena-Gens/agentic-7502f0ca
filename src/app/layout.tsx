import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-7502f0ca.vercel.app"),
  title: "Mirmbrema — Immersive Brand Ecosystems",
  description:
    "Mirmbrema crafts immersive brand ecosystems by merging storytelling, spatial audio, and adaptive design for progressive teams.",
  openGraph: {
    title: "Mirmbrema — Immersive Brand Ecosystems",
    description:
      "Discover how Mirmbrema blends narrative, sound, and adaptive systems to shape memorable brand worlds.",
    url: "https://agentic-7502f0ca.vercel.app",
    siteName: "Mirmbrema",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mirmbrema — Immersive Brand Ecosystems",
    description:
      "We orchestrate adaptive brand experiences, multisensory narratives, and digital ecosystems for bold teams.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
