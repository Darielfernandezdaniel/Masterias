import type { Metadata } from "next";
import Navbar from "../navigation-bar/navigation-bar";
import { BytesBackground } from "../bytesBackground/bytesBackground";
import { SphereMenu } from "../dataSphere/dataSphere";
import { Footer } from "../footer/footer";

export const metadata: Metadata = {
  title: "Diseño y Desarrollo Web Profesional | Masterias",
  description:
    "Ayudo a empresas y emprendedores a vender más mediante páginas web rápidas, modernas y optimizadas para Google. Pide tu presupuesto hoy.",
  keywords: [
    "diseño web profesional",
    "crear página web negocio",
    "desarrollador web freelance",
    "diseño páginas web en Madrid",
    "conseguir clientes web",
  ],
  openGraph: {
    title: "Diseño y Desarrollo Web Profesional | Masterias",
    description:
      "Transformo tu idea en una web que atrae clientes y genera ventas. Mira mis trabajos.",
    url: "https://masterias.com",
    siteName: "Masterias",
    type: "website",
    images: [
      {
        url: "https://masterias.com/masteriasLogo.png",
        width: 1200,
        height: 630,
        alt: "Logo de Masterias - Diseño y Desarrollo Web",
      },
    ],
  },
};

export default function Home() {
  return (
    <>
      <main>
        <BytesBackground />
        <SphereMenu />
        <Footer />
      </main>
    </>
  );
}