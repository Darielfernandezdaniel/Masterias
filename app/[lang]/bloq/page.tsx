import { Metadata } from "next";
import { BubbleArticles } from "./Bloq";


const content = {
  es: {
    title: "Bitácora | Notas Técnicas y Ensayos de Desarrollo - Masterias",
    description:
      "Explora artículos recientes, notas técnicas y aprendizajes sobre desarrollo de software y tecnología desde la trinchera en Masterias.",
    ogDescription:
      "Explora artículos recientes, notas técnicas y aprendizajes sobre desarrollo de software y tecnología.",
    keywords: ["desarrollo web", "programación", "notas técnicas", "ensayos de tecnología", "blog de software", "Masterias"],
    locale: "es_ES",
  },
  en: {
    title: "Logbook | Technical Notes and Development Essays - Masterias",
    description:
      "Explore recent articles, technical notes and lessons on software development and technology from the trenches at Masterias.",
    ogDescription:
      "Explore recent articles, technical notes and lessons on software development and technology.",
    keywords: ["web development", "programming", "technical notes", "technology essays", "software blog", "Masterias"],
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
    keywords: [...c.keywords],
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
      description: c.ogDescription,
      url,
      siteName: "Masterias",
      type: "website",
      locale: c.locale,
      images: [
        {
          url: "https://masterias.com/masteriasLogo.png",
          width: 1250,
          height: 618,
          alt: "Logo de Masterias",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: c.title,
      description: c.ogDescription,
      images: ["https://masterias.com/masteriasLogo.png"],
    },
  };
}

export default function BlogPage() {
  return <BubbleArticles />;
}