import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Use Inter for that modern look
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Secure Voting Platform",
  description: "Live, secure, and transparent voting application.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} antialiased bg-zinc-50 dark:bg-black selection:bg-blue-500/30 selection:text-blue-600 dark:selection:text-blue-400 min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
