import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Japan 2027 — Familie Reis",
  description: "Reisschema Japan 23 april – 10 mei 2027",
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
