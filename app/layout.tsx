import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Inter,
  JetBrains_Mono,
  Noto_Sans_Bengali,
  Sora,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter-var",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-bricolage-var",
  display: "swap",
});

// Fonts used only by the /data-room dashboard.
const dashboardDisplay = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-dashboard-display",
  display: "swap",
});

const dashboardBangla = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: ["400", "600", "700"],
  variable: "--font-dashboard-bangla",
  display: "swap",
});

const dashboardMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kandari-Lab কাণ্ডারী-ল্যাব — Investor Proposal",
  description:
    "Bangladesh's first AI-powered healthtech super-app + wearable medical hardware — engineered to save lives in the Golden Two Hours and own the data.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Font variables live on <html>, not <body>: Tailwind v4 resolves `@theme`
  // tokens against :root, so they would come back empty (and the utilities
  // would fall back to system sans) if they were only on body.
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bricolage.variable} ${dashboardDisplay.variable} ${dashboardBangla.variable} ${dashboardMono.variable}`}
    >
      {/* Each route paints its own ground (.proposal-scope / .dashboard-scope);
          body stays neutral dark so there is no flash between them. */}
      <body className="bg-[#050505] antialiased">{children}</body>
    </html>
  );
}
