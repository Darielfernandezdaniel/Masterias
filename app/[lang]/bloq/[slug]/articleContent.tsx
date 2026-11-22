"use client";

import { useEffect, useRef } from "react";
import "highlight.js/styles/vs2015.css";
import { Article } from "../portfolio";
import styles from "./articleContent.module.scss";

export function ArticleContent({ article }: { article: Article }) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const blocks = contentRef.current?.querySelectorAll("pre code");

    if (!blocks || blocks.length === 0) return;

    let cancelled = false;

    import("highlight.js/lib/core").then(async (mod) => {
      if (cancelled) return;

      const hljs = mod.default;

      const [javascript, typescript, python, java] = await Promise.all([
        import("highlight.js/lib/languages/javascript"),
        import("highlight.js/lib/languages/typescript"),
        import("highlight.js/lib/languages/python"),
        import("highlight.js/lib/languages/java"),
      ]);

      if (cancelled) return;

      hljs.registerLanguage("javascript", javascript.default);
      hljs.registerLanguage("typescript", typescript.default);
      hljs.registerLanguage("python", python.default);
      hljs.registerLanguage("java", java.default);

      blocks.forEach((block) => {
        hljs.highlightElement(block as HTMLElement);
      });
    });

    return () => {
      cancelled = true;
    };
  }, [article.content]);

  const formattedDate = article.createdAt
    ? new Date(article.createdAt as string).toLocaleDateString("es-ES", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <main className={styles.main}>
      <div className={styles.mainContainer}>
        <header className={styles.header}>
          <div className={styles.tags}>
            {article.tags.map((tag) => (
              <span key={tag.id} className={styles.tag}>
                {tag.name}
              </span>
            ))}
          </div>

          <h1 className={styles.title}>{article.title}</h1>

          <p className={styles.description}>{article.shortDescription}</p>

          <time className={styles.date}>
            {formattedDate}
          </time>
        </header>

        <div
          ref={contentRef}
          className={styles.content}
          dangerouslySetInnerHTML={{ __html: article.content ?? "" }}
        />
      </div>
    </main>
  );
}