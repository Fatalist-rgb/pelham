import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollFx from "@/components/ScrollFx";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--ff-serif",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--ff-sans",
  display: "swap",
});

const TITLE = "Pelham — Bespoke British Gunmakers & Country Attire";
const DESC =
  "Pelham is a heritage British gunmaker — bespoke guns, country tailoring and unforgettable sporting days, handcrafted since 1851. Gunrooms in London and Dallas.";

export const metadata: Metadata = {
  metadataBase: new URL("https://pelham-omega.vercel.app"),
  title: TITLE,
  description: DESC,
  applicationName: "Pelham",
  authors: [{ name: "Paliy" }],
  creator: "Paliy",
  keywords: [
    "bespoke gunmaker",
    "British shotguns",
    "country clothing",
    "sporting agency",
    "shooting grounds",
    "Pelham",
  ],
  openGraph: {
    title: TITLE,
    description: DESC,
    type: "website",
    siteName: "Pelham",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <body>
        <ScrollFx />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
