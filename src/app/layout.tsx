import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "ENS Subname Platform - Web3 Gmail on Sepolia",
  description: "Claim your ENS subname and communicate with wallet-to-wallet messaging powered by XMTP",
  keywords: ["ENS", "Ethereum", "Web3", "XMTP", "Messaging", "Subname", "Blockchain"],
  authors: [{ name: "ENS Subname Platform" }],
  openGraph: {
    title: "ENS Subname Platform",
    description: "Web3 Gmail on Sepolia - Claim your ENS subname and start messaging",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ENS Subname Platform",
    description: "Web3 Gmail on Sepolia - Claim your ENS subname and start messaging",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased min-h-screen bg-slate-900 text-white`}
      >
        <div className="relative flex min-h-screen flex-col">
          <Navigation />
          <main className="flex-1">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
