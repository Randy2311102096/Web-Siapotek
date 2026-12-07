import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0d9488",
};

export const metadata: Metadata = {
  title: "SIAPOTEK · Apotek Sehat Sentosa",
  applicationName: "SIAPOTEK",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "SIAPOTEK",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${jakarta.variable} font-sans bg-slate-200 flex justify-center min-h-screen`}>
        <div className="w-full max-w-[430px] min-h-screen bg-white shadow-2xl relative flex flex-col overflow-x-hidden">
          {children}
        </div>
      </body>
    </html>
  );
}