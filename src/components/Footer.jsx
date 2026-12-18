import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Clock, ShieldCheck, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import { COMPANY, NAV_LINKS } from '../data/siteData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#080E1A] text-slate-300">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Logo variant="dark" size="lg" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              High-authority residential and commercial roofing contractor proudly serving
              Smithfield, NC and Johnston County. Precision replacements, storm damage insurance
              guidance, and free 4K drone roof inspections.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200">
              <ShieldCheck className="h-4 w-4 text-[#E3854B]" />
              <span>Licensed · Bonded · $2M Liability Insured</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-[0.16em] text-white uppercase">
              Authority Hub
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="transition-colors hover:text-[#E3854B]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/free-inspection"
                  className="inline-flex items-center gap-1 font-semibold text-[#E3854B] transition-colors hover:text-white"
                >
                  Free Drone Inspection
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.16em] text-white uppercase">
              Service Areas (NC)
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-slate-400">
              {COMPANY.serviceAreas.map((town) => (
                <span key={town} className="inline-flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#C86428]" />
                  {town}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Commercial roofing services available across Eastern & Central North Carolina.
            </p>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.16em] text-white uppercase">
              Contact Office
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-3 text-white transition-colors hover:text-[#E3854B]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800/90 text-[#E3854B]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="font-semibold tabular-nums">{COMPANY.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="inline-flex items-center gap-3 text-slate-300 transition-colors hover:text-[#E3854B]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800/90 text-[#E3854B]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="break-all">{COMPANY.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800/90 text-[#E3854B]">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800/90 text-[#E3854B]">
                  <Clock className="h-4 w-4" />
                </span>
                <span>{COMPANY.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-7 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {currentYear} {COMPANY.name}. All rights reserved. Smithfield, North Carolina.</p>
          <p>
            CertainTeed® and Landmark® are trademarks of Saint-Gobain. GAF® and Timberline HDZ® are
            trademarks of GAF.
          </p>
        </div>
      </div>
    </footer>
  );
}
