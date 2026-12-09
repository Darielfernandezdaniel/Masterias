import { useTranslations } from "next-intl";
import styles from "./serviceCard.module.scss";
import Link from "next/link";

const planKeys = ["backend"] as const;

// Clave de la tarjeta -> clave del plan en el formulario (planGroups de ContactForm)
const formPlanKeys = {
  backend: "apiBackend",
} as const;

export default function ApiIntegrations() {
  const t = useTranslations("Pricing.api");
  const common = useTranslations("Pricing.common");

  return (
    <section id="api-integration" className={`section divider ${styles.serviceSection}`}>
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
                    {feature}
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