import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { CASE_STUDIES } from '../data/siteData';

const FILTERS = ['All', 'Residential', 'Commercial', 'Storm Claim'];

export default function CaseStudiesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category');
  const [activeFilter, setActiveFilter] = useState(
    FILTERS.includes(initialCat) ? initialCat : 'All'
  );

  const handleFilter = (cat) => {
    setActiveFilter(cat);
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const filtered =
    activeFilter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((project) => project.category === activeFilter);

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#080E1A] py-20 text-white lg:py-24">
        <div className="container-custom">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.16em] text-[#E3854B] uppercase">
                Verified Portfolio
              </p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                Residential & Commercial Re-Roofing Case Studies
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Real scopes, real timelines, and verified materials installed across Smithfield,
                Selma, and Clayton, North Carolina.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTERS.map((cat) => {
                const active = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleFilter(cat)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-bold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#C86428] text-white'
                        : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Cards */}
      <section className="bg-[#FAF9F6] py-16 lg:py-20">
        <div className="container-custom space-y-10">
          {filtered.map((project, idx) => (
            <article
              key={project.id}
              className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E5E2D9] bg-white shadow-[0_14px_38px_-22px_rgba(15,23,42,0.16)] lg:grid-cols-12"
            >
              <div
                className={`relative aspect-[16/10] lg:col-span-5 lg:aspect-auto ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-4 left-4 rounded-lg bg-[#0F172A]/90 px-3 py-1.5 text-xs font-bold tracking-wider text-[#F5B084] uppercase backdrop-blur-sm">
                  {project.category}
                </span>
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-1 text-[#B3541D]">
                      <MapPin className="h-3.5 w-3.5" />
                      {project.location}
                    </span>
                    <span>•</span>
                    <span>{project.system}</span>
                  </div>

                  <h2 className="mt-2.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                    {project.title}
                  </h2>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
                    {project.summary}
                  </p>

                  {/* Metrics Row */}
                  <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl bg-[#FAF9F6] p-4 ring-1 ring-[#E5E2D9] sm:grid-cols-4">
                    <div>
                      <p className="text-[0.65rem] font-bold tracking-wider text-slate-500 uppercase">
                        Roof Area
                      </p>
                      <p className="mt-0.5 text-sm font-extrabold text-slate-900 tabular-nums">
                        {project.size}
                      </p>
                    </div>
                    <div>
                      <p className="text-[0.65rem] font-bold tracking-wider text-slate-500 uppercase">
                        Timeline
                      </p>
                      <p className="mt-0.5 text-sm font-extrabold text-slate-900 tabular-nums">
                        {project.duration}
                      </p>
                    </div>
                    <div>
                      <p className="text-[0.65rem] font-bold tracking-wider text-slate-500 uppercase">
                        Contract Value
                      </p>
                      <p className="mt-0.5 text-sm font-extrabold text-[#B3541D] tabular-nums">
                        {project.value}
                      </p>
                    </div>
                    <div>
                      <p className="text-[0.65rem] font-bold tracking-wider text-slate-500 uppercase">
                        Coverage
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-slate-900">
                        {project.warranty}
                      </p>
                    </div>
                  </div>

                  {/* Verified Outcomes */}
                  <ul className="mt-6 space-y-2.5">
                    {project.results.map((result) => (
                      <li
                        key={result}
                        className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C86428]" />
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-5">
                  <Link
                    to={`/free-inspection?service=${encodeURIComponent(
                      project.category === 'Commercial'
                        ? 'Commercial Re-Roof'
                        : project.category === 'Storm Claim'
                        ? 'Storm & Hail Damage'
                        : 'Full Roof Replacement'
                    )}&notes=${encodeURIComponent(`Interested in a project similar to: ${project.title}`)}`}
                    className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#0F172A] px-5 text-sm font-bold text-white transition-colors hover:bg-[#C86428]"
                  >
                    <span>Request Similar Scope</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <ShieldCheck className="h-4 w-4 text-[#C86428]" />
                    4K drone documentation completed
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
