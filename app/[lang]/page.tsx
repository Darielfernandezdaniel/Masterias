import type { Metadata } from "next";
import { SphereMenu } from "../dataSphere/dataSphere";
import { Footer } from "../footer/footer";
import ProblemSection from "../problemSolving/problemSection";
import SolutionSection from "../solutionSection/solutionSection";
import ServicesSection from "../BuildProject/ServicesSection";
import PartnershipSection from "../PartnershipSection/PartnershipSection";
import WhatsAppButton from "../Whatsapp/Whatsapp";
import HeroContent from "../Hero/HeroContent";
import dynamic from "next/dynamic";
import BytesCanvas from "../BytesCanvas/BytesCanvas";
import BytesClientCanvas from "../BytesCanvas/bytesClientCanvas";

const content = {
  es: {
    title: "Desarrollo Web Marca Blanca para Agencias | Masterias",
    description:
      "Desarrollo web white label para agencias de marketing. Tu agencia vende, yo desarrollo y entrego con tu marca. Hablemos de tu próximo proyecto.",
    locale: "es_ES",
  },
  en: {
    title: "White Label Web Development for Agencies | Masterias",
    description:
      "White label web development for marketing agencies. Your agency sells, I build and deliver under your brand. Let's talk about your next project.",
    locale: "en_US",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const l = locale === "en" ? "en" : "es";
  const c = content[l];
  const url = `https://masterias.com/${l}`;

  return {
    title: c.title,
    description: c.description,
    alternates: {
      canonical: url,
      languages: {
        es: "https://masterias.com/es",
        en: "https://masterias.com/en",
        "x-default": "https://masterias.com/es",
      },
    },
    openGraph: {
      title: c.title,
      description: c.description,
      url,
      siteName: "Masterias",
      type: "website",
      locale: c.locale,
      images: [
        {
          url: "https://masterias.com/MasteriasLogo.webp",
          width: 1200,
          height: 630,
          alt: "Logo de Masterias",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: c.title,
      description: c.description,
      images: ["https://masterias.com/MasteriasLogo.webp"],
    },
  };
}



export default function Home() {
  return (
    <>
      <main>
        <div className="heroWrapper">
          <BytesClientCanvas />
          <HeroContent />
        </div>
        <div className ="asd">
        <ProblemSection/>
        <SolutionSection/>
        <ServicesSection/>
        <PartnershipSection/>
        <SphereMenu/>
        <Footer />
        <WhatsAppButton/>
        </div>
      </main>
    </>
  );
}