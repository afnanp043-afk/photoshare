import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PhotoShare",
  description: "Share and view photos in a beautiful gallery",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-[var(--background)]">
      <body>{children}</body>
    </html>
  );
}
