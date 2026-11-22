import { Metadata } from "next";
import Services from "./webServices";

export const metadata: Metadata = {
  title: "Technology Consulting Services in Madrid | Masterias",
  description:
    "Digital transformation, custom software development and strategic technology consulting for businesses in Madrid. Grow your business with expert support.",
  alternates: {
    canonical: "https://masterias.com/servicios",
  },
  openGraph: {
    title: "Technology Consulting Services in Madrid | Masterias",
    description:
      "Digital transformation, custom software development and strategic technology consulting for businesses in Madrid.",
    url: "https://masterias.com/servicios",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://masterias.com/masteriasLogo.png",
        width: 1250,
        height: 618,
        alt: "Technology Consulting Services in Madrid | Masterias",
      },
    ],
  },
};

export default function ServicesPage() {
  return (
    <main>
      <Services />
    </main>
  );
}