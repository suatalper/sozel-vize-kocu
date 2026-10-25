import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/dm-sans";
import "./globals.css";
export const metadata: Metadata = {
  title: "Sözel | Vize çalışma alanın",
  description:
    "Mühendislik Ekonomisi ve Yönetim ve Organizasyon için kaynaklı konu anlatımları, açıklamalı sorular ve tekrar.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
