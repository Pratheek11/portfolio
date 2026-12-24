import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
});

export const metadata: Metadata = {
  title: "Pratheek Achar | Software Engineer",
  description: "Pratheek Achar is a software engineer building thoughtful web products, dependable backend systems, and practical AI workflows.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} antialiased h-dvh`}>
        {children}
      </body>
    </html>
  );
}
