import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "../portfolio";
import { ArticleContent } from "./articleContent";

export const revalidate = false;

async function getArticle(slug: string): Promise<Article | null> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/articles/${slug}`,
      { cache: "force-cache" }
    );

    if (!res.ok) return null;

    return await res.json();
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const l = locale === "en" ? "en" : "es";
  const article = await getArticle(slug);

  if (!article) {
    return { title: "Article not found | Masterias" };
  }

  const title = `${article.title} | Masterias Blog`;
  const url = `https://masterias.com/${l}/bloq/${slug}`;

  return {
    title,
    description: article.shortDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description: article.shortDescription,
      url,
      siteName: "Masterias",
      type: "article",
      locale: l === "en" ? "en_US" : "es_ES",
      images: [
        {
          url: "https://masterias.com/masteriasLogo.webp",
          width: 473,
          height: 474,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: article.shortDescription,
      images: ["https://masterias.com/masteriasLogo.webp"],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) return notFound();

  return <ArticleContent article={article} />;
}