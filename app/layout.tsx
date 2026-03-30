import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { CAMPAIGN_OG_IMAGE } from "@/lib/campaign";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://majo-bts.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

const title = "Majo cumple el 10 de mayo | Entrada BTS";
const description =
  "Ayudemos a Majo a cumplir su sueño: ir al concierto de BTS. Aquí puedes aportar para su entrada.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: title,
    images: [
      {
        url: CAMPAIGN_OG_IMAGE,
        width: 1200,
        height: 800,
        alt: "Campaña Majo — concierto BTS",
      },
    ],
    locale: "es",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [CAMPAIGN_OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${inter.variable} font-body antialiased bg-campaign-void text-campaign-cream`}
      >
        {children}
      </body>
    </html>
  );
}
