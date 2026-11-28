import { Metadata } from "next";
import Services from "./webServices";

export const metadata: Metadata = {
  title: "White Label Technology Partner & Software Development | Masterias",

  description:
    "Masterias is your white label technology partner. We deliver custom software development, web development and digital transformation services for agencies and businesses.",

  alternates: {
    canonical: "https://masterias.com/servicios",
  },

  openGraph: {
    title: "White Label Technology Partner | Masterias",
    description:
      "Expand your agency's capabilities with Masterias. White label software development, web solutions and technology services delivered under your brand.",
    url: "https://masterias.com/servicios",
    siteName: "Masterias",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://masterias.com/MasteriasLogo.webp",
        width: 1250,
        height: 618,
        alt: "Masterias - White Label Technology Partner",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "White Label Technology Partner | Masterias",
    description:
      "White label software development and technology solutions for agencies and businesses.",
    images: ["https://masterias.com/MasteriasLogo.webp"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function ServicesPage() {
  return (
    <main>
      <Services />
    </main>
  );
}