import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portofolio | Neubrutalism",
  description: "Portofolio profesional dengan desain Neubrutalism",
};

import BackgroundGrid from "@/components/BackgroundGrid";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${spaceGrotesk.variable}`}>
      <body>
        <BackgroundGrid />
        {children}
      </body>
    </html>
  );
}
