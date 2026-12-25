import type { Metadata } from "next";
import type { ReactNode } from "react";
import RootI18nProvider from "next-translate/AppDirI18nProvider";
import { Header, Footer } from "@/components/site";
import i18nConfig from "@/i18n.json";
import common from "@/locales/en/common.json";
import "./globals.css";

export function generateMetadata(): Metadata {
  return {
    title: common.metadata.title,
    description: common.metadata.description,
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <RootI18nProvider lang="en" namespaces={{ common }} config={i18nConfig}>
          <Header />
          <main>{children}</main>
          <Footer />
        </RootI18nProvider>
      </body>
    </html>
  );
}
