import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://chenxiaolong-maxgent.github.io/scopeguard/'),
  title: 'ScopeGuard — 3 分钟生成需求变更单',
  description: '把客户临时加需求变成可确认、可加价、可追责的中英双语结构变更单。',
  alternates: {
    canonical: 'https://chenxiaolong-maxgent.github.io/scopeguard/',
  },
  openGraph: {
    type: 'website',
    title: 'ScopeGuard — 别再免费加需求',
    description: '3 分钟生成需求变更单，写清新增范围、费用与工期影响。',
    url: 'https://chenxiaolong-maxgent.github.io/scopeguard/',
    images: [{ url: 'https://chenxiaolong-maxgent.github.io/scopeguard/og.png', width: 1200, height: 630, alt: 'ScopeGuard 需求变更单生成器' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ScopeGuard — 别再免费加需求',
    description: '3 分钟生成需求变更单，写清新增范围、费用与工期影响。',
    images: ['https://chenxiaolong-maxgent.github.io/scopeguard/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
