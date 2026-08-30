import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '大原凪紗 — NAGISA OHARA / Portfolio',
  description: '大原凪紗のモデル・女優としての歩みと、これからの表現を紹介するポートフォリオ。',
  openGraph: {
    title: '大原凪紗 — NAGISA OHARA / Portfolio',
    description: '静かな意志を、ちゃんと遠くへ。',
    images: ['/nagisa-ray-portrait.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: '大原凪紗 — NAGISA OHARA / Portfolio',
    description: '静かな意志を、ちゃんと遠くへ。',
    images: ['/nagisa-ray-portrait.webp'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
