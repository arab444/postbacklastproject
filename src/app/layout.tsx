import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ClickDealer Postback Tracker - CPA Network Tracking Dashboard",
  description: "Modern postback tracker for ClickDealer CPA network. Track clicks, leads, revenue, and analyze Sub ID performance with detailed reports.",
  keywords: ["ClickDealer", "CPA", "postback tracker", "affiliate marketing", "lead tracking", "revenue tracking"],
  authors: [{ name: "Z.ai Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "ClickDealer Postback Tracker",
    description: "Track and analyze your ClickDealer CPA network performance",
    url: "https://chat.z.ai",
    siteName: "ClickDealer Tracker",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClickDealer Postback Tracker",
    description: "Track and analyze your ClickDealer CPA network performance",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
