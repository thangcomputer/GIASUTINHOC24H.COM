'use client';

import Link from 'next/link';
import { DewIcon } from '@/components/dewskill/DewIcon';
import { DEWSKILL_CONTACT_INFO } from '@/lib/footerAndConsultData';

function isRealStoreUrl(url, store) {
  const value = String(url || '').trim();
  if (!value) return false;
  if (store === 'google') {
    return /^https:\/\/play\.google\.com\/store\/apps\/details/i.test(value);
  }
  if (store === 'apple') {
    return /^https:\/\/apps\.apple\.com\/.+\/(app|id)/i.test(value);
  }
  return false;
}

export default function Footer({ site }) {
  const scrollToTop = (e) => {
    if (typeof window !== 'undefined') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (window.location.hash) {
        window.history.pushState(null, '', window.location.pathname);
      }
    }
  };

  const phoneDisplay = site?.hotline || DEWSKILL_CONTACT_INFO.hotline;
  const emailDisplay = site?.email || DEWSKILL_CONTACT_INFO.email;
  const addressDisplay = site?.address || DEWSKILL_CONTACT_INFO.address || '13Q Phan Cát Tựu, P. An Lạc, TP.HCM';
  const supportHours = site?.supportHours || DEWSKILL_CONTACT_INFO.supportHours;
  const zaloHref = site?.zaloUrl || 'https://zalo.me/0984623486';
  const hasRealGooglePlay = isRealStoreUrl(site?.googlePlayUrl, 'google');
  const hasRealAppStore = isRealStoreUrl(site?.appStoreUrl, 'apple');

  return (
    <footer className="relative z-10 bg-[#0F172A] text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Column 1: White Pill Brand Logo & Description */}
        <div className="flex flex-col gap-3.5 lg:col-span-4">
          <Link
            href="/"
            onClick={scrollToTop}
            aria-label={`Về đầu trang ${site?.brandName || 'GiaSuTinHoc24h'}`}
            className="inline-flex self-start items-center rounded-2xl bg-white px-3.5 py-2 shadow-sm"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={site?.logoUrl || '/brand/logo.webp'}
              alt={site?.brandName || 'GiaSuTinHoc24h'}
              loading="lazy"
              decoding="async"
              className="h-9 w-auto object-contain"
            />
          </Link>

          <p className="text-[13px] font-bold text-rose-200">
            Học tin học - Vững tương lai
          </p>

          <p className="max-w-xs text-[13.5px] font-normal leading-relaxed text-white/85">
            {site?.footerNote ||
              'GiaSuTinHoc24h kết hợp đào tạo Tin học Online 1 kèm 1 qua Google Meet cùng đội ngũ giảng viên và lộ trình tự học thông minh.'}
          </p>
        </div>

        {/* Column 2: Khóa học nổi bật */}
        <div className="flex flex-col gap-3 lg:col-span-2">
          <p className="text-[13px] font-extrabold uppercase tracking-wider text-white">
            Khóa học nổi bật
          </p>
          <ul className="space-y-2 text-[13.5px] font-medium text-white/90">
            <li>
              <Link href="/khoa-hoc" className="hover:text-[#FDE047]">
                Tất cả khóa học
              </Link>
            </li>
            <li>
              <Link href="/tin-hoc-lop-1-12" className="hover:text-[#FDE047]">
                Tin học Lớp 1–12
              </Link>
            </li>
            <li>
              <Link href="/nguoi-di-lam" className="hover:text-[#FDE047]">
                Tin học Người đi làm
              </Link>
            </li>
            <li>
              <Link href="/luyen-thi-mos" className="hover:text-[#FDE047]">
                Luyện thi MOS – IC3
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Khám phá */}
        <div className="flex flex-col gap-3 lg:col-span-2">
          <p className="text-[13px] font-extrabold uppercase tracking-wider text-white">
            Khám phá
          </p>
          <ul className="space-y-2 text-[13.5px] font-medium text-white/90">
            <li>
              <Link href="/gioi-thieu" className="hover:text-[#FDE047]">
                Giới thiệu &amp; Giảng viên
              </Link>
            </li>
            <li>
              <Link href="/bai-viet" className="hover:text-[#FDE047]">
                Blog hướng dẫn
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-[#FDE047]">
                Câu hỏi thường gặp
              </Link>
            </li>
            <li>
              <Link href="/lien-he" className="hover:text-[#FDE047]">
                Liên hệ &amp; Đặt lịch
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Liên hệ & App Store / Google Play */}
        <div className="flex flex-col gap-2.5 lg:col-span-4">
          <p className="text-[13px] font-extrabold uppercase tracking-wider text-white">
            Liên hệ &amp; Kết nối
          </p>
          <p className="text-[13px] font-medium text-white/90">
            {addressDisplay}
          </p>
          <a
            href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
            className="inline-flex w-fit items-center gap-2 text-[13.5px] font-bold text-white hover:text-rose-200"
          >
            <DewIcon name="PhoneCall" weight="duotone" size={16} className="text-[#FDE047]" />
            <span className="tabular-nums">{phoneDisplay}</span>
          </a>
          <a
            href={zaloHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 text-[13.5px] font-medium text-white/90 hover:text-rose-200"
          >
            <DewIcon name="ChatCircleDots" weight="duotone" size={16} className="text-rose-200" />
            <span>{DEWSKILL_CONTACT_INFO.zaloLabel}</span>
          </a>
          <a
            href={`mailto:${emailDisplay}`}
            className="inline-flex w-fit items-center gap-2 text-[13.5px] font-medium text-white/90 hover:text-rose-200"
          >
            <DewIcon name="EnvelopeSimple" weight="duotone" size={16} className="text-rose-200" />
            <span>{emailDisplay}</span>
          </a>
          <div className="inline-flex w-fit items-center gap-2 text-[13px] font-medium text-white/85 tabular-nums">
            <DewIcon name="Clock" weight="duotone" size={16} className="text-rose-200" />
            <span>Giờ hỗ trợ: {supportHours}</span>
          </div>

          <div className="mt-2 flex flex-wrap gap-2">
            {hasRealGooglePlay ? (
              <a
                href={site.googlePlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/15 px-3 py-1.5 text-[11.5px] font-bold text-white hover:bg-white/25"
              >
                Google Play
              </a>
            ) : (
              <span               className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-rose-100">
                Google Play · Sắp ra mắt
              </span>
            )}
            {hasRealAppStore ? (
              <a
                href={site.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/15 px-3 py-1.5 text-[11.5px] font-bold text-white hover:bg-white/25"
              >
                App Store
              </a>
            ) : (
              <span               className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-rose-100">
                App Store · Sắp ra mắt
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-white/15 bg-[#5B1111]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-4 text-[12.5px] text-rose-100/85 sm:flex-row sm:px-6 lg:px-8">
          <span>
            {site?.copyright || '© 2026 GiaSuTinHoc24h. Bản quyền thuộc về Thắng Tin Học.'}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link href="/bao-mat" className="hover:text-white hover:underline">
              Chính sách bảo mật
            </Link>
            <span aria-hidden="true" className="text-white/30">|</span>
            <Link href="/dieu-khoan" className="hover:text-white hover:underline">
              Điều khoản sử dụng
            </Link>
            <span aria-hidden="true" className="text-white/30">|</span>
            <Link href="/sitemap.xml" className="hover:text-white hover:underline">
              Sitemap
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Lên đầu trang"
              className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
            >
              <DewIcon name="ArrowUp" weight="bold" size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
