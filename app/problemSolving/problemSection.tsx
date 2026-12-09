import { useTranslations } from "next-intl";
import styles from "./problemSection.module.scss";

const icons = [
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </>,
  <>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </>,
  <>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </>,
];

export default function ProblemSection() {
  const t = useTranslations("ProblemSection");

  const problems = ["hiring", "costs", "opportunities"];

  return (
    <section className="section divider">
      <div className={`container ${styles.layout}`}>
        <div>
          <span className="eyebrow">{t("eyebrow")}</span>

          <h2 className={`sectionTitle ${styles.title}`}>
            {t("title")}
          </h2>

          <p className={styles.text}>
            {t("description")}
          </p>
        </div>

        <ul className={styles.list}>
          {problems.map((problem, index) => (
            <li key={problem} className={styles.item}>
              <span className={styles.number}>
                {`0${index + 1}`}
              </span>

              <div>
                <h3 className="cardTitle">
                  {t(`problems.${problem}.title`)}
                </h3>

                <p className="cardText">
                  {t(`problems.${problem}.description`)}
                </p>
              </div>

              <svg
                className={`icon ${styles.icon}`}
                width="20"
                height="20"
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
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}