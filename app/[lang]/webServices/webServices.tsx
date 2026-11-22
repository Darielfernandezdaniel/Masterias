"use client";

import { useState } from "react";

import styles from "./webServices.module.scss";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { services } from "@/app/utils/services/ourServices";

export default function Services() {
  const t = useTranslations("Services");

  const [openItem, setOpenItem] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenItem((prev) => (prev === id ? null : id));
  };

  return (
    <div className={styles.webServiceContainer}>
      <div className={styles.serviceAreaContainer}>
        <h1 className={styles.services}>{t("title")}</h1>
        <h3 className={styles.slogan}>{t("slogan")}</h3>
        <p className={styles.genericText}>{t("description")}</p>
      </div>

      <section className={styles.servicesSection}>
        {Object.entries(services).map(([category, items]) => (
          <div key={category} className={styles.servicesCategory}>
            <h2 className={styles.categoryTitle}>
              {t(`categories.${category}`)}
            </h2>

            <div className={styles.accordion}>
              {items.map((service) => (
                <div key={service.id} className={styles.accordionItem}>
                  <button
                    type="button"
                    className={`${styles.accordionHeader} ${
                      openItem === service.id ? styles.open : ""
                    }`}
                    onClick={() => toggle(service.id)}
                    aria-expanded={openItem === service.id}
                  >
                    <div>
                      <span className={styles.serviceTitle}>
                        {t(`items.${service.id}.title`)}
                      </span>

                      <p className={styles.servicesDescription}>
                        {t(`items.${service.id}.description`)}
                      </p>
                    </div>

                    <span className={styles.accordionIcon}>
                      {openItem === service.id ? "−" : "+"}
                    </span>
                  </button>

                  <div
                    className={`${styles.accordionBody} ${
                      openItem === service.id ? styles.open : ""
                    }`}
                  >
                    <div className={styles.accordionInner}>
                      <p>{t(`items.${service.id}.description`)}</p>

                      <ul className={styles.servicePoints}>
                        {service.points.map((_, index) => (
                          <li key={index}>
                            <div className={styles.blueSphere} />
                            {t(`items.${service.id}.points.${index}`)}
                          </li>
                        ))}
                      </ul>

                      <Link
                        href={`/webServices/${service.id}`}
                        className={styles.ctaLink}
                        prefetch={false}
                      >
                        {t(`items.${service.id}.cta`)} →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}