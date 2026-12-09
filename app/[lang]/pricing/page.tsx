import PricingHero from "@/app/pricingHero/PricingHero";
import ApiIntegrations from "@/app/pricingServiceArea/ApiIntegrations";
import CustomApps from "@/app/pricingServiceArea/CustomApps";
import HourPacks from "@/app/pricingServiceArea/HourPacks";
import OnlineStores from "@/app/pricingServiceArea/onlineStores";
import WordPressServices from "@/app/pricingServiceArea/wordpressPage";
import type { Metadata } from "next";
import CustomPackageArea from "@/app/pricingServiceArea/customPackagesArea";

const content = {
  es: {
    title: "Precios de Desarrollo Web White Label para Agencias | Masterias",
    description:
      "Descubre los precios de desarrollo web white label para agencias de marketing. Soluciones flexibles, desarrollo profesional y colaboración bajo tu marca.",
    locale: "es_ES",
  },
  en: {
    title: "White Label Web Development Pricing for Agencies | Masterias",
    description:
      "Explore white label web development pricing for marketing agencies. Flexible solutions, professional development and seamless collaboration under your brand.",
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

  const url = `https://masterias.com/${l}/pricing`;

  return {
    title: c.title,
    description: c.description,

    alternates: {
      canonical: url,
      languages: {
        es: "https://masterias.com/es/pricing",
        en: "https://masterias.com/en/pricing",
        "x-default": "https://masterias.com/es/pricing",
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
          alt: "Masterias - White Label Web Development",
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

export default function Pricing() {
  return (
    <main>
        <PricingHero/>
              <WordPressServices/>
              <OnlineStores />
              <ApiIntegrations />
              <CustomApps />
              <HourPacks />
              <CustomPackageArea/>
    </main>
  );
}