import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  SERVICES,
  POPULAR_ROUTES,
  PageId,
  buildWhatsAppUrl,
} from '../../data/travelData';
import { BookingPrefill } from '../BookingSection';

interface ServicesViewProps {
  onNavigate: (page: PageId) => void;
  onStartBooking: (prefill: BookingPrefill) => void;
}

export function ServicesView({ onNavigate, onStartBooking }: ServicesViewProps) {
  const handleBookService = (tripType: string) => {
    onStartBooking({ tripType });
    onNavigate('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white">
      <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 max-w-3xl">
          <p className="text-sm font-semibold text-blue-700 mb-2">Our Services</p>
          <h1
            className="font-display font-bold tracking-tight text-[#0B1F3A] text-balance"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
          >
            Comprehensive ground transport from Mumbai to anywhere in India
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            From 30-minute airport pickups to multi-day family pilgrimages and corporate fleet retainers, every service comes with verified chauffeurs and clear rates.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-sm font-semibold text-blue-700 tabular-nums">
                      {service.number}.
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {service.rateNote}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                    {service.title}
                  </h2>
                  <p className="text-sm font-medium text-slate-800 leading-relaxed">
                    {service.summary}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.details}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleBookService(service.tripType)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Book Online</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Eram Tours and Travels, I would like a quote for ${service.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 hover:border-emerald-700 hover:text-emerald-700 text-slate-700 text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Quote</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Outstation Routes Benchmark */}
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] mb-6">
              Popular Outstation Routes from Mumbai
            </h2>
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3.5 px-4">Corridor</th>
                    <th className="py-3.5 px-4">Approx. Distance</th>
                    <th className="py-3.5 px-4">Estimated Drive</th>
                    <th className="py-3.5 px-4">Sedan Starting Fare</th>
                    <th className="py-3.5 px-4 text-right">Booking</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {POPULAR_ROUTES.map((route) => (
                    <tr key={route.id} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-4 font-semibold text-[#0B1F3A]">
                        {route.from} → {route.to}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 font-mono tabular-nums">
                        {route.distanceKm}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 tabular-nums">
                        {route.driveTime}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-blue-700 font-mono tabular-nums">
                        {route.startingFare}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            onStartBooking({
                              tripType: 'Outstation Trip',
                              pickup: route.from,
                              drop: route.to,
                            });
                            onNavigate('contact');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap"
                        >
                          Reserve Route
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
