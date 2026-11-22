"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Bloq.module.scss";
import { ArticleWithUI } from "./portfolio";

import Link from "next/link";

import { useTranslations } from "next-intl";

import { useArticles } from "@/app/Hooks/useArticles";
import { useTags } from "@/app/Hooks/useTags";

export function BubbleArticles() {
  const t = useTranslations("Blog");

  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState<string[]>([]);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [tagSearch, setTagSearch] = useState("");

  const { data: tagsData } = useTags();
  const tags = tagsData ?? [];

  const filteredTags = tags.filter((tag: any) =>
    tag.name.toLowerCase().includes(tagSearch.toLowerCase())
  );

  const toggleTag = (tagName: string) => {
    setActiveTag((prev) =>
      prev.includes(tagName)
        ? prev.filter((tag) => tag !== tagName)
        : [...prev, tagName]
    );
  };

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(timeout);
  }, [search]);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useArticles(debouncedSearch, activeTag);

  const loaderRef = useRef<HTMLDivElement>(null);

  const articles: ArticleWithUI[] = (data?.pages ?? []).flatMap((page) =>
    page.data.map((article: ArticleWithUI) => ({ ...article }))
  );

  useEffect(() => {
    if (!hasNextPage) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !isFetchingNextPage) {
        fetchNextPage();
      }
    });

    if (loaderRef.current) observer.observe(loaderRef.current);

    return () => observer.disconnect();
  }, [hasNextPage, fetchNextPage, isFetchingNextPage]);

  return (
    <section className={styles.section}>
      <div className={styles.sectionContainer}>
        <div className={styles.header}>
          <div>
            <p className={styles.tagline}>{t("tagline")}</p>
            <h2 className={styles.title}>{t("title")}</h2>
          </div>

          <p className={styles.subtitle}>{t("subtitle")}</p>
        </div>

        <div className={styles.filters}>
          <input
            className={styles.searchInput}
            type="text"
            placeholder={t("searchPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className={styles.dropdownWrapper}>
            <button
              className={styles.dropdownTrigger}
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              {activeTag.length > 0
                ? t("tagsSelected", { count: activeTag.length })
                : t("filterByTag")}

              <span
                className={`${styles.arrow} ${
                  dropdownOpen ? styles.arrowUp : ""
                }`}
              >
                ▾
              </span>
            </button>

            {dropdownOpen && (
              <div className={styles.dropdownPanel}>
                <input
                  className={styles.tagSearchInput}
                  type="text"
                  placeholder={t("searchTag")}
                  value={tagSearch}
                  onChange={(e) => setTagSearch(e.target.value)}
                />

                <ul className={styles.tagList}>
                  <li
                    className={`${styles.tagItem} ${
                      activeTag.length === 0 ? styles.tagItemActive : ""
                    }`}
                    onClick={() => {
                      setActiveTag([]);
                      setDropdownOpen(false);
                    }}
                  >
                    {t("all")}
                  </li>

                  {filteredTags.map((tag: any) => (
                    <li
                      key={tag.id}
                      className={`${styles.tagItem} ${
                        activeTag.includes(tag.name)
                          ? styles.tagItemActive
                          : ""
                      }`}
                      onClick={() => toggleTag(tag.name)}
                    >
                      {tag.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className={styles.list}>
          {articles.map((article, index) => (
            <Link
              key={article.id}
              href={`/bloq/${article.slug}`}
              className={styles.row}
              prefetch={false}
            >
              <span className={styles.number}>
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className={styles.middle}>
                <span className={styles.category}>
                  {article.tags[0]?.name}
                </span>

                <h3 className={styles.articleTitle}>{article.title}</h3>

                <p className={styles.articleExcerpt}>
                  {article.shortDescription}
                </p>
              </div>

              <div className={styles.bar} />
            </Link>
          ))}
        </div>

        {hasNextPage && <div ref={loaderRef} className={styles.loader} />}

        {isFetchingNextPage && (
          <p className={styles.loading}>{t("loading")}</p>
        )}
      </div>
    </section>
  );
}