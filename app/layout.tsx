import type { Metadata } from "next";
import "@fontsource/comic-neue/300.css";
import "@fontsource/comic-neue/400.css";
import "@fontsource/comic-neue/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "TransitOps — Smart Transport Operations Platform",
  description: "Fleet, driver, trip, maintenance and expense management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
