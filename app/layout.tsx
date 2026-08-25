import type { Metadata } from "next";
import { JetBrains_Mono, Martian_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const martianMono = Martian_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-martian-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kandari-Lab — Investor Proposal",
  description:
    "Seed round proposal: Kandari-Lab is building the health infrastructure of Bangladesh — one super-app, one AI diagnostic layer, one wearable.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${jetbrainsMono.variable} ${martianMono.variable} font-body bg-[#F2F3F5] text-[#0B0C0D] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
