import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  CloudLightning,
  Home as HomeIcon,
  Phone,
  ScanSearch,
  Star,
} from 'lucide-react';
import TrustBadges from '../components/TrustBadges';
import ShingleVisualizer from '../components/ShingleVisualizer';
import { CASE_STUDIES, COMPANY, HERO_STATS, TESTIMONIALS } from '../data/siteData';

const SERVICE_PILLARS = [
  {
    icon: HomeIcon,
    title: 'Residential Roof Replacements',
    description:
      'CertainTeed Landmark® PRO and GAF Timberline HDZ® architectural systems installed to 130 MPH high-wind specifications with spotless magnetic cleanup.',
    bullets: ['Full tear-off & decking audit', 'Synthetic underlayment & ice barrier', '10–15 year workmanship options'],
    to: '/residential-roofing',
    cta: 'Explore Residential Roofing',
  },
  {
    icon: CloudLightning,
    title: 'Storm & Hail Insurance Claims',
    description:
      'Documented 4K drone inspections, chalk-marked hail test squares, and on-site adjuster coordination to help homeowners recover qualifying storm damage.',
    bullets: ['Adjuster-ready photo packets', 'Zero-pressure claim guidance', '24-hour emergency tarping'],
    to: '/storm-damage-claims',
    cta: 'Read Storm Claims Guide',
  },
  {
    icon: Building2,
    title: 'Commercial Re-Roofing',
    description:
      'Low-slope TPO membranes, standing-seam metal coping, and leak diagnostics for Smithfield retail plazas, offices, and warehouses with zero downtime.',
    bullets: ['60-mil heat-welded TPO systems', 'Active-business protection plans', 'Up to 20-year NDL warranties'],
    to: '/case-studies?category=Commercial',
    cta: 'View Commercial Projects',
  },
];

