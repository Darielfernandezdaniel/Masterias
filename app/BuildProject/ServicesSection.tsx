import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import styles from "./ServicesSection.module.scss";

const services = [
  {
    key: "web",
    number: "01",
    variant: "featured",
    icon: (
      <>
        <path d="m18 16 4-4-4-4" />
        <path d="m6 8-4 4 4 4" />
        <path d="m14.5 4-5 16" />
      </>
    ),
  },
  {
    key: "mobile",
    number: "02",
    icon: (
      <>
        <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
        <path d="M12 18h.01" />
      </>
    ),
  },
  {
    key: "ecommerce",
    number: "03",
    icon: (
      <>
        <circle cx="8" cy="21" r="1" />
        <circle cx="19" cy="21" r="1" />
        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
      </>
    ),
  },
  {
    key: "ai",
    number: "04",
    icon: (
      <>
        <path d="M12 8V4H8" />
        <rect width="16" height="12" x="4" y="8" rx="2" />
        <path d="M2 14h2" />
        <path d="M20 14h2" />
        <path d="M15 13v2" />
        <path d="M9 13v2" />
      </>
    ),
  },
  {
    key: "integrations",
    number: "05",
    icon: (
      <>
        <rect width="8" height="8" x="3" y="3" rx="2" />
        <path d="M7 11v4a2 2 0 0 0 2 2h4" />
        <rect width="8" height="8" x="13" y="13" rx="2" />
      </>
    ),
  },
  {
    key: "cloud",
    number: "06",
    variant: "wide",
    icon: <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />,
  },
] as const;

type IconProps = {
  size: number;
  className?: string;
  children: ReactNode;
};

function Icon({ size, className, children }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export default function ServicesSection() {
  const t = useTranslations("ServicesSection");

  return (
    <section className="section divider">
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className="eyebrow">{t("eyebrow")}</span>
            <h2 className="sectionTitle">{t("title")}</h2>
          </div>
          <Icon size={44} className={`icon ${styles.headerIcon}`}>
            {services[0].icon}
          </Icon>
        </div>

        <ul className={styles.grid}>
          {services.map((service) => {
            const variant = "variant" in service ? service.variant : undefined;
            const isFeatured = variant === "featured";

            return (
              <li
                key={service.number}
                className={[styles.card, variant && styles[variant]]
                  .filter(Boolean)
                  .join(" ")}
              >
                <div className={styles.top}>
                  <Icon size={isFeatured ? 40 : 24} className="icon">
                    {service.icon}
                  </Icon>
                  <span className={styles.number}>{service.number}</span>
                </div>

                <div className={styles.content}>
                  <h3 className={`cardTitle ${styles.title}`}>
                    {t(`items.${service.key}.title`)}
                  </h3>
                  <p className="cardText">
                    {t(`items.${service.key}.description`)}
                  </p>
                </div>

                {isFeatured && (
                  <div className={styles.code} aria-hidden="true">
                    <span>&lt;platform&gt;</span>
                    <span className={styles.indent}>{t("code.vision")}</span>
                    <span className={styles.indent}>{t("code.engineering")}</span>
                    <span>&lt;/platform&gt;</span>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}