import type { Metadata } from "next";
import { Inter, Mona_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { cn } from "@/lib/utils";
import { Footer } from "@/sections";
import { siteUrl } from "@/data";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const monaSans = Mona_Sans({
  variable: "--font-mona-sans",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: "Zort - AI-Powered Bet Tracking",
  description: "Track your betslips!",
  metadataBase: new URL(siteUrl),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(inter.variable, monaSans.variable)}
      // Tells Next to jump, not glide, on route changes.
      data-scroll-behavior="smooth"
    >
      <body className="min-h-screen font-sans antialiased">
        <Header />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
