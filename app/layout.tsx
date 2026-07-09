import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Code By Sharif",
  description: "Created by Sharif Mohamad Syazwan",
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}
      <script async src="https://sharif-lab-api-235443778563.us-central1.run.app/track.js" data-site-key="PfatUiAJ7eophQzM" data-site-secret="IGmESZh0fHJ-JliQJFpl7PZd98jVGivd"></script>
      </body>
    </html>
  );
}
