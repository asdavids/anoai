import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AnoAI – Aurora Shader",
  description: "Animated WebGL aurora shader background",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
