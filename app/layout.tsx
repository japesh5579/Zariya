import type { Metadata } from "next";
import { Caveat, Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
});

const hand = Caveat({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-hand",
});

export const metadata: Metadata = {
  title: "Zariya — Influencer Marketing Studio",
  description:
    "Zariya is a creator-led influencer marketing studio. We match brands with the creators their audience already trusts.",
  openGraph: {
    title: "Zariya — Influencer Marketing Studio",
    description: "A creator-led influencer marketing studio.",
    images: ["/img/hero.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${hand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
