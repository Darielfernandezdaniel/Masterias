import Link from "next/link";
import styles from "./PricingHero.module.scss";

const links = [
  { label: "Websites", href: "#websites" },
  { label: "Online stores", href: "#online-stores" },
  { label: "Custom apps & MVPs", href: "#custom-apps" },
  { label: "Hour Package", href: "#hour-package" },
  { label: "Custom package", href: "#custom-package" },
  {label: "Api Integration", href: "#api-integration"}
];

export default function PricingHero() {
  return (
    <section className={`divider ${styles.hero}`}>
      <div className="container">
        <span className="eyebrow">WHITE-LABEL TECHNOLOGY PACKAGES</span>
        <h1 className={`sectionTitle ${styles.title}`}>Masterias Pricing</h1>
        <p className={styles.text}>
          A website, an online store or a custom product. Find the right
          starting point for your next project — delivered under your brand.
        </p>

        <p className={styles.badge}>
          <svg
            className="icon"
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
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          Confidential · White-label · Scalable
        </p>

        <nav className={styles.nav} aria-label="Pricing packages">
          {links.map(({ label, href }) => (
            <Link key={label} href={href} className={styles.link}>
              {label}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}