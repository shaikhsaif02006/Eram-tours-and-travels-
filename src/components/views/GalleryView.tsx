import { useEffect, useState } from 'react';
import { X, Expand } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem, PageId } from '../../data/travelData';
import { ResilientImage } from '../ResilientImage';

interface GalleryViewProps {
  onNavigate: (page: PageId) => void;
}

type GalleryFilter = 'all' | 'fleet' | 'journeys';

export function GalleryView({ onNavigate }: GalleryViewProps) {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const items =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <div className="bg-white">
      <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700 mb-2">Gallery</p>
            <h1
              className="font-display font-bold tracking-tight text-[#0B1F3A] text-balance"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              Our fleet and Maharashtra road journeys
            </h1>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              A look at our sedans, family MPVs, Tempo Travellers, and popular coastal and mountain highway corridors.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter gallery photos"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start md:self-auto"
          >
            {[
              { id: 'all' as GalleryFilter, label: 'All Photos' },
              { id: 'fleet' as GalleryFilter, label: 'Fleet Showcase' },
              { id: 'journeys' as GalleryFilter, label: 'Routes & Journeys' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-white text-[#0B1F3A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className={`group text-left border border-slate-200 rounded-xl overflow-hidden bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                  item.aspect === 'wide' ? 'md:col-span-2' : 'md:col-span-1'
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-slate-100 ${
                    item.aspect === 'wide' ? 'aspect-[16/9] max-h-[440px] w-full' : 'aspect-[4/3] w-full'
                  }`}
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="absolute top-3 right-3 bg-[#0B1F3A]/80 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-4 h-4" />
                  </div>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="text-xs font-medium text-blue-700 flex items-center gap-1.5">
                    <span>{item.category === 'fleet' ? 'Fleet' : 'Journey'}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.location}</span>
                  </div>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-[#0B1F3A] mt-1">
                    {item.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-12 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-bold text-[#0B1F3A]">
                Planning a family trip or airport pickup?
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Book any vehicle from our gallery directly online or via WhatsApp.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-5 py-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Book a Ride
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Dialog */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden border border-slate-200"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-blue-700">{selected.location}</p>
                <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close photo preview"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-100 max-h-[70vh] overflow-hidden">
              <ResilientImage
                src={selected.image}
                alt={selected.alt}
                fallbackTitle={selected.title}
                className="w-full h-full max-h-[70vh] object-contain mx-auto"
              />
            </div>
            <div className="px-5 py-4 text-sm text-slate-600">
              {selected.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
