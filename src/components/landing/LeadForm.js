'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { DewIcon } from '@/components/dewskill/DewIcon';
import CourseSelectDropdown from './CourseSelectDropdown';
import { DEWSKILL_EVENTS } from '@/lib/programsData';
import {
  CONSULT_NEEDS,
  CONSULT_NEED_OPTIONS,
  DEWSKILL_CONTACT_INFO,
  resolveConsultNeed,
} from '@/lib/footerAndConsultData';
import { BOOKING_TIME_SLOTS } from '@/lib/pricingAndFaqData';
import { getStoredAttribution, trackEvent } from '@/lib/tracking';

const VN_PHONE_REGEX = /^(?:\+?84|0)(?:3|5|7|8|9)\d{8}$/;

export default function LeadForm({ site, hotline, defaultNeed = '', showTopBanner = true }) {
  const initialNeed = defaultNeed ? resolveConsultNeed(defaultNeed) : CONSULT_NEEDS[0];
  const [form, setForm] = useState({
    name: '',
    phone: '',
    need: initialNeed,
    preferredTime: BOOKING_TIME_SLOTS[2],
    website: '',
  });
  const [state, setState] = useState({ status: 'idle', message: '' });
  const [contextNote, setContextNote] = useState('');
  const [highlighted, setHighlighted] = useState(false);

  const phoneDisplay = hotline || site?.hotline || DEWSKILL_CONTACT_INFO.hotline;
  const phoneHref = `tel:${phoneDisplay.replace(/\s+/g, '')}`;
  const emailDisplay = site?.email || DEWSKILL_CONTACT_INFO.email;
  const supportHours = site?.supportHours || DEWSKILL_CONTACT_INFO.supportHours;
  const zaloHref = site?.zaloUrl || 'https://zalo.me/0984623486';

  useEffect(() => {
    let highlightTimer = null;

    if (typeof window !== 'undefined') {
      const qs = new URLSearchParams(window.location.search);
      const qNeed = qs.get('need');
      const qNote = qs.get('note');
      if (qNeed || qNote) {
        setForm((prev) => ({
          ...prev,
          need: qNeed ? resolveConsultNeed(qNeed) : prev.need,
        }));
        if (qNote) setContextNote(qNote.slice(0, 120));
        setHighlighted(true);
        highlightTimer = setTimeout(() => setHighlighted(false), 1800);
      }
    }

    const onSelectLeadNeed = (event) => {
      const mappedNeed = resolveConsultNeed(event?.detail?.need);
      const nextNote = event?.detail?.note || '';
      setForm((prev) => ({ ...prev, need: mappedNeed }));
      setContextNote(nextNote);
      setState({ status: 'idle', message: '' });
      setHighlighted(true);
      if (highlightTimer) clearTimeout(highlightTimer);
      highlightTimer = setTimeout(() => setHighlighted(false), 1800);
    };

    window.addEventListener(DEWSKILL_EVENTS.SELECT_LEAD_NEED, onSelectLeadNeed);
    return () => {
      window.removeEventListener(DEWSKILL_EVENTS.SELECT_LEAD_NEED, onSelectLeadNeed);
      if (highlightTimer) clearTimeout(highlightTimer);
    };
  }, []);

  const setField = (key) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [key]: value }));
    if (state.status === 'error') {
      setState({ status: 'idle', message: '' });
    }
  };

  async function submit(event) {
    event.preventDefault();
    const cleanedName = form.name.trim();
    const normalizedPhone = form.phone.replace(/[\s.-]/g, '');

    if (cleanedName.length < 2) {
      setState({
        status: 'error',
        message: 'Vui lòng nhập họ và tên (tối thiểu 2 ký tự).',
      });
      return;
    }

    if (!VN_PHONE_REGEX.test(normalizedPhone)) {
      setState({
        status: 'error',
        message: 'Vui lòng nhập số điện thoại Việt Nam hợp lệ (10 chữ số, VD: 0984 623 486).',
      });
      return;
    }

    setState({ status: 'loading', message: '' });
    try {
      const sourcePage =
        typeof window !== 'undefined' ? window.location.pathname || '/' : '/';
      const utm = getStoredAttribution();
      const payload = {
        ...form,
        name: cleanedName,
        phone: form.phone.trim(),
        need: contextNote ? `${form.need} (${contextNote})`.slice(0, 120) : form.need,
        preferredTime: form.preferredTime,
        sourcePage,
        utm,
      };
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const body = await res.json();
      if (!res.ok || !body.success) throw new Error(body.message || 'Không gửi được');
      trackEvent('Lead', {
        content_name: payload.need,
        preferred_time: form.preferredTime,
        source_page: sourcePage,
        utm_source: utm.utm_source || '',
        utm_campaign: utm.utm_campaign || '',
      });
      setState({ status: 'done', message: '' });
      setContextNote('');
    } catch (error) {
      setState({ status: 'error', message: error.message });
    }
  }

  return (
    <section id="tu-van" className="relative z-30 scroll-mt-20">
      {/* Signature Full-Width Green CTA Banner with Honey-Yellow Phone Pill */}
      {showTopBanner ? (
      <div className="relative overflow-hidden bg-gradient-to-r from-[#DC2626] via-[#B91C1C] to-[#991B1B] py-8 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10"
        />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:px-8">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#B91C1C] shadow-md">
              <DewIcon name="EnvelopeSimple" weight="duotone" size={30} color="#B91C1C" />
            </span>
            <div>
              <h2 className="font-display text-[24px] font-extrabold leading-tight text-white sm:text-[28px]">
                Bạn cần tư vấn khóa học?
              </h2>
              <p className="mt-1 text-[14.5px] font-medium text-emerald-50">
                Hãy liên hệ ngay với chúng tôi, đội ngũ GiaSuTinHoc24h luôn sẵn sàng hỗ trợ!
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href={phoneHref}
              className="edu-btn-yellow inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-3 text-[16px] tabular-nums"
            >
              <DewIcon name="PhoneCall" weight="fill" size={18} color="#114226" />
              <span>{phoneDisplay}</span>
            </a>

            <a
              href={zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-extrabold text-slate-800 shadow-md transition hover:bg-slate-100 whitespace-nowrap"
            >
              <DewIcon name="ChatCircleDots" weight="fill" size={18} color="#0284C7" />
              <span>Chat Zalo</span>
            </a>
          </div>

          <div className="hidden xl:block -rotate-3 text-right leading-tight">
            <p className="font-display text-[17px] font-extrabold text-white">GiaSuTinHoc24h</p>
            <p className="font-display text-[13px] font-bold text-[#FDE047]">Luôn bên bạn!</p>
          </div>
        </div>
      </div>
      ) : null}

      {/* Compact Booking Form Card with Preferred Time Slot Picker */}
      <div className="border-y border-slate-100 bg-[#F8FBF9] py-12 lg:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div
            className={`rounded-[24px] border bg-white p-6 shadow-[0_16px_40px_-18px_rgba(153,27,27,0.18)] transition-all sm:p-8 lg:p-10 ${
              highlighted ? 'border-[#DC2626] ring-4 ring-slate-200' : 'border-slate-200'
            }`}
          >
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/instructors/gv-thay-thang.png"
                    alt="Thầy Thắng — GiaSuTinHoc24h"
                    width={60}
                    height={60}
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-14 shrink-0 rounded-2xl border border-slate-200 object-cover object-top"
                  />
                  <div>
                    <p className="font-display text-[17px] font-extrabold text-slate-800">
                      Đặt lịch học thử 1-1
                    </p>
                    <p className="text-[12.5px] font-semibold text-slate-500">
                      Kiểm tra trình độ &amp; sắp lịch Meet
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-[14px] font-medium leading-relaxed text-slate-600">
                  {site?.leadSubtitle ||
                    'Để lại số điện thoại và khung giờ rảnh, đội ngũ giảng viên sẽ liên hệ sắp lịch học Google Meet 1 kèm 1 và mở tài khoản LMS cho bạn.'}
                </p>

                <div className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-[13px] font-medium text-slate-600">
                  <a href={`mailto:${emailDisplay}`} className="flex items-center gap-2 hover:text-slate-800">
                    <DewIcon name="EnvelopeSimple" weight="duotone" size={16} color="#B91C1C" />
                    <span>{emailDisplay}</span>
                  </a>
                  <div className="flex items-center gap-2 tabular-nums">
                    <DewIcon name="Clock" weight="duotone" size={16} color="#B91C1C" />
                    <span>Giờ hỗ trợ: {supportHours}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                {state.status === 'done' ? (
                  <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-10 text-center">
                    <DewIcon name="CheckCircle" weight="fill" size={40} className="text-[#DC2626]" />
                    <p className="font-display text-[19px] font-extrabold text-slate-800">
                      Đã nhận lịch hẹn của bạn!
                    </p>
                    <p className="max-w-sm text-[13.5px] font-medium text-slate-600">
                      Giảng viên sẽ liên hệ trong khung giờ <strong>{form.preferredTime}</strong> để xác nhận buổi học thử 1-1.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setForm({
                          name: '',
                          phone: '',
                          need: initialNeed,
                          preferredTime: BOOKING_TIME_SLOTS[2],
                          website: '',
                        });
                        setState({ status: 'idle', message: '' });
                      }}
                      className="edu-btn-bright mt-2 px-5 py-2 text-[13px] cursor-pointer"
                    >
                      Đặt thêm lịch khác
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submit} className="space-y-3.5">
                    {contextNote ? (
                      <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-[12.5px] font-semibold text-slate-800">
                        <span className="truncate">Mục tiêu: {contextNote}</span>
                        <button
                          type="button"
                          onClick={() => setContextNote('')}
                          className="shrink-0 text-[12px] text-slate-500 hover:text-[#374151] cursor-pointer"
                        >
                          Đổi
                        </button>
                      </div>
                    ) : null}

                    <input
                      type="text"
                      name="website"
                      value={form.website}
                      onChange={setField('website')}
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden"
                      aria-hidden="true"
                    />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        placeholder="Họ và tên của bạn"
                        value={form.name}
                        onChange={setField('name')}
                        required
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[14px] font-medium text-[#374151] placeholder:text-slate-400 outline-none focus:border-[#DC2626] focus:bg-white focus:ring-2 focus:ring-slate-200"
                      />
                      <input
                        type="tel"
                        placeholder="Số điện thoại / Zalo"
                        inputMode="tel"
                        value={form.phone}
                        onChange={setField('phone')}
                        required
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[14px] font-medium text-[#374151] placeholder:text-slate-400 outline-none focus:border-[#DC2626] focus:bg-white focus:ring-2 focus:ring-slate-200"
                      />
                    </div>

                    <CourseSelectDropdown
                      options={CONSULT_NEED_OPTIONS}
                      value={form.need}
                      onChange={(nextNeed) => {
                        setForm((prev) => ({ ...prev, need: nextNeed }));
                        if (state.status === 'error') setState({ status: 'idle', message: '' });
                      }}
                    />

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {BOOKING_TIME_SLOTS.map((slot) => {
                        const selected = form.preferredTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setForm((prev) => ({ ...prev, preferredTime: slot }))}
                            className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-[12.5px] font-semibold transition cursor-pointer ${
                              selected
                                ? 'border-[#B91C1C] bg-[#FEE2E2] text-slate-800 ring-1 ring-[#B91C1C]'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-200'
                            }`}
                          >
                            <DewIcon
                              name="Clock"
                              weight={selected ? 'fill' : 'duotone'}
                              size={14}
                              color={selected ? '#B91C1C' : '#64748B'}
                              className="shrink-0"
                            />
                            <span className="truncate">{slot}</span>
                          </button>
                        );
                      })}
                    </div>

                    {state.status === 'error' ? (
                      <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-[13px] font-medium text-red-700">
                        {state.message}
                      </p>
                    ) : null}

                    <button
                      type="submit"
                      disabled={state.status === 'loading'}
                      className="edu-btn-fire inline-flex min-h-[48px] w-full items-center justify-center gap-2 px-6 py-3 text-[15px] disabled:opacity-60 cursor-pointer"
                    >
                      {state.status === 'loading' ? (
                        <DewIcon name="CircleNotch" weight="bold" size={18} className="animate-spin" />
                      ) : null}
                      <span>{site?.leadButtonText || 'Đặt lịch học thử miễn phí'}</span>
                      <DewIcon name="ArrowRight" weight="bold" size={16} />
                    </button>

                    <p className="text-center text-[11.5px] text-slate-500">
                      Bằng việc gửi thông tin, bạn đồng ý với{' '}
                      <Link href="/dieu-khoan" className="font-semibold text-[#B91C1C] hover:underline">
                        Điều khoản sử dụng
                      </Link>{' '}
                      &amp;{' '}
                      <Link href="/bao-mat" className="font-semibold text-[#B91C1C] hover:underline">
                        Chính sách bảo mật
                      </Link>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
