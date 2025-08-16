import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "VisaPath - Your Global Journey Starts Here",
  description: "Expert visa consultancy for student, work, and tourist visas.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased ${fontBody.variable}`}>{children}</body>
    </html>
  );
}
