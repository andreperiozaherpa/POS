import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OmniPOS - ERP-MRP Retail System",
  description: "OmniSaaS ERP-MRP Retail System with Glassmorphism UI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
