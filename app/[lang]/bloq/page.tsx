import { Metadata } from "next";
import { BubbleArticles } from "./Bloq";

const content = {
  es: {
    title: "Blog de Desarrollo Web y Software para Agencias | Masterias",
    description:
      "Descubre estrategias de desarrollo web, arquitectura de software, outsourcing tecnológico y soluciones White Label para agencias digitales y empresas.",
    locale: "es_ES",
  },
  en: {
    title: "Web Development & Software Engineering Blog | Masterias",
    description:
      "Explore web development, software architecture, technology outsourcing and white label solutions for digital agencies and businesses.",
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

  const url = `https://masterias.com/${l}/bloq`;

  return {
    title: c.title,

    description: c.description,

    alternates: {
      canonical: url,
      languages: {
        es: "https://masterias.com/es/bloq",
        en: "https://masterias.com/en/bloq",
        "x-default": "https://masterias.com/es/bloq",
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
          alt: "Masterias - Desarrollo Web, Software y Tecnología White Label",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: c.title,
      description: c.description,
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
}

export default function BlogPage() {
  return <BubbleArticles />;
}