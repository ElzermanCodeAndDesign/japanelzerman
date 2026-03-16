import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Japan 2026 — Familie Reis",
  description: "Reisschema Japan 20 april – 4 mei 2026",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="font-sans antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
