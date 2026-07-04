import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";
import FloatingButtons from "@/components/ui/FloatingButtons";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://overandout.org"),
  title: {
    default: "OverAndOut Organisation | Empowering Youth, Inspiring Change",
    template: "%s | ONO - OverAndOut Organisation",
  },
  description:
    "OverAndOut Organisation (ONO) is an 80G certified NGO empowering India's youth through education, health, environment, and community development programs across 40+ cities.",
  keywords: [
    "NGO",
    "OverAndOut Organisation",
    "ONO",
    "youth empowerment",
    "education",
    "volunteer",
    "donate",
    "India NGO",
    "social impact",
    "community development",
  ],
  authors: [{ name: "OverAndOut Organisation" }],
  creator: "OverAndOut Organisation",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://overandout.org",
    siteName: "OverAndOut Organisation",
    title: "OverAndOut Organisation | Empowering Youth, Inspiring Change",
    description:
      "Join 18,500+ volunteers across 40+ cities. Donate, volunteer, and make a difference with ONO.",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "OverAndOut Organisation" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "OverAndOut Organisation | Empowering Youth, Inspiring Change",
    description:
      "Join 18,500+ volunteers across 40+ cities. Donate, volunteer, and make a difference with ONO.",
    images: ["/images/og-image.jpg"],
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
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "NGO",
              name: "OverAndOut Organisation",
              alternateName: "ONO",
              url: "https://overandout.org",
              logo: "/images/ono-logo.png",
              description:
                "NGO empowering India's youth through education, health, environment, and community development.",
              foundingDate: "2020",
              address: {
                "@type": "PostalAddress",
                streetAddress: "123, Civil Lines, Near City Park",
                addressLocality: "Bahadurgarh",
                addressRegion: "Haryana",
                postalCode: "124507",
                addressCountry: "IN",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-817-892-4143",
                contactType: "customer service",
                email: "info@overandout.org",
              },
              sameAs: [
                "https://www.facebook.com/overandoutorg",
                "https://twitter.com/overandoutorg",
                "https://www.instagram.com/overandoutorg/",
                "https://www.linkedin.com/company/overandoutorg",
                "https://www.youtube.com/c/OverAndOutOrganisation",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-body bg-background text-text-primary">
        <ThemeProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <BackToTop />
          <FloatingButtons />
        </ThemeProvider>
      </body>
    </html>
  );
}
