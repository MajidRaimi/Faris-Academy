import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["arabic", "latin"],
  variable: "--font-ibm-plex-sans-arabic",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Faris Academy - Master AI & Machine Learning | Coming Soon",
  description: "Join Faris Academy to master AI & Machine Learning through hands-on projects. Learn Computer Vision, Large Language Models, Audio Generation, and End-to-End ML Systems from an experienced ML Engineer. Coming Soon!",
  keywords: ["AI", "Machine Learning", "Computer Vision", "LLMs", "Large Language Models", "Audio Generation", "ML Systems", "AI Course", "Machine Learning Course", "Faris Hijazi", "AI Education"],
  authors: [{ name: "Faris Hijazi", url: "https://fhijazi.com" }],
  creator: "Faris Hijazi",
  openGraph: {
    title: "Faris Academy - Master AI & Machine Learning | Coming Soon",
    description: "Join Faris Academy to master AI & Machine Learning through hands-on projects. Learn Computer Vision, LLMs, Audio Generation, and End-to-End ML Systems.",
    url: "https://academy.fhijazi.com",
    siteName: "Faris Academy",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Faris Academy - Master AI & Machine Learning",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Faris Academy - Master AI & Machine Learning | Coming Soon",
    description: "Join Faris Academy to master AI & Machine Learning through hands-on projects. Learn Computer Vision, LLMs, Audio Generation, and End-to-End ML Systems.",
    creator: "@FarisHijazi",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  alternates: {
    canonical: "https://academy.fhijazi.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${ibmPlexSansArabic.variable} ${ibmPlexSansArabic.className} antialiased`}
        style={{ fontFamily: 'var(--font-ibm-plex-sans-arabic), -apple-system, BlinkMacSystemFont, sans-serif' }}
      >
        {children}
      </body>
    </html>
  );
}
