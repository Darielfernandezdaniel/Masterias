import { useTranslations } from "next-intl";
import "./customPackageArea.scss";
import Link from "next/link";

const customPlanKey = "customPackage";

export default function CustomPackageArea() {
  const t = useTranslations("CustomPackageArea");

  return (
    <section id="custom-package" className="customPackageSection">
      <div className="customPackageContainer">

        {/* Columna izquierda */}
        <div className="customPackageLeft">
          <span className="customPackageLabel">
            {t("label")}
          </span>

          <h2 className="customPackageTitle">
            {t("title")}
          </h2>

          <p className="customPackageDescription">
            {t("description")}
          </p>
        </div>

        {/* Columna derecha */}
        <div className="customPackageRight">
          <h3 className="customPackagePrice">
            {t("price")}
          </h3>

          <p className="customPackageNote">
            {t("priceNote")}
          </p>

          <p className="customPackageDetails">
            {t("details")}
          </p>

          <div className="customPackageActions">
            <Link
              href={{ pathname: "/contactForm", query: { plan: customPlanKey } }}
              className="customPackagePrimaryButton"
            >
              {t("primaryButton")}
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}