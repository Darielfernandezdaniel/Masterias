import { useTranslations } from "next-intl";
import styles from "./solutionSection.module.scss";

const icons = [
  <>
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
    <line x1="2" x2="22" y1="2" y2="22" />
  </>,
  <>
    <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
    <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
    <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
  </>,
  <>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </>,
];

export default function SolutionSection() {
  const t = useTranslations("SolutionSection");

  const features = ["whiteLabel", "scalability", "confidentiality"];

  return (
    <section className="section divider">
      <div className="container">
        <span className="eyebrow">{t("eyebrow")}</span>

        <h2 className={`sectionTitle ${styles.title}`}>
          <span className={styles.line}>{t("title.first")}</span>
          <span className={`${styles.line} ${styles.accent}`}>
            {t("title.second")}
          </span>
        </h2>

        <p className={styles.subtitle}>{t("subtitle")}</p>

        <div className={styles.body}>
          <p className={styles.text}>{t("description")}</p>

          <ul className={styles.features}>
            {features.map((feature, index) => (
              <li key={feature} className={styles.feature}>
                <svg
                  className={`icon ${styles.icon}`}
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {icons[index]}
                </svg>

                <h3 className={styles.featureTitle}>
                  {t(`features.${feature}.title`)}
                </h3>

                <p className="cardText">
                  {t(`features.${feature}.description`)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}