import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { site } from "@/data/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description:
    "Full-Stack & Python/TypeScript Developer based in Algeria. Building full-stack web " +
    "applications, multi-tenant SaaS platforms, GIS/mapping systems, and offline desktop tools.",
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: "Full-Stack & Python/TypeScript Developer portfolio.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <html lang="en" className={inter.variable}>
        <body className="min-h-screen flex flex-col">
          <Navigation />
          <main className="flex-grow">{children}</main>
          <Footer />
        </body>
      </html>
    </ThemeProvider>
  );
}
