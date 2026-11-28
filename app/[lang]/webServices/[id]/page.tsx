import { notFound } from "next/navigation";
import Script from "next/script";
import type { Metadata } from "next";

import { getTranslations } from "next-intl/server";
import { services } from "@/app/utils/services/ourServices";

import SpecificService from "./specificService";

interface Props {
  params: Promise<{ lang: string; id: string }>;
}

const allServices = [...services.Frontend, ...services.Backend];

export async function generateStaticParams() {
  return allServices.map((service) => ({
    id: service.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, id } = await params;

  const service = allServices.find((item) => item.id === id);
  if (!service) return {};

  const t = await getTranslations({
    locale: lang,
    namespace: "Services",
  });

  const title = t(`items.${id}.title`);
  const description = t(`items.${id}.description`);

  const suffix =
    lang === "en"
      ? "in Madrid | Technology Consulting"
      : "en Madrid | Consultoría Tecnológica";

  const cleanTitle = `${title} ${suffix}`;

  return {
    title: cleanTitle,
    description,
    alternates: {
      canonical: `https://masterias.com/servicios/${id}`,
    },
    openGraph: {
      title: cleanTitle,
      description,
      url: `https://masterias.com/servicios/${id}`,
      type: "website",
      locale: lang === "en" ? "en_US" : "es_ES",
      images: [
        {
          url: "https://masterias.com/MasteriasLogo.webp",
          width: 1250,
          height: 618,
          alt: cleanTitle,
        },
      ],
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { lang, id } = await params;

  const service = allServices.find((item) => item.id === id);
  if (!service) notFound();

  const t = await getTranslations({
    locale: lang,
    namespace: "Services",
  });

  const faqs = t.raw(`items.${id}.faqs`) as {
    question: string;
    answer: string;
  }[];

  return (
    <>
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />

      <SpecificService service={service} />
    </>
  );
}