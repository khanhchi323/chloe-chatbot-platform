import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Raise Chloe - Transparent Donation Platform",
  description: "Support Chloe with transparent, trackable donations. See every transaction and make a difference today!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body>
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}