import styles from "./PartnershipSection.module.scss";
import { useTranslations } from "next-intl";

const icons = [
  <>
    <path d="m11 17 2 2a1 1 0 1 0 3-3" />
    <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
    <path d="m21 3 1 11h-2" />
    <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
    <path d="M3 4h8" />
  </>,
  <>
    <path d="m18 16 4-4-4-4" />
    <path d="m6 8-4 4 4 4" />
    <path d="m14.5 4-5 16" />
  </>,
  <>
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  </>,
];

export default function PartnershipSection() {
  const t = useTranslations("PartnershipSection");

  const steps = ["relationship", "engineering", "brand"];

  return (
    <section className="section">
      <div className="container">
        <header className={styles.header}>
          <span className="eyebrow">{t("eyebrow")}</span>

          <h2 className={`sectionTitle ${styles.title}`}>
            {t("title")}
          </h2>
        </header>

        <ol className={styles.steps}>
          {steps.map((step, index) => {
            const highlight = index === 1;

            return (
              <li key={step} className={styles.step}>
                <div
                  className={`${styles.circle} ${
                    highlight ? styles.highlight : ""
                  }`}
                >
                  <svg
                    className="icon"
                    width="32"
                    height="32"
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
                </div>

                <span className={styles.label}>
                  {t(`steps.${step}.label`)}
                </span>

                <h3 className="cardTitle">
                  {t(`steps.${step}.title`)}
                </h3>

                <p className={`cardText ${styles.text}`}>
                  {t(`steps.${step}.description`)}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}