import type { Metadata } from "next";
import "./globals.css";
import { STUDIO } from "@/lib/constants";
import { AuthProvider } from "@/components/lead/AuthProvider";
import { LeadGateModal } from "@/components/lead/LeadGateModal";
import { LenisProvider } from "@/components/motion/LenisProvider";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { IntroSequence } from "@/components/motion/IntroSequence";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

export const metadata: Metadata = {
  metadataBase: new URL(STUDIO.siteUrl),
  title: {
    default: "Emphasis Interior | Luxury Interior Designer in Patna, Bihar",
    template: "%s | Emphasis Interior Patna",
  },
  description:
    "Emphasis Interior is a premium interior design studio in Patna, Bihar crafting residential interiors, modular kitchens, bedrooms, and commercial workspaces.",
  keywords: [
    "interior designer in Patna",
    "luxury interior design Patna",
    "modular kitchen Patna",
    "residential interior designer Bihar",
    "commercial interior design Patna",
  ],
  openGraph: {
    title: "Emphasis Interior | Interior Design Studio in Patna",
    description: "Spaces that inspire. Designs that last. Crafted in Patna, Bihar.",
    type: "website",
    locale: "en_IN",
    siteName: STUDIO.name,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "InteriorDesignBusiness",
    name: STUDIO.name,
    description:
      "Premium residential and commercial interior design studio in Patna, Bihar.",
    url: STUDIO.siteUrl,
    telephone: STUDIO.phone,
    email: STUDIO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: STUDIO.address,
      addressLocality: "Patna",
      addressRegion: "Bihar",
      addressCountry: "IN",
    },
    areaServed: "Patna, Bihar",
  };

  return (
    <html lang="en">
      <body className="font-sans bg-charcoal text-ivory antialiased overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <AuthProvider>
          <LenisProvider>
            <IntroSequence />
            <CustomCursor />
            <Header />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <WhatsAppButton />
            <LeadGateModal />
          </LenisProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
