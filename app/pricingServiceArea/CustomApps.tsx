import { useTranslations } from "next-intl";
import styles from "./serviceCard.module.scss";
import Link from "next/link";

const planKeys = ["mvp"] as const;

const formPlanKeys = {
  mvp: "customAppsMvp",
} as const;

export default function CustomApps() {
  const t = useTranslations("Pricing.apps");
  const common = useTranslations("Pricing.common");

  return (
    <section id="custom-apps" className={`section divider ${styles.customAppsSection}`}>
      <div className="container">
        <div className={styles.serviceHeading}>
          <div>
            <h2 className={styles.sectionTitle}>{t("title")}</h2>
            <p className={styles.cardText}>{t("subtitle")}</p>
          </div>
        </div>

        <div className={styles.serviceGrid}>
          {planKeys.map((key) => (
            <article className={styles.serviceCard} key={key}>
              <span className={styles.serviceTechnology}>{t("technology")}</span>

              <h3 className={styles.cardTitle}>{t(`plans.${key}.title`)}</h3>

              <h4 className={styles.servicePrice}>{t(`plans.${key}.price`)}</h4>

              <p className={styles.serviceDescription}>{common("description")}</p>

              <ul className={styles.serviceFeatures}>
                {(t.raw(`plans.${key}.features`) as string[]).map((feature) => (
                  <li key={feature}>
                    <span className={styles.checkIcon}>✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.serviceFooter}>
                <strong>{t(`plans.${key}.delivery`)}</strong>
                <p>{t(`plans.${key}.note`)}</p>
              </div>

              <div className={styles.serviceActions}>
                <Link
                  href={{ pathname: "/contactForm", query: { plan: formPlanKeys[key] } }}
                  className={styles.servicePrimaryButton}
                >
                  {common("startPartnership")} <span>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}