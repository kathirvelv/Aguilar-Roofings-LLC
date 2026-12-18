import React from 'react';
import { Award, BadgeCheck, FileCheck2, ScanSearch, ShieldCheck } from 'lucide-react';
import { TRUST_BADGES } from '../data/siteData';

const ICON_MAP = {
  ShieldCheck,
  FileCheck2,
  Award,
  BadgeCheck,
  ScanSearch,
};

export default function TrustBadges({ variant = 'light' }) {
  const isDark = variant === 'dark';

  return (
    <section
      aria-label="Verified Credentials and Manufacturer Warranties"
      className={isDark ? 'bg-[#0F172A] py-8 border-y border-slate-800' : 'bg-[#FAF9F6] py-8 border-y border-[#E5E2D9]'}
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {TRUST_BADGES.map((badge) => {
            const Icon = ICON_MAP[badge.icon] || ShieldCheck;
            return (
              <div
                key={badge.id}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 ${
                  isDark
                    ? 'bg-slate-900/70 border border-slate-800 text-white'
                    : 'bg-white border border-slate-200/80 text-slate-900 shadow-[0_2px_8px_-4px_rgba(15,23,42,0.06)]'
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                    isDark ? 'bg-[#C86428]/20 text-[#E3854B]' : 'bg-[#C86428]/10 text-[#B3541D]'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[0.82rem] font-bold leading-tight">
                    {badge.title}
                  </p>
                  <p
                    className={`mt-0.5 truncate text-[0.72rem] leading-tight ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {badge.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
