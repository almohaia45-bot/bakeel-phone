
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "بكيل فون | نظام الإدارة",
  description: "نظام إدارة محل وورشة بكيل فون",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        style={{
          margin: 0,
          fontFamily: "Arial, sans-serif",
          background: "#f5f7fb",
        }}
      >
        {children}
      </body>
    </html>
  );
}
