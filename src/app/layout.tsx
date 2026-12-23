import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { COMPANY } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B1528",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ssautoindustries.in"),
  title: "SS Auto Industries | Tractor Parts Manufacturer in Ludhiana, Punjab",
  description:
    "SS Auto Industries is a precision tractor parts manufacturer in Industrial Area C, Dhandari Kalan, Ludhiana, Punjab. Supplying tractor components, engine parts, transmission parts, and agricultural machinery spares for OEMs, dealers, and distributors.",
  keywords: [
    "SS Auto Industries",
    "tractor parts manufacturer Ludhiana",
    "tractor parts Dhandari Kalan",
    "Industrial Area C Ludhiana tractor components",
    "agricultural machinery parts manufacturer Punjab",
    "tractor engine parts India",
    "tractor transmission parts supplier",
    "tractor spare parts manufacturer Ludhiana",
    "precision machining Ludhiana",
    "B2B tractor spares distributor",
  ],
  authors: [{ name: COMPANY.name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: COMPANY.name,
    title: "SS Auto Industries — Precision Tractor Parts. Trusted Engineering.",
    description:
      "Tractor parts manufacturing unit in Ludhiana, Punjab focused on precision machining, durability, and reliable B2B supply.",
    images: [
      {
        url: "/images/cnc-hero.jpg",
        width: 1800,
        height: 1200,
        alt: "Precision CNC machining at SS Auto Industries, Ludhiana",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SS Auto Industries | Tractor Parts Manufacturer in Ludhiana",
    description:
      "Precision tractor components, engine parts, transmission parts, and agricultural machinery spares manufactured in Ludhiana, Punjab.",
    images: ["/images/cnc-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  description:
    "Tractor parts manufacturer based in Industrial Area C, Dhandari Kalan, Ludhiana, Punjab, India.",
  telephone: COMPANY.phoneRaw,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Industrial Area C, Dhandari Kalan",
    addressLocality: "Ludhiana",
    addressRegion: "Punjab",
    postalCode: "141003",
    addressCountry: "IN",
  },
  areaServed: "IN",
  knowsAbout: [
    "Tractor Parts Manufacturing",
    "Engine Components",
    "Transmission Parts",
    "Agricultural Machinery Spares",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${barlow.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-white text-navy-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
