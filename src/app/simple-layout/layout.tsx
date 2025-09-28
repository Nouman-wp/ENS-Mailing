import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "ENS Subname Platform - Web3 Gmail on Sepolia",
  description: "Claim your ENS subname and communicate with wallet-to-wallet messaging powered by XMTP",
};

export default function SimpleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased min-h-screen bg-slate-900 text-white`}>
        {children}
      </body>
    </html>
  );
}
