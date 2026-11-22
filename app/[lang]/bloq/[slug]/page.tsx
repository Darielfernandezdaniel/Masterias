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
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    return { title: "Article not found | Masterias" };
  }

  const dynamicTitle = `${article.title} | Masterias Blog`;

  return {
    title: dynamicTitle,
    description: `${article.shortDescription} | Technology Consulting in Madrid`,
    alternates: {
      canonical: `https://masterias.com/bloq/${slug}`,
    },
    openGraph: {
      title: dynamicTitle,
      description: article.shortDescription,
      url: `https://masterias.com/bloq/${slug}`,
      type: "article",
      locale: "en_US",
      images: [
        {
          url: "https://masterias.com/masteriasLogo.webp",
          width: 473,
          height: 474,
          alt: article.title,
        },
      ],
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