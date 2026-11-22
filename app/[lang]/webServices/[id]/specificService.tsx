import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import styles from "./specificService.module.scss";
import FaqAccordion from "@/app/FAQs/faqAccordion";
import { Service } from "@/app/utils/types/types";
import Image from "next/image";

type Factor = { title: string; description: string };
type Faq = { question: string; answer: string };

export default async function SpecificService({ service }: { service: Service }) {
  const t = await getTranslations("SpecificService");
  const ts = await getTranslations("Services");

  const key = `items.${service.id}`;
  const factors = ts.raw(`${key}.factors`) as Factor[];
  const benefits = ts.raw(`${key}.benefits`) as string[];
  const useCases = ts.raw(`${key}.useCases`) as string[];
  const faqs = ts.raw(`${key}.faqs`) as Faq[];

  return (
    <>
      <Link href="/contactForm" className={styles.floatingCta}>
        {ts(`${key}.cta`)} →
      </Link>
      <main className={styles.container}>
        <section className={styles.hero}>
          <p className={styles.tag}>{service.tag}</p>
          <h1 className={styles.heroQuestion}>{ts(`${key}.heroQuestion`)}</h1>
        </section>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t("whyItMatters")}</h2>
          <p className={styles.sectionText}>{ts(`${key}.whyItMatters`)}</p>
        </section>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t("considerations")}</h2>
          <div className={styles.factors}>
            {factors.map((factor, index) => (
              <div key={index} className={styles.factorCard}>
                <h3 className={styles.factorTitle}>{factor.title}</h3>
                <p className={styles.factorText}>{factor.description}</p>
              </div>
            ))}
          </div>
        </section>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t("howCanHelp")}</h2>
          <ul className={styles.benefits}>
            {benefits.map((benefit, index) => (
              <li key={index} className={styles.benefitItem}>
                <span className={styles.blueSphere}></span>
                {benefit}
              </li>
            ))}
          </ul>
        </section>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t("useCases")}</h2>
          <div className={styles.useCases}>
            {useCases.map((useCase, index) => (
              <div key={index} className={styles.useCaseItem}>
                <Image
                  className={styles.icono}
                  src="/MasteriasLogo.webp"
                  alt="Masterias Logo"
                  width={24}
                  height={24}
                />
                {useCase}
              </div>
            ))}
          </div>
        </section>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t("faq")}</h2>
          <FaqAccordion faqs={faqs} />
        </section>
      </main>
    </>
  );
}