/** Tipos reconstruidos a partir del uso observado en los componentes y respuestas API. */
export interface ArticleTag {
  id: string | number;
  name: string;
}

export interface Article {
  id: string | number;
  slug: string;
  title: string;
  shortDescription: string;
  content?: string;
  body?: string;
  tags: ArticleTag[];
  [key: string]: unknown;
}

export type ArticleWithUI = Article;
