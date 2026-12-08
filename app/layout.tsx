import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/components/lime/styles.css";
import "./globals.css";
import { LimePortalProvider } from "@/lib/lime/portal";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { SiteHeader } from "@/components/layout/site-header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mitali Bardolia — Senior FP&A Analyst",
  description: "Portfolio of Mitali Bardolia. Senior FP&A Analyst & Quantitative Finance Professional.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="lime min-h-dvh bg-page text-fg font-sans antialiased" suppressHydrationWarning>
        <LimePortalProvider>
          <SmoothScroll>
            <div className="min-h-dvh bg-page text-fg">
              <SiteHeader />
              {children}
            </div>
          </SmoothScroll>
        </LimePortalProvider>
      </body>
    </html>
  );
}
