import { Be_Vietnam_Pro, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import TrackingScripts from '@/components/landing/TrackingScripts';
import FloatingContactDock from '@/components/landing/FloatingContactDock';
import { getSite } from '@/lib/store';

const fontDisplay = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const fontSans = Inter({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const fontMono = JetBrains_Mono({
  subsets: ['vietnamese', 'latin'],
  weight: ['500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export async function generateMetadata() {
  const site = await getSite();
  const favicon = site.faviconUrl || '/brand/favicon.png';
  const v = site.updatedAt || '1';
  const faviconWithVersion = `${favicon}?v=${v}`;
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://giasutinhoc24h.com').replace(/\/+$/, '');
  const title = `${site.brandName || 'GiaSuTinHoc24h'} | Học & Luyện thi Tin học cho Học sinh, Người đi làm & Học Online`;
  const description =
    site.heroSubtitle ||
    'Nền tảng học và luyện thi Tin học trực tuyến: Lớp 1–12 chuẩn SGK Kết nối tri thức, Tin học văn phòng cho Người đi làm, luyện thi MOS, IC3 và chứng chỉ Quốc tế.';
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    openGraph: {
      type: 'website',
      locale: 'vi_VN',
      url: siteUrl,
      siteName: site.brandName || 'GiaSuTinHoc24h',
      title,
      description,
      images: [
        {
          url: '/brand/og-giasutinhoc24h.png',
          width: 1200,
          height: 630,
          alt: `${site.brandName || 'GiaSuTinHoc24h'} — Tự học Tin học & Luyện thi MOS`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/brand/og-giasutinhoc24h.png'],
    },
    icons: {
      icon: [
        { url: faviconWithVersion },
        { url: `/favicon.png?v=${v}` },
        { url: `/favicon.ico?v=${v}` },
      ],
      shortcut: faviconWithVersion,
      apple: faviconWithVersion,
    },
  };
}

export default async function RootLayout({ children }) {
  const site = await getSite();
  const favicon = site.faviconUrl || '/brand/favicon.png';
  const v = site.updatedAt || '1';
  const faviconWithVersion = `${favicon}?v=${v}`;

  return (
    <html
      lang="vi"
      className={`${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable}`}
    >
      <head>
        <link rel="icon" href={faviconWithVersion} />
        <link rel="shortcut icon" href={faviconWithVersion} />
        <link rel="apple-touch-icon" href={faviconWithVersion} />
      </head>
      <body className="bg-white text-[#0A0F1C] font-sans antialiased selection:bg-[#FECACA] selection:text-[#7F1D1D]">
        {children}
        <FloatingContactDock
          hotline={site.hotline}
          zaloUrl={site.zaloUrl}
          messengerUrl={site.messengerUrl}
          facebookUrl={site.facebookUrl}
        />
        <TrackingScripts lmsUrl={site.lmsUrl} />
      </body>
    </html>
  );
}
