import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://clarify-alpha.vercel.app"),
  title: {
    default: "Clarify — AI Business Analyst Agent",
    template: "%s | Clarify",
  },
  description:
    "Turn a project brief into requirements, traceability matrix, test cases, and a RACI register. Asks before assuming.",
  openGraph: {
    title: "Clarify — AI Business Analyst Agent",
    description:
      "Brief in, full BA artifact pack out. Requirements, RTM, test cases, RACI — no hallucinated details.",
    url: "https://clarify-alpha.vercel.app",
    siteName: "Clarify",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Clarify — AI Business Analyst Agent",
    description:
      "Brief in, full BA artifact pack out. Requirements, RTM, test cases, RACI.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
