import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ALMI Limp - Higienização e Impermeabilização de Estofados",
  description:
    "Especialistas em higienização de sofás, colchões, cadeiras e estofados automotivos. Atendemos Barueri e região desde 2019. Solicite seu orçamento!",
  generator: "v0.app",
  icons: {
    icon: "/faviconAlmi.ico",
    apple: "/faviconAlmi.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