export default function HomePage() {
  const featuredProjects = CASE_STUDIES.slice(0, 3);

  return (
    <div>
      {/* 1. CINEMATIC HERO */}
      <section className="relative overflow-hidden bg-[#080E1A]">
        <img
          src="/images/hero-roof.jpg"
          alt="Newly replaced dark charcoal architectural shingle roof on a Craftsman home in Smithfield, North Carolina"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080E1A]/95 via-[#080E1A]/80 to-[#080E1A]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080E1A] via-transparent to-transparent"
        />

        <div className="container-custom relative z-10 py-20 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E3854B]/40 bg-[#C86428]/15 px-3.5 py-1.5 text-xs font-bold tracking-[0.12em] text-[#F5B084] uppercase backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E3854B]" />
              Smithfield, NC · Residential & Commercial Roofing
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.65rem]">
              Engineered Roofs Built for{' '}
              <span className="text-[#E3854B]">North Carolina</span> Weather.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Protecting Johnston County homes and commercial properties with CertainTeed® & GAF®
              architectural systems, honest storm-damage insurance claim support, and complimentary
              4K drone roof inspections.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/free-inspection"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-[#C86428] px-7 text-[0.95rem] font-bold text-white shadow-lg shadow-[#C86428]/25 transition-all hover:bg-[#B3541D] hover:shadow-xl"
              >
                <ScanSearch className="h-4 w-4" />
                <span>Book Free Drone Inspection</span>
              </Link>
              <a
                href="#visualizer-preview"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 text-[0.95rem] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <span>Try Shingle Visualizer</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#E3854B]" />
                NC Licensed & Bonded
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#E3854B]" />
                $2M General Liability
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#E3854B]" />
                Zero-Obligation Estimates
              </span>
            </div>
          </div>

          {/* Bottom Stat Strip */}
          <div className="mt-14 grid grid-cols-2 gap-4 border-t border-white/15 pt-8 sm:grid-cols-4 lg:gap-8">
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-[Plus_Jakarta_Sans] text-2xl font-extrabold text-white tabular-nums sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-300 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. VERIFIED TRUST & WARRANTY BADGES */}
      <TrustBadges variant="light" />

      {/* 3. CORE ROOFING SERVICES (3 BALANCED PILLARS) */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-custom">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.16em] text-[#B3541D] uppercase">
                Full-Scope Authority Contractor
              </p>
              <h2 className="mt-2.5 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Complete Roofing Protection for Homes & Businesses
              </h2>
            </div>
            <Link
              to="/free-inspection"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#B3541D] transition-colors hover:text-[#934315]"
            >
              <span>Request a Written Estimate</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SERVICE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#FAF9F6] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C86428]/50 hover:bg-white hover:shadow-[0_18px_40px_-20px_rgba(15,23,42,0.14)]"
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F172A] text-[#E3854B] transition-colors group-hover:bg-[#C86428] group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-5">
                      {pillar.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C86428]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={pillar.to}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#0F172A] transition-colors group-hover:text-[#B3541D]"
                  >
                    <span>{pillar.cta}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE SHINGLE COLOR VISUALIZER */}
      <section
        id="visualizer-preview"
        className="scroll-mt-24 bg-[#F4F2ED] py-20 lg:py-24 border-y border-[#E5E2D9]"
      >
        <div className="container-custom">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-[#B3541D] uppercase">
              See Your Roof Before We Build
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Compare CertainTeed® & GAF® Shingle Colors Live
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Switch manufacturers and click any architectural shingle swatch below to preview how
              each shade transforms curb appeal—then request a free physical sample board with your
              estimate.
            </p>
          </div>

          <ShingleVisualizer compact />
        </div>
      </section>

      {/* 5. STORM & HAIL DAMAGE SPOTLIGHT */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-[0_24px_50px_-24px_rgba(15,23,42,0.2)]">
                <img
                  src="/images/storm-inspection.jpg"
                  alt="Roofing specialist circling hail impacts with white chalk during insurance inspection"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.16em] text-[#B3541D] uppercase">
                Insurance Claims Assistance
              </p>
              <h2 className="mt-2.5 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Storm or Hail Damage? Document It Right the First Time.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Most hail bruising and lifted shingle seals are invisible from the driveway. We
                perform thorough 4K drone scans and chalk-square inspections so you have clear,
                dated evidence before you ever speak with your insurance carrier.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  { title: 'Adjuster-Ready Packets', desc: 'Time-stamped slope & soft-metal photos.' },
                  { title: 'On-Site Carrier Support', desc: 'We meet adjusters directly on your roof.' },
                  { title: 'No Pressure Guarantee', desc: 'Honest pass/fail report every single time.' },
                  { title: 'Code-Compliant Scope', desc: 'Drip edge, ice shield & flashing included.' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-4"
                  >
                    <p className="text-sm font-bold text-slate-900">{item.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/storm-damage-claims"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-6 text-sm font-bold text-white transition-colors hover:bg-slate-800"
                >
                  <span>Open Storm Claims Guide</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/free-inspection?service=Storm%20%26%20Hail%20Damage"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 px-6 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50"
                >
                  Request Hail Check
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FEATURED CASE STUDIES */}
      <section className="bg-[#0F172A] py-20 lg:py-24 text-white">
        <div className="container-custom">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.16em] text-[#E3854B] uppercase">
                Verified Local Results
              </p>
              <h2 className="mt-2.5 text-3xl font-extrabold text-white sm:text-4xl">
                Residential & Commercial Case Studies
              </h2>
            </div>
            <Link
              to="/case-studies"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#E3854B] transition-colors hover:text-white"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                to="/case-studies"
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 transition-all duration-200 hover:-translate-y-1 hover:border-[#C86428]/70"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-lg bg-slate-950/85 px-2.5 py-1 text-[0.7rem] font-bold tracking-wider text-[#F5B084] uppercase backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold text-slate-400">{project.location}</p>
                    <h3 className="mt-1.5 text-lg font-bold text-white transition-colors group-hover:text-[#F5B084]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs font-medium text-slate-300">{project.system}</p>
                  </div>
                  <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-800 pt-4 text-left">
                    <div>
                      <p className="text-[0.65rem] uppercase tracking-wider text-slate-500">Area</p>
                      <p className="text-xs font-bold text-white tabular-nums">{project.size}</p>
                    </div>
                    <div>
                      <p className="text-[0.65rem] uppercase tracking-wider text-slate-500">Time</p>
                      <p className="text-xs font-bold text-white tabular-nums">{project.duration}</p>
                    </div>
                    <div>
                      <p className="text-[0.65rem] uppercase tracking-wider text-slate-500">Value</p>
                      <p className="text-xs font-bold text-[#E3854B] tabular-nums">{project.value}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HOMEOWNER & COMMERCIAL REVIEWS */}
      <section className="bg-[#FAF9F6] py-20 lg:py-24">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.16em] text-[#B3541D] uppercase">
              Johnston County Reputation
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Trusted by Homeowners & Property Managers
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((review) => (
              <div
                key={review.name}
                className="flex flex-col justify-between rounded-2xl border border-[#E5E2D9] bg-white p-7 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.12)]"
              >
                <div>
                  <div className="flex gap-1 text-[#C86428]">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    “{review.quote}”
                  </p>
                </div>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="text-sm font-bold text-slate-900">{review.name}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {review.location} · {review.project}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLOSING CONVERSION BAND */}
      <section className="bg-[#C86428] py-16 text-white">
        <div className="container-custom flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ready for a Written, Drone-Verified Roof Assessment?
            </h2>
            <p className="mt-3 text-base text-white/90">
              Schedule your complimentary 4K aerial inspection in Smithfield, Selma, Clayton, or
              anywhere in Johnston County—zero cost, zero obligation.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              to="/free-inspection"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-7 text-sm font-bold text-white shadow-lg transition-colors hover:bg-slate-800 whitespace-nowrap"
            >
              <span>Schedule Free Inspection</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20 whitespace-nowrap"
            >
              <Phone className="h-4 w-4" />
              <span className="tabular-nums">{COMPANY.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
