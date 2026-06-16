import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "梗工厂",
  description: "把一句生活梗，变成可执行的短视频方案。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
