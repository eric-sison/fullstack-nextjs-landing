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
  title: "Full-Stack Next.js Boilerplate",
  description:
    "A full-stack boilerplate built with Next.js and Hono.js, featuring Drizzle ORM with PostgreSQL, shadcn/ui components, React Query, and pre-configured testing (Vitest & Playwright). Includes Docker support for easy deployment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.className} h-screen w-screen overflow-y-hidden antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
