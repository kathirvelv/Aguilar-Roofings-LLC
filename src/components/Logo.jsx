import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY } from '../data/siteData';

export default function Logo({ variant = 'light', size = 'md', onClick }) {
  const isDark = variant === 'dark';
  const iconSize = size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';

  return (
    <Link
      to="/"
      onClick={onClick}
      className="group inline-flex shrink-0 items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C86428] rounded-md"
      aria-label="Aguilar Roofings LLC Home"
    >
      <span
        className={`flex ${iconSize} shrink-0 items-center justify-center overflow-hidden rounded-lg transition-transform duration-200 group-hover:scale-105 ${
          isDark ? 'bg-white p-1 shadow-sm' : 'bg-slate-50 p-0.5 ring-1 ring-slate-200/80'
        }`}
      >
        <img
          src="/images/aguilar-logo.png"
          alt="Aguilar Roofings LLC emblem"
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-[Plus_Jakarta_Sans] text-[1.15rem] font-extrabold tracking-[0.04em] whitespace-nowrap ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}
        >
          {COMPANY.shortName}
        </span>
        <span
          className={`mt-1 text-[0.62rem] font-bold tracking-[0.22em] whitespace-nowrap uppercase ${
            isDark ? 'text-[#E3854B]' : 'text-[#B3541D]'
          }`}
        >
          {COMPANY.tagline}
        </span>
      </span>
    </Link>
  );
}
