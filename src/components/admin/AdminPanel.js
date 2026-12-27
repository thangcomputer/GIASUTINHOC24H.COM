'use client';

import { useState } from 'react';
import { Bell, Bot, LayoutTemplate, LogOut, Megaphone, Settings, Users } from 'lucide-react';
import { adminFetch } from './adminFetch';
import SiteTab from './SiteTab';
import PostersTab from './PostersTab';
import LeadsTab from './LeadsTab';
import AiTrainingTab from './AiTrainingTab';
import PopupTab from './PopupTab';
import LandingContentTab from './LandingContentTab';

const TABS = [
  { id: 'posters', label: 'Poster & bài viết', icon: Megaphone },
  { id: 'content', label: 'Ná»™i dung trang', icon: LayoutTemplate },
  { id: 'popup', label: 'Popup quảng cáo', icon: Bell },
  { id: 'ai', label: 'Huấn luyện AI tư vấn', icon: Bot },
  { id: 'leads', label: 'Khách tư vấn', icon: Users },
  { id: 'site', label: 'Cấu hình', icon: Settings },
];

export default function AdminPanel() {
  const [tab, setTab] = useState('posters');

  async function logout() {
    await adminFetch('/api/admin/session', { method: 'DELETE' });
    window.location.reload();
  }

  return (
    <main className="min-h-screen bg-slate-100/70 px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="rounded-[22px] border border-slate-200/90 bg-white px-5 py-4 shadow-[0_14px_36px_-28px_rgba(15,23,42,.45)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-600 text-white shadow-sm">
                <LayoutTemplate size={21} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-black uppercase tracking-[0.12em] text-slate-700">GiaSuTinHoc24h CMS</p>
                <h1 className="mt-0.5 truncate text-xl font-black text-[#374151] sm:text-2xl">Bảng điều khiển quản trị</h1>
              </div>
            </div>

            <div className="flex shrink-0 gap-2">
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-extrabold text-slate-700 shadow-sm transition hover:border-slate-200 hover:bg-slate-100 hover:text-slate-700"
              >
                Xem trang
              </a>
              <button
                type="button"
                onClick={logout}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-extrabold text-slate-700 shadow-sm transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
              >
                <LogOut size={15} /> Thoát
              </button>
            </div>
          </div>

          <nav
            aria-label="Điều hướng quản trị"
            className="mt-4 overflow-x-auto border-t border-slate-100 pt-3"
          >
            <div className="grid min-w-[760px] grid-cols-6 gap-1.5">
              {TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`group inline-flex min-h-[58px] items-center justify-center gap-2 rounded-[14px] px-3 text-center text-[12.5px] font-black leading-tight transition ${
                    tab === id
                      ? 'bg-red-50 text-red-700 border border-red-200 shadow-sm'
                      : 'border border-transparent text-slate-600 hover:border-slate-200 hover:bg-slate-50 hover:text-[#374151]'
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] ${
                      tab === id ? 'bg-white/14 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-100 group-hover:text-slate-700'
                    }`}
                  >
                    <Icon size={15} />
                  </span>
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </nav>
        </header>

        <div className="mt-5">
        {tab === 'posters' && <PostersTab />}
        {tab === 'content' && <LandingContentTab />}
        {tab === 'popup' && <PopupTab />}
        {tab === 'ai' && <AiTrainingTab />}
        {tab === 'leads' && <LeadsTab />}
        {tab === 'site' && <SiteTab />}
        </div>
      </div>
    </main>
  );
}

