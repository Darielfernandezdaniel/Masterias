"use client";
import { useState } from "react";
import styles from "./faqAccordion.module.scss"

interface Faq {
  question: string;
  answer: string;
}

export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) =>
    setOpenIndex(openIndex === index ? null : index);

  return (
    <div className={styles.faqs}>
      {faqs.map((faq, index) => (
        <div key={index} className={styles.faqItem}>
          <button
            className={styles.faqHeader}
            onClick={() => toggle(index)}
          >
            {faq.question}
            <span className={styles.faqIcon}>
              {openIndex === index ? "−" : "+"}
            </span>
          </button>
          <div className={`${styles.faqBody} ${openIndex === index ? styles.open : ""}`}>
            <p className={styles.faqAnswer}>{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
}