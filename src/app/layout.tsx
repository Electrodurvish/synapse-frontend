import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Synapse - Smart Notes App",
  description: "A modern note-taking application built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
