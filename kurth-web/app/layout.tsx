import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { dentistSchema } from "@/lib/schema";
import { Header } from "@/components/layout/Header";
import { Footer, WhatsAppButton } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { ConsentProvider } from "@/lib/consent";
import { Analytics } from "@vercel/analytics/react";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Clínica Odontológica Kurth | Vitacura · 5,0★ en Google",
    template: `%s | Clínica Kurth`,
  },
  description:
    "Clínica odontológica en Vitacura con 10 especialidades y 13 especialistas. Más de 35 años cuidando a las familias de Vitacura. 5,0★ · 243 reseñas en Google.",
  openGraph: {
    title: "Clínica Odontológica Kurth | Vitacura",
    description:
      "10 especialidades, 13 especialistas y más de 35 años cuidando sonrisas en Vitacura.",
    type: "website",
    locale: "es_CL",
    url: site.url,
    siteName: site.name,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Clínica Odontológica Kurth" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

const jsonLd = dentistSchema();

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CL" className={`${fraunces.variable} ${hanken.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ConsentProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
          <CookieBanner />
        </ConsentProvider>
        <Analytics />
      </body>
    </html>
  );
}
