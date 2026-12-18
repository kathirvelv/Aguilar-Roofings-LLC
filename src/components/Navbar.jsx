import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, ShieldCheck, X, ArrowRight } from 'lucide-react';
import Logo from './Logo';
import { COMPANY, NAV_LINKS } from '../data/siteData';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'border-b border-slate-200/90 bg-white/95 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.12)] backdrop-blur-md'
          : 'border-b border-slate-200/70 bg-white'
      }`}
    >
      {/* Slim Top Trust Bar (Desktop) */}
      <div className="hidden bg-[#0F172A] text-slate-200 md:block">
        <div className="container-custom flex h-9 items-center justify-between text-xs font-medium">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-slate-100">
              <ShieldCheck className="h-3.5 w-3.5 text-[#E3854B]" />
              {COMPANY.licenseNote}
            </span>
            <span className="hidden text-slate-500 lg:inline">|</span>
            <span className="hidden whitespace-nowrap text-slate-300 lg:inline">
              Serving {COMPANY.region}
            </span>
          </div>
          <div className="flex items-center gap-4 whitespace-nowrap">
            <span className="text-slate-300">{COMPANY.emergency}</span>
          </div>
        </div>
      </div>

      {/* Main Single-Row Aligned Header */}
      <div className="container-custom flex h-[76px] items-center justify-between gap-4">
        {/* Left: Brand Lockup */}
        <div className="flex shrink-0 items-center">
          <Logo variant="light" />
        </div>

        {/* Center: Primary Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex xl:gap-2"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative rounded-lg px-3.5 py-2 text-[0.9rem] font-semibold whitespace-nowrap transition-colors duration-150 ${
                  isActive
                    ? 'text-[#B3541D] bg-[#C86428]/[0.07]'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Phone + Primary CTA */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <a
            href={COMPANY.phoneHref}
            className="hidden items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-semibold whitespace-nowrap text-slate-800 transition-colors hover:text-[#B3541D] xl:inline-flex"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[#B3541D]">
              <Phone className="h-3.5 w-3.5" />
            </span>
            <span className="tabular-nums">{COMPANY.phoneDisplay}</span>
          </a>

          <Link
            to="/free-inspection"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#C86428] px-5 text-sm font-semibold whitespace-nowrap text-white shadow-sm transition-all duration-150 hover:bg-[#B3541D] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C86428] focus-visible:ring-offset-2"
          >
            <span>Free Inspection</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Right Controls */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <a
            href={COMPANY.phoneHref}
            aria-label={`Call ${COMPANY.name}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-800 transition-colors hover:border-[#C86428] hover:text-[#B3541D]"
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-900 transition-colors hover:bg-slate-100"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="fixed inset-x-0 top-[76px] bottom-0 z-40 overflow-y-auto border-t border-slate-200 bg-white lg:hidden md:top-[112px]">
          <div className="container-custom flex flex-col gap-2 py-6">
            <div className="mb-2 flex items-center gap-2 rounded-lg bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-medium text-slate-700 ring-1 ring-slate-200/80">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#C86428]" />
              <span>{COMPANY.licenseNote}</span>
            </div>

            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#C86428]/10 text-[#B3541D]'
                      : 'text-slate-800 hover:bg-slate-50'
                  }`
                }
              >
                <span>{link.label}</span>
                <ArrowRight className="h-4 w-4 opacity-50" />
              </NavLink>
            ))}

            <div className="mt-4 space-y-3 border-t border-slate-200 pt-5">
              <Link
                to="/free-inspection"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#C86428] px-5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#B3541D]"
              >
                <span>Schedule Free Drone Inspection</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={COMPANY.phoneHref}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-base font-semibold text-slate-900 transition-colors hover:bg-slate-50"
              >
                <Phone className="h-4 w-4 text-[#C86428]" />
                <span className="tabular-nums">Call {COMPANY.phoneDisplay}</span>
              </a>
            </div>

            <p className="mt-4 text-center text-xs text-slate-500">
              Serving {COMPANY.serviceAreas.slice(0, 5).join(', ')} & nearby NC towns
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
