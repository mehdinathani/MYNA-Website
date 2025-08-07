import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css"; // This import is CRUCIAL

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MYNA",
  description: "Stop the chaos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* We are forcing dark mode for the whole site here */}
      <body className={`${inter.className} dark`}>
        {children}
      </body>
    </html>
  );
}