import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import { Cairo } from "next/font/google";
import "../globals.css";
import { Toaster } from "sonner";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
});

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "تسجيل الدخول",
  description: "صفحة تسجيل الدخول لتطبيق المحاسبة",
};
export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${inter.variable} h-screen w-screen dark overflow-hidden ${cairo.className}`}
    >
      <body
        className={`${geistSans.variable} ${geistMono.variable} h-full w-full antialiased overflow-hidden`}
      >
        {children}
        <Toaster position="top-right" /> {/* مهم */}
      </body>
    </html>
  );
}
