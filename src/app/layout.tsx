import type { Metadata } from "next";
import { Playfair_Display, Noto_Serif_JP, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

const notoSerifJP = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-noto-serif-jp",
});

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-noto-sans-jp",
});

export const metadata: Metadata = {
  title: "Solo Dinner Decider",
  description: "今夜のご飯、静かに決めよう。30秒で夕食が決まる。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className={`${playfair.variable} ${notoSerifJP.variable} ${notoSansJP.variable} font-sans-jp`}>
        {children}
      </body>
    </html>
  );
}
