import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 이미지 생성기",
  description: "Stability AI를 활용한 이미지 생성 웹앱",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
