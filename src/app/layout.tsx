import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Figtree, Fraunces } from "next/font/google";

import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-fraunces",
  axes: ["SOFT", "opsz"],
});

export const metadata: Metadata = {
  title: {
    default: "Operator | Greystones & Beyond",
    template: "%s | Greystones & Beyond Operator",
  },
  description:
    "Operator portal for publishing events, managing enquiries, and exporting contacts.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#3d432c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IE"
      className={`${figtree.variable} ${barlow.variable} ${fraunces.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
