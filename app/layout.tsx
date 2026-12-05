import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "بكيل فون | نظام إدارة المحل",
  description: "نظام إدارة المبيعات والصيانة والمخزون - بكيل فون",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
