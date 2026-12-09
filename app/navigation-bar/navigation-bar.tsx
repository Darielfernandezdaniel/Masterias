"use client";

import { useState } from "react";
import styles from "./navigation-bar.module.scss";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useTranslations, useLocale } from "next-intl";

export default function Navbar() {
    const [mobileNavbar, setMobileNavbar] = useState(false);

    const t = useTranslations("Navbar");
    const locale = useLocale() as "es" | "en";
    const pathname = usePathname();
    const router = useRouter();

    const changeLanguage = () => {
        const newLocale = locale === "es" ? "en" : "es";

        setMobileNavbar(false);

        router.replace(pathname, {
            locale: newLocale,
        });
    };

    return (
        <>
            <nav className={styles.NavigationBar}>
                <img
                    className={styles.logo}
                    src="/Gemini_Generated_Image_mgmtv5mgmtv5mgmt-removebg-preview.webp"
                    fetchPriority="high"
                    decoding="sync"
                    alt="Masterias Logo"
                />

                <div className={styles.buttonContainer}>
                    <Link href="/" className={styles.navButton} prefetch={false}>
                        {t("home")}
                    </Link>

                    <Link href="/webServices" className={styles.navButton} prefetch={false}>
                        {t("services")}
                    </Link>

                    <Link href="/pricing" className={styles.navButton} prefetch={false}>
                        {t("pricing")}
                    </Link>

                    <Link href="/bloq" className={styles.navButton} prefetch={false}>
                        {t("blog")}
                    </Link>

                    <Link
                        href="/contactForm"
                        className={`${styles.navButton} ${styles.contact}`}
                        prefetch={false}
                    >
                        {t("contact")}
                    </Link>

                    <button
                        type="button"
                        onClick={changeLanguage}
                        className={`${styles.navButton} ${styles.contact}`}
                        aria-label="Change language"
                    >
                        {locale === "es" ? "EN" : "ES"}
                    </button>
                </div>

                <div
                    className={`${styles.mobileView} ${
                        mobileNavbar ? styles.mobileViewOpen : ""
                    }`}
                >
                    <Link
                        href="/"
                        className={styles.navButton}
                        prefetch={false}
                        onClick={() => setMobileNavbar(false)}
                    >
                        {t("home")}
                    </Link>

                    <Link
                        href="/webServices"
                        className={styles.navButton}
                        prefetch={false}
                        onClick={() => setMobileNavbar(false)}
                    >
                        {t("services")}
                    </Link>
                    <Link
                        href="/pricing"
                        className={styles.navButton}
                        prefetch={false}
                        onClick={() => setMobileNavbar(false)}
                    >
                        {t("pricing")}
                    </Link>

                    <Link
                        href="/bloq"
                        className={styles.navButton}
                        prefetch={false}
                        onClick={() => setMobileNavbar(false)}
                    >
                        {t("blog")}
                    </Link>

                    <Link
                        href="/contactForm"
                        className={`${styles.navButton} ${styles.contact}`}
                        prefetch={false}
                        onClick={() => setMobileNavbar(false)}
                    >
                        {t("contact")}
                    </Link>

                    <button
                        type="button"
                        onClick={changeLanguage}
                        className={styles.languageButton}
                        aria-label="Change language"
                    >
                        {locale === "es" ? "EN" : "ES"}
                    </button>
                </div>

                <button
                    type="button"
                    aria-label={t("openMenu")}
                    className={styles.hamburger}
                    onClick={() => setMobileNavbar(!mobileNavbar)}
                >
                    <div className={styles.line} />
                    <div className={styles.line} />
                    <div className={styles.line} />
                </button>
            </nav>

            {mobileNavbar && (
                <div
                    className={styles.backdrop}
                    onClick={() => setMobileNavbar(false)}
                />
            )}
        </>
    );
}