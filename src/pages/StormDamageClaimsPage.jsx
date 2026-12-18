import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Phone,
  ScanSearch,
  ShieldAlert,
} from 'lucide-react';
import { COMPANY, STORM_CHECKLIST, STORM_FAQS, STORM_STEPS } from '../data/siteData';

export default function StormDamageClaimsPage() {
  const [checkedItems, setCheckedItems] = useState([]);
  const [openFaq, setOpenFaq] = useState(0);

  const toggleItem = (id) => {
    setCheckedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const count = checkedItems.length;
  const urgencyLabel =
    count >= 3
      ? 'High Priority — Schedule a Free Drone Inspection Immediately'
      : count >= 1
      ? 'Inspection Recommended — Preserve Dated Evidence Early'
      : 'Check any signs you noticed after recent North Carolina storms';

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#080E1A] py-20 text-white lg:py-24">
        <img
          src="/images/storm-inspection.jpg"
          alt="Inspector documenting hail damage with white chalk and digital tablet"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080E1A] via-[#080E1A]/85 to-[#080E1A]/45"
        />
        <div className="container-custom relative z-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#E3854B] uppercase">
              <ShieldAlert className="h-4 w-4" />
              Storm & Hail Claims Assistance Guide
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Navigate Your Roof Insurance Claim with Clear Proof
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Wind and hail damage hides beneath shingle granules until leaks strike. Follow our
              6-step homeowner guide to document storm impacts properly and protect your property
              value across Smithfield & Johnston County.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/free-inspection?service=Storm%20%26%20Hail%20Damage"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#C86428] px-6 text-sm font-bold text-white transition-colors hover:bg-[#B3541D]"
              >
                <ScanSearch className="h-4 w-4" />
                <span>Book Free Storm Drone Scan</span>
              </Link>
              <a
                href={COMPANY.phoneHref}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <Phone className="h-4 w-4" />
                <span>24/7 Emergency Tarping: {COMPANY.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Self-Check Diagnostic */}
      <section className="border-b border-[#E5E2D9] bg-[#FAF9F6] py-20 lg:py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.16em] text-[#B3541D] uppercase">
                Quick Ground-Level Check
              </p>
              <h2 className="mt-2.5 text-3xl font-extrabold text-slate-900">
                Could Your Roof Have Qualifying Storm Damage?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Never climb onto a steep or wet roof yourself. Check any warning signs you’ve
                spotted from the yard, gutters, or attic—we’ll handle the safe 4K aerial inspection.
              </p>

              <div
                className={`mt-6 rounded-2xl border p-5 transition-colors ${
                  count >= 3
                    ? 'border-[#C86428] bg-[#C86428]/[0.08]'
                    : count >= 1
                    ? 'border-amber-400 bg-amber-50'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <AlertTriangle
                    className={`h-5 w-5 shrink-0 ${
                      count >= 3
                        ? 'text-[#B3541D]'
                        : count >= 1
                        ? 'text-amber-600'
                        : 'text-slate-400'
                    }`}
                  />
                  <div>
                    <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                      {count} of {STORM_CHECKLIST.length} Signs Checked
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">{urgencyLabel}</p>
                  </div>
                </div>
                <Link
                  to={`/free-inspection?service=${encodeURIComponent(
                    'Storm & Hail Damage'
                  )}&notes=${encodeURIComponent(
                    count > 0
                      ? `Observed ${count} storm damage indicator(s) from the self-check list.`
                      : 'Requesting routine post-storm roof check.'
                  )}`}
                  className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-5 text-sm font-bold text-white transition-colors hover:bg-slate-800"
                >
                  <span>Schedule Free Drone Verification</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {STORM_CHECKLIST.map((item) => {
                const checked = checkedItems.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={checked}
                    onClick={() => toggleItem(item.id)}
                    className={`flex w-full items-start justify-between gap-4 rounded-xl border p-4 text-left transition-all ${
                      checked
                        ? 'border-[#C86428] bg-white shadow-sm ring-1 ring-[#C86428]'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          checked
                            ? 'border-[#C86428] bg-[#C86428] text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {checked && <CheckCircle2 className="h-3.5 w-3.5" />}
                      </span>
                      <span className="text-sm font-semibold text-slate-900">{item.label}</span>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[0.68rem] font-bold whitespace-nowrap ${
                        item.severity === 'Urgent'
                          ? 'bg-red-100 text-red-700'
                          : item.severity === 'High Indicator'
                          ? 'bg-[#C86428]/15 text-[#B3541D]'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {item.severity}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6-Step Claims Roadmap */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-custom">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-[#B3541D] uppercase">
              Step-by-Step Roadmap
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Our 6-Step Insurance Claim Assistance Process
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Clear communication from your very first drone scan through final warranty
              registration. Note: Aguilar Roofings LLC provides technical roofing documentation and
              repair scoping—we never act as a public insurance adjuster.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {STORM_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-[#FAF9F6] p-7 transition-shadow hover:shadow-md"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] font-[Plus_Jakarta_Sans] text-sm font-extrabold text-[#E3854B] tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="border-t border-[#E5E2D9] bg-[#FAF9F6] py-20 lg:py-24">
        <div className="container-custom max-w-4xl">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.16em] text-[#B3541D] uppercase">
              Homeowner Questions
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Storm Damage & Insurance Claims FAQ
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {STORM_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-bold text-slate-900 transition-colors hover:bg-slate-50"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base">{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#C86428] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-6 py-5 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
