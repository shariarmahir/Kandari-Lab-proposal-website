import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Kandari-Lab · Shukh — Investor Data Room",
  description:
    "Live financial model for Kandari-Lab's Shukh app, Sentinel device and Collab Centre network. Bottom-up, scenario-driven, BDT.",
};

export const viewport: Viewport = {
  themeColor: "#1E6FD9",
};

export default function DataRoomLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
