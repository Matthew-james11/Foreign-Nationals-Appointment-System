import type { Metadata } from "next";
import { Nunito } from "next/font/google";

import "@/app/globals.css";

const roundedFont = Nunito({
  subsets: ["latin"],
  variable: "--font-rounded",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Oh!MeaL Hongdae",
  description: "Global restaurant website for Oh!MeaL Hongdae.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={roundedFont.variable}>{children}</body>
    </html>
  );
}
