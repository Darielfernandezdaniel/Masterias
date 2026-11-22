import { getRequestConfig } from "next-intl/server";

const messages = {
  es: () => import("./es.json"),
  en: () => import("./en.json"),
};

export default getRequestConfig(async ({ requestLocale }) => {
  const requestedLocale = await requestLocale;

  const locale = requestedLocale === "en" ? "en" : "es";

  return {
    locale,
    messages: (await messages[locale]()).default,
  };
});