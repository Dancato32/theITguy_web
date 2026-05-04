import type { Metadata } from "next";
import { Inter, Syne, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: "theITguy - Your Autonomous AI IT Department",
  description: "An autonomous, proactive IT agent that lives on your computer and manages itself entirely via WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${syne.variable} ${jakarta.variable}`}>
      <body className="font-jakarta antialiased bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
