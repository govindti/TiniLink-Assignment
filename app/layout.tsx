import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });
const geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tini App",
  description: "Created by Govind Tiwari",
  icons: {
    icon: [
      {
        url: "/link-2.svg",
        media: "(prefers-color-scheme: light)",
      },
      {
        url:  "/link-2.svg",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url:  "/link-2.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/link-2.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
