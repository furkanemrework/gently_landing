import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gently",
  description: "Personal letters and thoughtful outreach for B2B teams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" id="top">
      <body>{children}</body>
    </html>
  );
}
