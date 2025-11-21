import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { FloatingDock } from "@/components/FloatingDock";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Minimalist Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <main className="min-h-screen bg-white text-black selection:bg-gray-200">
          <div className="max-w-2xl mx-auto px-6 py-12 md:py-20 pb-32">
            {children}
          </div>
          <FloatingDock />
        </main>
      </body>
    </html>
  );
}
