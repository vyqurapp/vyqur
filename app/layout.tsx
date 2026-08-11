import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vyqur.com"),

  title: {
    default: "Vyqur | Strumenti intelligenti per la vita quotidiana",
    template: "%s | Vyqur",
  },

  description:
    "Calcolatori, simulatori e strumenti pratici per auto, finanza, lavoro, casa, salute, viaggi e documenti.",

  applicationName: "Vyqur",

  keywords: [
    "Vyqur",
    "calcolatori online",
    "simulatori online",
    "strumenti online",
    "calcolo stipendio",
    "calcolo mutuo",
    "calcolo finanziamento",
    "calcolo carburante",
    "strumenti finanza",
    "strumenti lavoro",
    "strumenti casa",
  ],

  authors: [{ name: "Vyqur" }],
  creator: "Vyqur",
  publisher: "Vyqur",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "/",
    siteName: "Vyqur",
    title: "Vyqur | Strumenti intelligenti per la vita quotidiana",
    description:
      "Calcolatori, simulatori e strumenti pratici per prendere decisioni migliori nella vita quotidiana.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Vyqur | Strumenti intelligenti per la vita quotidiana",
    description:
      "Calcolatori, simulatori e strumenti pratici per prendere decisioni migliori nella vita quotidiana.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />

        {children}

        <Footer />

        {/* Iubenda - consenso cookie */}
        <Script
          id="iubenda-consent"
          src="https://embeds.iubenda.com/widgets/13da8803-b248-4419-90db-d497124a1687.js"
          strategy="beforeInteractive"
        />

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-K1W6KP4YT7"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];

            function gtag() {
              dataLayer.push(arguments);
            }

            gtag('js', new Date());

            gtag('config', 'G-K1W6KP4YT7');
          `}
        </Script>

        {/* Google AdSense */}
        <Script
          id="google-adsense"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5410004225824171"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}