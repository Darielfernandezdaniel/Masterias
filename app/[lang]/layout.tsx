import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Navbar from "../navigation-bar/navigation-bar";
import { QueryProvider } from "../query-provider";
import WhatsAppButton from "../Whatsapp/Whatsapp";

type Props = {
    children: React.ReactNode;
    params: Promise<{ lang: string }>;
};

export function generateStaticParams() {
    return routing.locales.map((lang) => ({ lang }));
}

export default async function LangLayout({
    children,
    params,
}: Props) {
    const { lang } = await params;

    if (!routing.locales.includes(lang as "es" | "en")) {
        notFound();
    }

    const messages = await getMessages();

    return (
        <html lang={lang}>
            <body>
                <NextIntlClientProvider messages={messages}>
                    <QueryProvider>
                        <Navbar />
                        {children}
                        <WhatsAppButton/>
                    </QueryProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}