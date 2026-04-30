import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Tanvirul Islam - Portfolio",
  description: "Full Stack Developer Portfolio",
};

import SmoothScrolling from "@/components/SmoothScrolling";
import ScrollToTop from "@/components/Shared/ScrollToTop/ScrollToTop";
import { Toaster } from "sonner";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark h-full ${inter.variable}`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <SmoothScrolling>
          {children}
          <ScrollToTop />
          <Toaster position="top-right" richColors />
        </SmoothScrolling>
      </body>
    </html>
  );
}
