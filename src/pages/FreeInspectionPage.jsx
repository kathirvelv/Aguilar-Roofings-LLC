import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Phone,
  ScanSearch,
  ShieldCheck,
  Upload,
  X,
  ArrowLeft,
} from 'lucide-react';
import { COMPANY } from '../data/siteData';

const SERVICE_OPTIONS = [
  'Storm & Hail Damage',
  'Full Roof Replacement',
  'Leak Investigation',
  'Annual Drone Checkup',
  'Commercial Re-Roof',
];

const PROPERTY_TYPES = ['Residential Home', 'Commercial Building', 'Multi-Family'];
const TIME_WINDOWS = ['Morning (8 AM – 11 AM)', 'Midday (11 AM – 2 PM)', 'Afternoon (2 PM – 5:30 PM)'];

export default function FreeInspectionPage() {
  const [searchParams] = useSearchParams();
  const preBrand = searchParams.get('brand') || '';
  const preColor = searchParams.get('color') || '';
  const preService = searchParams.get('service') || '';
  const preNotes = searchParams.get('notes') || '';

  const initialNotes = useMemo(() => {
    const parts = [];
    if (preBrand && preColor) {
      parts.push(`Preferred shingle from visualizer: ${preBrand} — ${preColor}.`);
    }
    if (preNotes) {
      parts.push(preNotes);
    }
    return parts.join(' ');
  }, [preBrand, preColor, preNotes]);

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: 'Smithfield, NC',
    propertyType: PROPERTY_TYPES[0],
    service: SERVICE_OPTIONS.includes(preService) ? preService : 'Storm & Hail Damage',
    preferredDate: '',
    timeWindow: TIME_WINDOWS[0],
    insuranceCarrier: '',
    notes: initialNotes,
  });

  const [photos, setPhotos] = useState([]);
  const [errors, setErrors] = useState({});
  const [submittedRef, setSubmittedRef] = useState(null);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files || []).slice(0, 4);
    const previews = files.map((file) => ({
      name: file.name,
      url: URL.createObjectURL(file),
    }));
    setPhotos((prev) => [...prev, ...previews].slice(0, 4));
  };

  const removePhoto = (index) => {
    setPhotos((prev) => prev.filter((_, idx) => idx !== index));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.address.trim()) next.address = 'Please enter the property street address.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const refId = `AGL-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submittedRef) {
    return (
      <section className="min-h-[70vh] bg-[#FAF9F6] py-20">
        <div className="container-custom max-w-2xl">
          <div className="rounded-2xl border border-[#E5E2D9] bg-white p-8 text-center shadow-lg sm:p-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <p className="mt-5 text-xs font-bold tracking-[0.16em] text-[#B3541D] uppercase">
              Drone Inspection Request Received
            </p>
            <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
              Thank You, {form.fullName.split(' ')[0]}!
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              We logged your complimentary 4K drone roof inspection for{' '}
              <strong className="text-slate-900">
                {form.address}, {form.city}
              </strong>
              . Our Smithfield specialist will call or text{' '}
              <strong className="text-slate-900">{form.phone}</strong> within one business day to
              confirm your flight window.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 rounded-xl bg-[#FAF9F6] p-5 text-left text-sm ring-1 ring-[#E5E2D9] sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">Reference ID</p>
                <p className="mt-0.5 font-mono text-base font-bold text-[#B3541D]">
                  {submittedRef}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">Service Requested</p>
                <p className="mt-0.5 font-bold text-slate-900">{form.service}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">Property Type</p>
                <p className="mt-0.5 font-bold text-slate-900">{form.propertyType}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">Preferred Window</p>
                <p className="mt-0.5 font-bold text-slate-900">
                  {form.preferredDate || 'Next Available'} · {form.timeWindow.split(' ')[0]}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-6 text-sm font-bold text-white transition-colors hover:bg-slate-800"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Home</span>
              </Link>
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-300 px-6 text-sm font-bold text-slate-800 hover:bg-slate-50"
              >
                Submit Another Property
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-[#FAF9F6]">
      {/* Compact Hero */}
      <section className="bg-[#080E1A] py-16 text-white lg:py-20">
        <div className="container-custom">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#E3854B] uppercase">
              <ScanSearch className="h-4 w-4" />
              Complimentary Aerial Assessment
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Request Your Free Drone Roof Inspection
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Receive high-resolution 4K roof imagery, storm-impact screening, and a written
              estimate—zero ladder damage, zero obligation, zero sales pressure.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Sidebar Grid */}
      <section className="py-14 lg:py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Main Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#E5E2D9] bg-white p-6 shadow-sm sm:p-8 lg:col-span-8"
            >
              {preBrand && preColor && (
                <div className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-[#C86428]/30 bg-[#C86428]/[0.07] px-4 py-3 text-sm">
                  <span className="font-semibold text-slate-900">
                    Visualizer Selection Attached:{' '}
                    <span className="text-[#B3541D]">
                      {preBrand} · {preColor}
                    </span>
                  </span>
                </div>
              )}

              {/* Property Type Toggle */}
              <div>
                <label className="text-xs font-bold tracking-wider text-slate-700 uppercase">
                  Property Type
                </label>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {PROPERTY_TYPES.map((type) => {
                    const active = form.propertyType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => handleChange('propertyType', type)}
                        className={`rounded-xl border px-4 py-3 text-sm font-bold transition-all ${
                          active
                            ? 'border-[#C86428] bg-[#C86428]/[0.08] text-[#B3541D] ring-1 ring-[#C86428]'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Contact Fields */}
              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="e.g., Jordan Martinez"
                    className={`mt-2 h-12 w-full rounded-xl border px-4 text-sm text-slate-900 outline-none transition-colors focus:border-[#C86428] focus:ring-2 focus:ring-[#C86428]/20 ${
                      errors.fullName ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Mobile Phone *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="(919) 555-0142"
                    className={`mt-2 h-12 w-full rounded-xl border px-4 text-sm text-slate-900 outline-none transition-colors focus:border-[#C86428] focus:ring-2 focus:ring-[#C86428]/20 ${
                      errors.phone ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    className={`mt-2 h-12 w-full rounded-xl border px-4 text-sm text-slate-900 outline-none transition-colors focus:border-[#C86428] focus:ring-2 focus:ring-[#C86428]/20 ${
                      errors.email ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="service" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Reason for Inspection
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => handleChange('service', e.target.value)}
                    className="mt-2 h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none focus:border-[#C86428] focus:ring-2 focus:ring-[#C86428]/20"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="address" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Property Street Address *
                  </label>
                  <input
                    id="address"
                    type="text"
                    value={form.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                    placeholder="123 Oakwood Drive"
                    className={`mt-2 h-12 w-full rounded-xl border px-4 text-sm text-slate-900 outline-none transition-colors focus:border-[#C86428] focus:ring-2 focus:ring-[#C86428]/20 ${
                      errors.address ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                    }`}
                  />
                  {errors.address && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.address}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="city" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    City & State
                  </label>
                  <input
                    id="city"
                    type="text"
                    value={form.city}
                    onChange={(e) => handleChange('city', e.target.value)}
                    className="mt-2 h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none focus:border-[#C86428] focus:ring-2 focus:ring-[#C86428]/20"
                  />
                </div>

                <div>
                  <label htmlFor="preferredDate" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Preferred Inspection Date
                  </label>
                  <input
                    id="preferredDate"
                    type="date"
                    value={form.preferredDate}
                    onChange={(e) => handleChange('preferredDate', e.target.value)}
                    className="mt-2 h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none focus:border-[#C86428] focus:ring-2 focus:ring-[#C86428]/20"
                  />
                </div>

                <div>
                  <label htmlFor="timeWindow" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Preferred Time Window
                  </label>
                  <select
                    id="timeWindow"
                    value={form.timeWindow}
                    onChange={(e) => handleChange('timeWindow', e.target.value)}
                    className="mt-2 h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none focus:border-[#C86428] focus:ring-2 focus:ring-[#C86428]/20"
                  >
                    {TIME_WINDOWS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Insurance Carrier */}
              <div className="mt-5">
                <label htmlFor="insuranceCarrier" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Insurance Carrier (Optional — helpful for storm claims)
                </label>
                <input
                  id="insuranceCarrier"
                  type="text"
                  value={form.insuranceCarrier}
                  onChange={(e) => handleChange('insuranceCarrier', e.target.value)}
                  placeholder="e.g., State Farm, Allstate, NC Farm Bureau, Nationwide"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none focus:border-[#C86428] focus:ring-2 focus:ring-[#C86428]/20"
                />
              </div>

              {/* Notes */}
              <div className="mt-5">
                <label htmlFor="notes" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Roof Details or Concerns
                </label>
                <textarea
                  id="notes"
                  rows={4}
                  value={form.notes}
                  onChange={(e) => handleChange('notes', e.target.value)}
                  placeholder="Approximate roof age, active leak spots, recent hail date, or shingle colors you want to view..."
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-4 text-sm text-slate-900 outline-none focus:border-[#C86428] focus:ring-2 focus:ring-[#C86428]/20"
                />
              </div>

              {/* Optional Photo Upload */}
              <div className="mt-5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Optional Damage Photos (up to 4)
                </label>
                <label className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-[#FAF9F6] px-4 py-5 text-sm font-medium text-slate-600 transition-colors hover:border-[#C86428] hover:text-[#B3541D]">
                  <Upload className="h-4 w-4" />
                  <span>Click to attach ground-level or ceiling photos</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotoUpload}
                    className="sr-only"
                  />
                </label>
                {photos.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-3">
                    {photos.map((photo, idx) => (
                      <div key={photo.url} className="relative h-16 w-20 overflow-hidden rounded-lg border border-slate-200">
                        <img src={photo.url} alt={photo.name} className="h-full w-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removePhoto(idx)}
                          aria-label="Remove photo"
                          className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-slate-950/80 text-white"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="mt-8 inline-flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#C86428] px-7 text-base font-bold text-white shadow-md transition-all hover:bg-[#B3541D] hover:shadow-lg"
              >
                <ScanSearch className="h-5 w-5" />
                <span>Confirm Free Drone Roof Inspection</span>
              </button>
              <p className="mt-3 text-center text-xs text-slate-500">
                Your contact information stays strictly confidential—never sold or shared with lead
                brokers.
              </p>
            </form>

            {/* Right Sidebar */}
            <aside className="space-y-5 lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-[#E5E2D9] bg-white">
                <img
                  src="/images/drone-aerial.jpg"
                  alt="4K aerial roof inspection view"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-6">
                  <h2 className="text-lg font-bold text-slate-900">
                    What’s Included Free
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm text-slate-700">
                    {[
                      '4K high-resolution aerial photos of every slope',
                      'Granule loss, crease & hail-impact screening',
                      'Chimney flashing, boot & gutter seam check',
                      'Written PDF estimate with Good / Better / Best tiers',
                      'Physical CertainTeed & GAF shingle sample boards',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C86428]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl bg-[#0F172A] p-6 text-white">
                <p className="text-xs font-bold tracking-[0.14em] text-[#E3854B] uppercase">
                  Need Immediate Help?
                </p>
                <p className="mt-2 text-lg font-bold">Speak Directly With Our Team</p>
                <a
                  href={COMPANY.phoneHref}
                  className="mt-4 flex h-12 items-center justify-center gap-2 rounded-xl bg-white/10 text-base font-bold text-white ring-1 ring-white/20 transition-colors hover:bg-white/20"
                >
                  <Phone className="h-4 w-4 text-[#E3854B]" />
                  <span className="tabular-nums">{COMPANY.phoneDisplay}</span>
                </a>
                <div className="mt-4 space-y-2 text-xs text-slate-300">
                  <p className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-[#E3854B]" />
                    {COMPANY.hours}
                  </p>
                  <p className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-[#E3854B]" />
                    {COMPANY.emergency}
                  </p>
                  <p className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#E3854B]" />
                    {COMPANY.licenseNote}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
