import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NeoConnect",
  description: "NeoConnect Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <nav style={{ padding: "10px", backgroundColor: "#f0f0f0" }}>
          <Link href="/">Dashboard</Link> |
          <Link href="/submit">Submit Case</Link> |
          <Link href="/polls">Polls</Link> |
          <Link href="/analytics">Analytics</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
