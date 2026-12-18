import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Flame, Shield, Wind, Eye, RotateCcw } from 'lucide-react';
import { SHINGLE_CATALOG } from '../data/siteData';

export default function ShingleVisualizer({ compact = false }) {
  const [brandKey, setBrandKey] = useState('certainteed');
  const activeBrand = SHINGLE_CATALOG[brandKey];
  const [selectedColorId, setSelectedColorId] = useState(activeBrand.colors[0].id);
  const [showOriginal, setShowOriginal] = useState(false);

  const selectedColor =
    activeBrand.colors.find((c) => c.id === selectedColorId) || activeBrand.colors[0];

  const handleBrandChange = (key) => {
    setBrandKey(key);
    setSelectedColorId(SHINGLE_CATALOG[key].colors[0].id);
    setShowOriginal(false);
  };

  const quoteUrl = `/free-inspection?brand=${encodeURIComponent(
    activeBrand.brand
  )}&color=${encodeURIComponent(selectedColor.name)}&service=${encodeURIComponent(
    'Full Roof Replacement'
  )}`;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_-24px_rgba(15,23,42,0.16)]">
      {/* Top Bar: Brand Switcher */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-[#FAF9F6] px-5 py-4 sm:flex-row sm:items-center sm:px-7">
        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-[#B3541D] uppercase">
            Interactive Shingle Color Visualizer
          </p>
          <h3 className="mt-0.5 text-lg font-bold text-slate-900 sm:text-xl">
            {activeBrand.brand} — {activeBrand.productLine}
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Shingle Manufacturer"
          className="inline-flex shrink-0 rounded-xl bg-slate-200/80 p-1"
        >
          {Object.entries(SHINGLE_CATALOG).map(([key, brand]) => {
            const active = brandKey === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleBrandChange(key)}
                className={`rounded-lg px-4 py-2 text-sm font-bold whitespace-nowrap transition-all duration-150 ${
                  active
                    ? 'bg-[#0F172A] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {brand.brand}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Live Masked House Preview */}
        <div className="relative bg-slate-100 lg:col-span-7 xl:col-span-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <img
              src="/images/visualizer-house.jpg"
              alt={`Colonial home preview with ${activeBrand.brand} ${selectedColor.name} architectural shingles`}
              className="h-full w-full object-cover select-none"
              draggable={false}
            />

            {/* Precision Alpha-Masked Roof Tint Layer */}
            {!showOriginal && (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-all duration-300"
                  style={{
                    backgroundColor: selectedColor.tint,
                    opacity: selectedColor.opacity,
                    mixBlendMode: selectedColor.blend,
                    WebkitMaskImage: "url('/images/visualizer-roof-mask.png')",
                    maskImage: "url('/images/visualizer-roof-mask.png')",
                    WebkitMaskSize: '100% 100%',
                    maskSize: '100% 100%',
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                  }}
                />
                {/* Subtle second color-pass for truer mineral undertone */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-all duration-300"
                  style={{
                    backgroundColor: selectedColor.swatch,
                    opacity: 0.24,
                    mixBlendMode: 'color',
                    WebkitMaskImage: "url('/images/visualizer-roof-mask.png')",
                    maskImage: "url('/images/visualizer-roof-mask.png')",
                    WebkitMaskSize: '100% 100%',
                    maskSize: '100% 100%',
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                  }}
                />
              </>
            )}

            {/* Floating Live Badge */}
            <div className="absolute top-3.5 left-3.5 flex items-center gap-2.5 rounded-xl bg-slate-950/80 px-3.5 py-2 text-white shadow-lg backdrop-blur-md">
              <span
                className="h-4 w-4 shrink-0 rounded-full ring-2 ring-white/80"
                style={{ backgroundColor: showOriginal ? '#8E9499' : selectedColor.swatch }}
              />
              <div className="leading-tight">
                <p className="text-[0.65rem] font-semibold tracking-wider text-slate-300 uppercase">
                  {showOriginal ? 'Original Reference' : activeBrand.brand}
                </p>
                <p className="text-xs font-bold">
                  {showOriginal ? 'Neutral Gray Shingle' : selectedColor.name}
                </p>
              </div>
            </div>

            {/* Hold/Toggle Compare Button */}
            <button
              type="button"
              onClick={() => setShowOriginal((prev) => !prev)}
              className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-2 text-xs font-bold text-slate-900 shadow-md backdrop-blur transition-colors hover:bg-white"
            >
              {showOriginal ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5 text-[#C86428]" />
                  <span>Show {selectedColor.name}</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5 text-[#C86428]" />
                  <span>Compare Original</span>
                </>
              )}
            </button>
          </div>

          {!compact && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-3 text-xs text-slate-600 sm:px-7">
              <span>
                <strong className="text-slate-900">Best Paired With:</strong>{' '}
                {selectedColor.pairsWith}
              </span>
              <span className="text-slate-400">
                Digital color preview · Request physical sample board at inspection
              </span>
            </div>
          )}
        </div>

        {/* Right: Swatches + Spec Card */}
        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-5 xl:col-span-4">
          <div>
            <div className="flex flex-col gap-0.5">
              <p className="text-xs font-bold tracking-[0.14em] text-slate-500 uppercase whitespace-nowrap">
                Select Shingle Color ({activeBrand.colors.length})
              </p>
              <p className="text-xs font-semibold text-[#B3541D] truncate">
                {selectedColor.name} · {selectedColor.undertone}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2">
              {activeBrand.colors.map((color) => {
                const isSelected = color.id === selectedColor.id && !showOriginal;
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => {
                      setSelectedColorId(color.id);
                      setShowOriginal(false);
                    }}
                    className={`group flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all duration-150 ${
                      isSelected
                        ? 'border-[#C86428] bg-[#C86428]/[0.06] ring-1 ring-[#C86428]'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-lg shadow-inner ring-1 ring-black/15"
                      style={{ backgroundColor: color.swatch }}
                    >
                      {isSelected && <Check className="h-3.5 w-3.5 text-white drop-shadow" />}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-xs font-semibold text-slate-900">
                      {color.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Technical Specs */}
            <div className="mt-6 space-y-2.5 rounded-xl bg-[#FAF9F6] p-4 ring-1 ring-[#E5E2D9]">
              <div className="flex items-start gap-2.5 text-xs">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#C86428]" />
                <div>
                  <span className="font-bold text-slate-900">Warranty: </span>
                  <span className="text-slate-600">{activeBrand.warranty}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-xs">
                <Wind className="mt-0.5 h-4 w-4 shrink-0 text-[#C86428]" />
                <div>
                  <span className="font-bold text-slate-900">Wind Rating: </span>
                  <span className="text-slate-600">{activeBrand.windRating}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-xs">
                <Flame className="mt-0.5 h-4 w-4 shrink-0 text-[#C86428]" />
                <div>
                  <span className="font-bold text-slate-900">Fire Rating: </span>
                  <span className="text-slate-600">{activeBrand.fireRating}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              to={quoteUrl}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#C86428] px-5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B3541D]"
            >
              <span>Request Quote: {selectedColor.name}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            {compact && (
              <Link
                to="/residential-roofing#visualizer"
                className="inline-flex h-10 w-full items-center justify-center rounded-xl border border-slate-300 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
              >
                Explore Full Residential Roofing Systems
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
