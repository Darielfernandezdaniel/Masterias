import Image from "next/image";
import { useTranslations } from "next-intl";
import styles from "./heroContent.module.scss";

export default function HeroContent() {
  const t = useTranslations("Hero");

  return (
    <div className={styles.content}>
      <Image
        src="/Gemini_Generated_Image_7slgws7slgws7slg-removebg-preview.webp"
        alt={t("logoAlt")}
        className={styles.logo}
        width={300}
        height={300}
        decoding="sync" 
        preload  
      />
      <span className={styles.available}>
        <div className={styles.pulsatingSphere}></div>
        {t("available")}
      </span>
      <h1 className={styles.mainTitle}>
        {t("titleLine1")} <br /> <span>{t("titleLine2")}</span>
      </h1>
      <h2 className={styles.subtitle}>{t("subtitle")}</h2>
    </div>
  );
}