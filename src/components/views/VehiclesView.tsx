import { useState } from 'react';
import { MessageCircle, ArrowRight, Check } from 'lucide-react';
import { VEHICLES, PageId, buildWhatsAppUrl } from '../../data/travelData';
import { ResilientImage } from '../ResilientImage';
import { BookingPrefill } from '../BookingSection';

interface VehiclesViewProps {
  onNavigate: (page: PageId) => void;
  onStartBooking: (prefill: BookingPrefill) => void;
}

type CategoryFilter = 'all' | 'sedan' | 'mpv' | 'coach';

export function VehiclesView({ onNavigate, onStartBooking }: VehiclesViewProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const filteredVehicles =
    filter === 'all'
      ? VEHICLES
      : VEHICLES.filter((v) => v.category === filter);

  const handleBookVehicle = (vehicleName: string) => {
    onStartBooking({ vehicleName });
    onNavigate('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white">
      <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700 mb-2">Our Vehicles</p>
            <h1
              className="font-display font-bold tracking-tight text-[#0B1F3A] text-balance"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              Clean, air-conditioned fleet for every passenger count
            </h1>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Choose from compact sedans for solo or couple commutes, 7-seater Ertiga &amp; Innova Crysta MPVs for families, or 17-seater Tempo Travellers for group tours.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter vehicles by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start md:self-auto"
          >
            {[
              { id: 'all' as CategoryFilter, label: 'All Fleet' },
              { id: 'sedan' as CategoryFilter, label: 'Sedans' },
              { id: 'mpv' as CategoryFilter, label: '7-Seater MPVs' },
              { id: 'coach' as CategoryFilter, label: 'Tempo Traveller' },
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredVehicles.map((vehicle) => (
            <article
              key={vehicle.id}
              className="border border-slate-200 rounded-xl overflow-hidden bg-white flex flex-col"
            >
              <div className="aspect-[4/3] bg-slate-100 border-b border-slate-200 overflow-hidden">
                <ResilientImage
                  src={vehicle.image}
                  alt={vehicle.alt}
                  fallbackTitle={vehicle.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-1.5 tabular-nums">
                    <span>{vehicle.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{vehicle.seats}</span>
                    <span aria-hidden="true">·</span>
                    <span>{vehicle.luggage}</span>
                    <span aria-hidden="true">·</span>
                    <span>{vehicle.acType}</span>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                    {vehicle.name}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {vehicle.idealFor}
                  </p>

                  <ul className="space-y-1.5 pt-2">
                    {vehicle.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-slate-700"
                      >
                        <Check className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-slate-100 space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                    <div>
                      <p className="text-slate-500">Outstation Tariff</p>
                      <p className="text-sm font-bold text-[#0B1F3A] font-mono tabular-nums mt-0.5">
                        {vehicle.outstationRate}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Mumbai Local Package</p>
                      <p className="text-sm font-bold text-[#0B1F3A] font-mono tabular-nums mt-0.5">
                        {vehicle.localPackage}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleBookVehicle(vehicle.name)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>Book Vehicle</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Eram Tours and Travels, I want to book the ${vehicle.name} (${vehicle.seats}). Please share availability.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
