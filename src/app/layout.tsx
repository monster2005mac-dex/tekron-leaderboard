import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tekron 3.0 — Live Master Leaderboard",
  description: "Public real-time standings for all 5 Tekron 3.0 competitions. Zero PII, zero PIN.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-slate-950 text-slate-100">{children}</body>
    </html>
  );
}
