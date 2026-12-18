import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Minus, ShieldCheck, ScanSearch, Layers } from 'lucide-react';
import ShingleVisualizer from '../components/ShingleVisualizer';
import TrustBadges from '../components/TrustBadges';
import { RESIDENTIAL_LAYERS, WARRANTY_COMPARISON, CASE_STUDIES } from '../data/siteData';

export default function ResidentialRoofingPage() {
  const residentialCases = CASE_STUDIES.filter((c) => c.category === 'Residential');

  return (
    <div>
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#080E1A] py-20 text-white lg:py-24">
        <img
          src="/images/drone-aerial.jpg"
          alt="Aerial drone photograph of a pristine residential architectural shingle roof in North Carolina"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080E1A] via-[#080E1A]/85 to-[#080E1A]/50"
        />
        <div className="container-custom relative z-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-[#E3854B] uppercase">
              Residential Roofing Systems
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Architectural Roof Replacements Built to Outlast the Storm
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Every Aguilar Roofings LLC replacement combines high-wind CertainTeed® or GAF®
              shingles, upgraded leak barriers, balanced attic airflow, and verified 4K aerial
              completion audits.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#visualizer"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#C86428] px-6 text-sm font-bold text-white transition-colors hover:bg-[#B3541D]"
              >
                <span>Open Shingle Visualizer</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/free-inspection?service=Full%20Roof%20Replacement"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <ScanSearch className="h-4 w-4" />
                <span>Free Roof Estimate</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TrustBadges />

      {/* Interactive Shingle Color Visualizer */}
      <section id="visualizer" className="scroll-mt-24 bg-[#F4F2ED] py-20 lg:py-24">
        <div className="container-custom">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.16em] text-[#B3541D] uppercase">
                CertainTeed® & GAF® Color Studio
              </p>
              <h2 className="mt-2.5 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Interactive Shingle Color Visualizer
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Test authentic manufacturer shingle hues directly on a classic Southern Colonial
                profile. Click any swatch to see how shadows, undertones, and trim harmonize.
              </p>
            </div>
          </div>
          <ShingleVisualizer />
        </div>
      </section>

      {/* 5-Layer Complete Roof System */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-custom">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#B3541D] uppercase">
              <Layers className="h-4 w-4" />
              What’s Under the Shingles Matters
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Our 5-Layer Weather-Sealed Roof Assembly
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Budget contractors cut corners under the surface where leaks start. Every Aguilar
              installation follows manufacturer system specs from decking to ridge cap.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
            {RESIDENTIAL_LAYERS.map((layer) => (
              <div
                key={layer.number}
                className="flex flex-col rounded-2xl border border-slate-200 bg-[#FAF9F6] p-6"
              >
                <span className="font-[Plus_Jakarta_Sans] text-2xl font-extrabold text-[#C86428] tabular-nums">
                  {layer.number}
                </span>
                <h3 className="mt-4 text-base font-bold leading-snug text-slate-900">
                  {layer.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  {layer.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warranty Tier Comparison Table */}
      <section className="border-y border-[#E5E2D9] bg-[#FAF9F6] py-20 lg:py-24">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.16em] text-[#B3541D] uppercase">
              Transparent Protection Options
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Compare Our Replacement System Tiers
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Every project includes written itemized pricing before work begins—zero surprise
              add-ons.
            </p>
          </div>

          <div className="mt-12 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-6 py-4 text-xs font-bold tracking-wider text-slate-500 uppercase">
                    System Feature
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-slate-900">
                    Essential
                  </th>
                  <th className="bg-[#0F172A] px-6 py-4 text-center text-sm font-bold text-white">
                    <span className="block text-[0.65rem] tracking-widest text-[#E3854B] uppercase">
                      Most Popular
                    </span>
                    Pro Architectural
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-slate-900">
                    Signature Lifetime
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {WARRANTY_COMPARISON.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/70">
                    <td className="px-6 py-4 font-semibold text-slate-800">{row.feature}</td>
                    {['standard', 'pro', 'signature'].map((tier) => {
                      const val = row[tier];
                      const isPro = tier === 'pro';
                      return (
                        <td
                          key={tier}
                          className={`px-6 py-4 text-center ${isPro ? 'bg-[#C86428]/[0.04]' : ''}`}
                        >
                          {typeof val === 'boolean' ? (
                            val ? (
                              <Check className="mx-auto h-5 w-5 text-[#C86428]" />
                            ) : (
                              <Minus className="mx-auto h-5 w-5 text-slate-300" />
                            )
                          ) : (
                            <span
                              className={`font-bold tabular-nums ${
                                isPro ? 'text-[#B3541D]' : 'text-slate-900'
                              }`}
                            >
                              {val}
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/free-inspection?service=Full%20Roof%20Replacement"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#C86428] px-7 text-sm font-bold text-white transition-colors hover:bg-[#B3541D]"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Request Tiered Written Quote</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Residential Showcase */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-custom">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[#B3541D] uppercase">
                Completed Homes
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
                Recent Residential Re-Roofing Projects
              </h2>
            </div>
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#B3541D] hover:text-[#934315]"
            >
              <span>See All Case Studies</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {residentialCases.map((project) => (
              <div
                key={project.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-[#FAF9F6]"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-6">
                  <p className="text-xs font-bold tracking-wider text-[#B3541D] uppercase">
                    {project.location} · {project.system}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-slate-900">{project.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {project.summary}
                  </p>
                  <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-200 pt-4">
                    <div>
                      <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-slate-500">
                        Roof Size
                      </p>
                      <p className="text-sm font-bold text-slate-900 tabular-nums">
                        {project.size}
                      </p>
                    </div>
                    <div>
                      <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-slate-500">
                        Duration
                      </p>
                      <p className="text-sm font-bold text-slate-900 tabular-nums">
                        {project.duration}
                      </p>
                    </div>
                    <div>
                      <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-slate-500">
                        Project Value
                      </p>
                      <p className="text-sm font-bold text-[#B3541D] tabular-nums">
                        {project.value}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
