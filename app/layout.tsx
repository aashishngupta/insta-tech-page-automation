import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aashishngupta.ai Content Studio",
  description: "Curate, rank, review, and publish premium AI education posts for Instagram.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
