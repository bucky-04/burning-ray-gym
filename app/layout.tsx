import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Burning Ray-Gym & Wellness | Premium Gym in Berhampore",
    template: "%s | Burning Ray-Gym & Wellness"
  },
  description:
    "Premium gym, fitness center and wellness studio in Berhampore, West Bengal for strength training, weight loss, personal coaching and lifestyle transformation.",
  keywords: [
    "Berhampore gym",
    "Fitness center in Berhampore",
    "Premium gym in Berhampore",
    "Wellness studio in Berhampore",
    "Burning Ray Gym",
    "Burnin Ray"
  ],
  openGraph: {
    title: "Burning Ray-Gym & Wellness",
    description: "Transform your body. Elevate your lifestyle at Berhampore's premium fitness studio.",
    url: "/",
    siteName: "Burning Ray-Gym & Wellness",
    images: [{ url: "/images/hero-gym.png", width: 1600, height: 1000 }],
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Burning Ray-Gym & Wellness",
    description: "Premium gym and wellness studio in Berhampore."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthClub",
    name: "Burning Ray-Gym & Wellness",
    image: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/images/hero-gym.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "50, Main, AC Rd, near Indraprastha More",
      addressLocality: "Berhampore",
      addressRegion: "West Bengal",
      postalCode: "742103",
      addressCountry: "IN"
    },
    telephone: ["+91 7602543422", "+91 9474318925"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "06:00",
        closes: "11:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "16:00",
        closes: "22:30"
      }
    ],
    sameAs: ["https://www.instagram.com/burnin_ray/"]
  };

  return (
    <html lang="en-IN">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <Navbar />
        {children}
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
