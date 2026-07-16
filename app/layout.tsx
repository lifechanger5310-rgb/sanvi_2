import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sanvi Frames — Model Showcase",
  description: "3D character and asset showcase for Sanvi Frames.",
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
