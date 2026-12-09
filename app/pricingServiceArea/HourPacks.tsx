import { useTranslations } from "next-intl";
import styles from "./serviceCard.module.scss";
import Link from "next/link";

const packKeys = ["micro", "base", "pro", "agency"] as const;

const formPackKeys = {
  micro: "hoursMicro",
  base: "hoursBase",
  pro: "hoursPro",
  agency: "hoursAgency",
} as const;

export default function HourPacks() {
  const t = useTranslations("Pricing.hours");

  return (
    <section id="hour-package" className={`section divider ${styles.serviceSection}`}>
      <div className="container">
        <div className={styles.serviceHeading}>
          <div>
            <h2 className={styles.sectionTitle}>{t("title")}</h2>

            <p className={styles.cardText}>{t("subtitle")}</p>
          </div>
        </div>

        <div className={styles.serviceGrid}>
          {packKeys.map((key) => (
            <article className={styles.serviceCard} key={key}>
              <span className={styles.serviceTechnology}>{t("technology")}</span>

              <h3 className={styles.cardTitle}>{t(`packs.${key}.name`)}</h3>

              <div className={styles.servicePrice}>{t(`packs.${key}.total`)}</div>

              <p className={styles.serviceDescription}>{t("priceNote")}</p>

              <ul className={styles.serviceFeatures}>
                <li>
                  <span className={styles.checkIcon}>✓</span>
                  <span>
                    {t("hoursLabel")} <strong>{t(`packs.${key}.hours`)}</strong>
                  </span>
                </li>

                <li>
                  <span className={styles.checkIcon}>✓</span>
                  <span>
                    {t("rateLabel")} <strong>{t(`packs.${key}.rate`)}</strong>
                  </span>
                </li>

                <li>
                  <span className={styles.checkIcon}>✓</span>
                  <span>
                    {t("validityLabel")} <strong>{t(`packs.${key}.validity`)}</strong>
                  </span>
                </li>
              </ul>

              <div className={styles.serviceFooter}>
                <p>{t("footer")}</p>

                <div className={styles.serviceActions}>
                  <Link
                    href={{ pathname: "/contactForm", query: { plan: formPackKeys[key] } }}
                    className={styles.servicePrimaryButton}
                  >
                    {t("cta")} <span>→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.serviceConditions}>
          <h3 className={styles.cardTitle}>{t("conditionsTitle")}</h3>
          <ul>
            {t("conditions")
              .split("\n")
              .map((condition, index) => (
                <li key={index}>{condition.replace(/^- /, "")}</li>
              ))}
          </ul>
        </div>
      </div>
    </section>
  );
}