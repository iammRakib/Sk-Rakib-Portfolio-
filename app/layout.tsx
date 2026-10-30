import type { Metadata } from "next";
import { Newsreader, Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SK RAKIB — Full-Stack Developer",
  description:
    "Portfolio of SK RAKIB. Full-Stack Developer specializing in enterprise SaaS, agentic platforms, and resilient web architecture.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <body className="bg-canvas text-ink font-sans antialiased selection:bg-lime selection:text-ink">
        {children}
      </body>
    </html>
  );
}
