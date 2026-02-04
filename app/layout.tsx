import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Webakoof | Love at First Site – Premium Business Websites",
  description:
    "Give your business the digital makeover it deserves this Valentine's. Premium Business Website at special price. FREE Logo Design included.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-charcoal text-white">
        {children}
      </body>
    </html>
  );
}
