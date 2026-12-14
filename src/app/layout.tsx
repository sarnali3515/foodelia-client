import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Poppins } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { ToastClickHandler } from "@/components/providers/ToastClickHandler";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Foodelia | Delicious Food, Delivered Fresh",
  description: "Explore delicious meals, discover restaurants, and enjoy convenient food delivery with Foodelia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${poppins.className} h-full antialiased`}
    >

      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Navbar />
          {children}
          <ToastClickHandler />
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
