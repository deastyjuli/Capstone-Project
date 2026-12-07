import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import MobileShell from "@/components/mobileShell";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Toko Sembako Iin",
  description: "Sistem Informasi Inventaris dan Penjualan Toko Sembako Iin",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#16a34a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={`${inter.className} bg-gray-100 text-gray-900 antialiased`}>
        <MobileShell>{children}</MobileShell>
      </body>
    </html>
  );
}