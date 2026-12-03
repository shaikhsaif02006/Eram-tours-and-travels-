import { useState } from 'react';
import {
  Phone,
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Clock,
  MapPin,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  HERO_IMAGE,
  SERVICES,
  VEHICLES,
  POPULAR_ROUTES,
  TESTIMONIALS,
  PageId,
  buildWhatsAppUrl,
} from '../../data/travelData';
import { ResilientImage } from '../ResilientImage';
import { BookingPrefill, BookingSection } from '../BookingSection';

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
  onStartBooking: (prefill: BookingPrefill) => void;
  bookingPrefill: BookingPrefill | null;
}

export function HomeView({
  onNavigate,
  onStartBooking,
  bookingPrefill,
}: HomeViewProps) {
  const [quickPickup, setQuickPickup] = useState('');
  const [quickDrop, setQuickDrop] = useState('');
  const [quickVehicle, setQuickVehicle] = useState(VEHICLES[0].name);
  const [quickDate, setQuickDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });

  const handleQuickContinue = (e: React.FormEvent) => {
    e.preventDefault();
    onStartBooking({
      pickup: quickPickup || 'Mumbai',
      drop: quickDrop || 'Outstation / Airport',
      vehicleName: quickVehicle,
      date: quickDate,
    });
    const el = document.getElementById('booking-contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQuickWhatsApp = () => {
    const msg = `Hello Eram Tours and Travels,\nI want to book a ${quickVehicle}.\nPickup: ${
      quickPickup || 'Mumbai'
    }\nDrop: ${quickDrop || 'To be confirmed'}\nDate: ${quickDate}`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6 py-2">
              <div className="text-sm font-medium text-blue-700">
                {BUSINESS_INFO.city} · 24/7 Chauffeur-Driven Fleet
              </div>

              <h1
                className="font-display font-bold tracking-tight text-[#0B1F3A] text-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)' }}
              >
                Your Journey, Our Responsibility!
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Comfortable rides, reliable travel, and memorable journeys across Mumbai, Airport T1 &amp; T2, Pune, Lonavala, Shirdi, and Goa.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#booking-contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Book a Ride</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-slate-300 hover:border-blue-700 hover:text-blue-700 text-[#0B1F3A] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4" />
                  <span className="font-mono tabular-nums">Call {BUSINESS_INFO.phoneRaw}</span>
                </a>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-700" />
                  Verified Local Chauffeurs
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-blue-700" />
                  On-Time Airport Transfers
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-blue-700" />
                  Dharavi, Mumbai Dispatch
                </span>
              </div>
            </div>

            {/* Right Hero Photography */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 min-h-[280px] lg:min-h-[420px]">
                <ResilientImage
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  fallbackTitle="Eram Tours and Travels — Mumbai Fleet"
                  className="w-full h-full object-cover lg:h-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/35 to-transparent p-6 text-white">
                  <p className="text-xs font-medium text-blue-200">
                    Sedans · 7-Seater Ertiga &amp; Innova Crysta · 17-Seater Tempo Traveller
                  </p>
                  <p className="font-display text-lg font-semibold mt-0.5">
                    Clean AC vehicles ready for immediate Mumbai &amp; outstation dispatch
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Quick Trip Dispatcher Bar below Hero Split */}
          <form
            onSubmit={handleQuickContinue}
            className="mt-8 bg-[#0B1F3A] text-white rounded-xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end"
          >
            <div className="lg:col-span-3">
              <label htmlFor="quick-pickup" className="block text-xs font-medium text-blue-200 mb-1">
                Pickup Area
              </label>
              <input
                id="quick-pickup"
                type="text"
                value={quickPickup}
                onChange={(e) => setQuickPickup(e.target.value)}
                placeholder="e.g. Dharavi, Bandra, T2 Airport"
                className="w-full rounded-lg bg-white/10 border border-white/20 px-3 py-2.5 text-sm text-white placeholder:text-slate-300 focus:outline-none focus:border-blue-400"
              />
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="quick-drop" className="block text-xs font-medium text-blue-200 mb-1">
                Drop / Destination
              </label>
              <input
                id="quick-drop"
                type="text"
                value={quickDrop}
                onChange={(e) => setQuickDrop(e.target.value)}
                placeholder="e.g. Pune, Lonavala, Shirdi"
                className="w-full rounded-lg bg-white/10 border border-white/20 px-3 py-2.5 text-sm text-white placeholder:text-slate-300 focus:outline-none focus:border-blue-400"
              />
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="quick-vehicle" className="block text-xs font-medium text-blue-200 mb-1">
                Vehicle
              </label>
              <select
                id="quick-vehicle"
                value={quickVehicle}
                onChange={(e) => setQuickVehicle(e.target.value)}
                className="w-full rounded-lg bg-[#132C4E] border border-white/20 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-400"
              >
                {VEHICLES.map((v) => (
                  <option key={v.id} value={v.name}>
                    {v.categoryLabel}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="quick-date" className="block text-xs font-medium text-blue-200 mb-1">
                Travel Date
              </label>
              <input
                id="quick-date"
                type="date"
                value={quickDate}
                onChange={(e) => setQuickDate(e.target.value)}
                className="w-full rounded-lg bg-white/10 border border-white/20 px-3 py-2.5 text-sm text-white font-mono tabular-nums focus:outline-none focus:border-blue-400"
              />
            </div>

            <div className="lg:col-span-2 flex gap-2">
              <button
                type="submit"
                className="flex-1 px-3 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Continue
              </button>
              <button
                type="button"
                onClick={handleQuickWhatsApp}
                title="Send directly via WhatsApp"
                aria-label="Send directly via WhatsApp"
                className="px-3 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-colors shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 2. About Us Summary Strip */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-sm font-semibold text-blue-700">About Eram Tours and Travels</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] text-balance">
              Dependable travel rooted in Mumbai hospitality
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Operating from Dharavi 90 Feet Road, Eram Tours and Travels serves families, corporate teams, and airport passengers across Mumbai. Every vehicle in our fleet undergoes regular mechanical inspection, deep interior cleaning before departure, and transparent tariff calculation—so you travel with complete peace of mind.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  onNavigate('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors"
              >
                <span>Read our full story &amp; safety standards</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tabular-nums">
                24/7
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Airport &amp; emergency cab dispatch across Mumbai
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tabular-nums">
                4–17
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Passenger seating options from Sedan to Tempo Traveller
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tabular-nums">
                15 min
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Early arrival standard before scheduled pickup time
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tabular-nums">
                100%
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Upfront fare clarity with zero surge pricing
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Services — Asymmetric Editorial Bento Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-blue-700 mb-2">Our Services</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] text-balance">
                Tailored rides for every Mumbai and outstation itinerary
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              <span>View all 6 services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SERVICES.slice(0, 4).map((service, index) => {
              const isWide = index === 0 || index === 3;
              return (
                <div
                  key={service.id}
                  className={`${
                    isWide ? 'md:col-span-2' : 'md:col-span-1'
                  } bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-5`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-sm font-semibold text-blue-700 tabular-nums">
                        {service.number}.
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {service.rateNote}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0B1F3A]">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        onStartBooking({ tripType: service.tripType });
                        document
                          .getElementById('booking-contact')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors"
                    >
                      <span>Book this service</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Our Vehicles Showcase */}
      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-blue-700 mb-2">Our Vehicles</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] text-balance">
                Well-maintained cars and group coaches
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate('vehicles');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              <span>Compare full fleet specs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VEHICLES.map((vehicle) => (
              <article
                key={vehicle.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                  <ResilientImage
                    src={vehicle.image}
                    alt={vehicle.alt}
                    fallbackTitle={vehicle.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-1.5 tabular-nums">
                      <span>{vehicle.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{vehicle.seats}</span>
                      <span aria-hidden="true">·</span>
                      <span>{vehicle.luggage}</span>
                      <span aria-hidden="true">·</span>
                      <span>{vehicle.acType}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0B1F3A]">
                      {vehicle.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {vehicle.idealFor}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-slate-600 tabular-nums">
                      <span className="font-semibold text-[#0B1F3A] text-sm">
                        {vehicle.outstationRate}
                      </span>{' '}
                      outstation · {vehicle.localPackage}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onStartBooking({ vehicleName: vehicle.name });
                        document
                          .getElementById('booking-contact')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Select Vehicle</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Popular Outstation Routes & Passenger Proof */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
          {/* Routes Table */}
          <div>
            <div className="max-w-2xl mb-8">
              <p className="text-sm font-semibold text-blue-700 mb-2">Popular Corridors</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#0B1F3A]">
                Frequently booked routes from Mumbai
              </h2>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3.5 px-4">Route</th>
                    <th className="py-3.5 px-4">Approx. Distance</th>
                    <th className="py-3.5 px-4">Travel Time</th>
                    <th className="py-3.5 px-4">Sedan Starting Fare</th>
                    <th className="py-3.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {POPULAR_ROUTES.map((route) => (
                    <tr key={route.id} className="hover:bg-slate-50/70 transition-colors">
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
                            document
                              .getElementById('booking-contact')
                              ?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap"
                        >
                          Book Route
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Testimonials */}
          <div>
            <div className="max-w-2xl mb-8">
              <p className="text-sm font-semibold text-blue-700 mb-2">Passenger Feedback</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#0B1F3A]">
                Trusted by families and corporate teams across Mumbai
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-4"
                >
                  <p className="text-sm text-slate-700 leading-relaxed">
                    “{item.quote}”
                  </p>
                  <footer className="pt-4 border-t border-slate-200">
                    <p className="text-sm font-bold text-[#0B1F3A]">{item.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {item.role} · {item.route}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Direct Booking & Contact Section */}
      <BookingSection prefill={bookingPrefill} />
    </div>
  );
}
