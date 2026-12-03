import { useEffect, useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Copy,
  Check,
  MessageCircle,
  CheckCircle2,
  Calendar,
  AlertCircle,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  VEHICLES,
  SERVICES,
  buildWhatsAppUrl,
} from '../data/travelData';

export interface BookingPrefill {
  vehicleName?: string;
  tripType?: string;
  pickup?: string;
  drop?: string;
  date?: string;
}

interface BookingSectionProps {
  prefill?: BookingPrefill | null;
  compactHeader?: boolean;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  tripType: string;
  vehicle: string;
  pickup: string;
  drop: string;
  date: string;
  time: string;
  passengers: string;
  notes: string;
}

interface ConfirmedBooking extends FormState {
  referenceId: string;
  submittedAt: string;
}

const DEFAULT_DATE = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
};

export function BookingSection({ prefill, compactHeader = false }: BookingSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    tripType: prefill?.tripType || SERVICES[0].tripType,
    vehicle: prefill?.vehicleName || VEHICLES[0].name,
    pickup: prefill?.pickup || '',
    drop: prefill?.drop || '',
    date: prefill?.date || DEFAULT_DATE(),
    time: '08:00',
    passengers: '4',
    notes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | 'address' | null>(null);

  useEffect(() => {
    if (prefill) {
      setForm((prev) => ({
        ...prev,
        tripType: prefill.tripType || prev.tripType,
        vehicle: prefill.vehicleName || prev.vehicle,
        pickup: prefill.pickup ?? prev.pickup,
        drop: prefill.drop ?? prev.drop,
        date: prefill.date || prev.date,
      }));
      setConfirmed(null);
    }
  }, [prefill]);

  const handleCopy = async (text: string, field: 'phone' | 'email' | 'address') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit mobile or WhatsApp number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.pickup.trim()) {
      nextErrors.pickup = 'Enter your pickup area or landmark.';
    }
    if (!form.drop.trim()) {
      nextErrors.drop = 'Enter your destination or drop location.';
    }
    if (!form.date) {
      nextErrors.date = 'Select a travel date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildBookingMessage = (refId?: string) => {
    const lines = [
      `Hello Eram Tours and Travels,`,
      refId ? `Booking Ref: ${refId}` : `New Ride Booking Request:`,
      `Name: ${form.name.trim() || 'Traveler'}`,
      `Phone: ${form.phone.trim() || 'Not provided'}`,
      `Service: ${form.tripType}`,
      `Vehicle: ${form.vehicle}`,
      `Pickup: ${form.pickup.trim() || 'Mumbai'}`,
      `Drop / Destination: ${form.drop.trim() || 'To be confirmed'}`,
      `Date & Time: ${form.date} at ${form.time}`,
      `Passengers: ${form.passengers}`,
      form.notes.trim() ? `Notes: ${form.notes.trim()}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const refId = `ETT-${Math.floor(100000 + Math.random() * 900000)}`;
    const record: ConfirmedBooking = {
      ...form,
      referenceId: refId,
      submittedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('eram_bookings') || '[]');
      localStorage.setItem('eram_bookings', JSON.stringify([record, ...existing].slice(0, 5)));
    } catch {
      // Ignore storage errors
    }

    setConfirmed(record);
  };

  const handleWhatsAppBooking = () => {
    if (!validate()) return;
    const url = buildWhatsAppUrl(buildBookingMessage(confirmed?.referenceId));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const inputBase =
    'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20 transition-colors';

  return (
    <section
      id="booking-contact"
      aria-labelledby="booking-heading"
      className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {!compactHeader && (
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-blue-700 mb-2">
              24/7 Dispatch &amp; Enquiries
            </p>
            <h2
              id="booking-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] text-balance"
            >
              Book online or confirm directly on WhatsApp
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Submit your journey details below for an immediate booking reference, or send your trip straight to our Mumbai dispatch desk on WhatsApp.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-6">
              <div>
                <h3 className="font-display text-xl font-bold text-[#0B1F3A]">
                  {BUSINESS_INFO.name}
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  {BUSINESS_INFO.hours}
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-slate-100">
                {/* Phone */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <Phone className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500">Phone &amp; WhatsApp</p>
                      <a
                        href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
                        className="text-base font-semibold text-[#0B1F3A] hover:text-blue-700 font-mono tabular-nums"
                      >
                        {BUSINESS_INFO.phoneRaw}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(BUSINESS_INFO.phoneRaw, 'phone')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-blue-700 bg-slate-50 hover:bg-blue-50 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Email */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <Mail className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500">Email Address</p>
                      <a
                        href={`mailto:${BUSINESS_INFO.email}`}
                        className="text-sm sm:text-base font-semibold text-[#0B1F3A] hover:text-blue-700 break-all"
                      >
                        {BUSINESS_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(BUSINESS_INFO.email, 'email')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-blue-700 bg-slate-50 hover:bg-blue-50 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Address */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <MapPin className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-slate-500">Mumbai Office</p>
                      <p className="text-sm text-slate-700 leading-relaxed mt-0.5">
                        {BUSINESS_INFO.address}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(BUSINESS_INFO.address, 'address')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-blue-700 bg-slate-50 hover:bg-blue-50 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'address' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0B1F3A] hover:bg-slate-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {BUSINESS_INFO.phoneRaw}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Eram Tours and Travels, I want to enquire about cab availability and rates.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Quick WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Service Guarantee Summary */}
            <div className="bg-[#0B1F3A] text-white rounded-xl p-6 space-y-3">
              <h4 className="font-display text-lg font-semibold">
                Why passengers book directly with us
              </h4>
              <ul className="space-y-2 text-sm text-slate-200">
                <li>· Verified Mumbai chauffeurs with route expertise across Maharashtra</li>
                <li>· Clear per-km &amp; package fares shared before dispatch</li>
                <li>· Sanitized air-conditioned Sedans, Ertiga, Innova Crysta &amp; Tempo Travellers</li>
                <li>· On-time airport &amp; railway pickup commitment 24/7</li>
              </ul>
            </div>
          </div>

          {/* Online + WhatsApp Booking Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              {confirmed ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-3 pb-5 border-b border-slate-200">
                    <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-emerald-700">
                        Booking Enquiry Recorded · {confirmed.submittedAt}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-[#0B1F3A] mt-1">
                        Reference <span className="font-mono tabular-nums">{confirmed.referenceId}</span>
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        Send this reference directly to our WhatsApp desk for instant driver allocation or call <span className="font-mono font-semibold">{BUSINESS_INFO.phoneRaw}</span>.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-slate-50 rounded-lg p-4 border border-slate-200">
                    <div>
                      <dt className="text-xs text-slate-500">Passenger</dt>
                      <dd className="font-semibold text-slate-900 mt-0.5">{confirmed.name}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Contact Number</dt>
                      <dd className="font-semibold text-slate-900 font-mono tabular-nums mt-0.5">{confirmed.phone}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Service &amp; Vehicle</dt>
                      <dd className="font-semibold text-slate-900 mt-0.5">
                        {confirmed.tripType} · {confirmed.vehicle}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Schedule</dt>
                      <dd className="font-semibold text-slate-900 font-mono tabular-nums mt-0.5">
                        {confirmed.date} · {confirmed.time}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-slate-500">Route</dt>
                      <dd className="font-semibold text-slate-900 mt-0.5">
                        {confirmed.pickup} → {confirmed.drop}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(buildBookingMessage(confirmed.referenceId))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Confirm on WhatsApp Now</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmed(null)}
                      className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      Book Another Ride
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#0B1F3A]">
                        Ride Reservation Form
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Instant confirmation via online form or WhatsApp dispatch
                      </p>
                    </div>
                    <span className="text-xs font-medium text-blue-700">
                      Zero Booking Fee
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Shoeb Shaikh"
                        className={inputBase}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Mobile / WhatsApp Number *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="10-digit mobile number"
                        className={`${inputBase} font-mono tabular-nums`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="booking-trip" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Service Type
                      </label>
                      <select
                        id="booking-trip"
                        value={form.tripType}
                        onChange={(e) => setForm({ ...form, tripType: e.target.value })}
                        className={inputBase}
                      >
                        {SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.tripType}>
                            {svc.tripType}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="booking-vehicle" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Preferred Vehicle
                      </label>
                      <select
                        id="booking-vehicle"
                        value={form.vehicle}
                        onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                        className={inputBase}
                      >
                        {VEHICLES.map((v) => (
                          <option key={v.id} value={v.name}>
                            {v.name} ({v.seats})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="booking-passengers" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Passengers
                      </label>
                      <select
                        id="booking-passengers"
                        value={form.passengers}
                        onChange={(e) => setForm({ ...form, passengers: e.target.value })}
                        className={`${inputBase} font-mono tabular-nums`}
                      >
                        {['1', '2', '3', '4', '5', '6', '7', '8–12', '13–17'].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === '1' ? 'Passenger' : 'Passengers'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-pickup" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Pickup Location *
                      </label>
                      <input
                        id="booking-pickup"
                        type="text"
                        value={form.pickup}
                        onChange={(e) => setForm({ ...form, pickup: e.target.value })}
                        placeholder="e.g. Dharavi 90 Feet Road / Bandra West"
                        className={inputBase}
                      />
                      {errors.pickup && (
                        <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.pickup}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-drop" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Drop / Destination *
                      </label>
                      <input
                        id="booking-drop"
                        type="text"
                        value={form.drop}
                        onChange={(e) => setForm({ ...form, drop: e.target.value })}
                        placeholder="e.g. Mumbai Airport T2 / Pune / Lonavala"
                        className={inputBase}
                      />
                      {errors.drop && (
                        <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.drop}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="booking-date" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Pickup Date *
                      </label>
                      <div className="relative">
                        <input
                          id="booking-date"
                          type="date"
                          value={form.date}
                          onChange={(e) => setForm({ ...form, date: e.target.value })}
                          className={`${inputBase} font-mono tabular-nums`}
                        />
                      </div>
                      {errors.date && (
                        <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.date}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-time" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Pickup Time
                      </label>
                      <input
                        id="booking-time"
                        type="time"
                        value={form.time}
                        onChange={(e) => setForm({ ...form, time: e.target.value })}
                        className={`${inputBase} font-mono tabular-nums`}
                      />
                    </div>

                    <div>
                      <label htmlFor="booking-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Email (Optional)
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className={inputBase}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="booking-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Trip Notes (Luggage, Flight No., Return Date)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Optional flight number, multiple pickup stops, or round-trip duration..."
                      className={inputBase}
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Submit Online Booking</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleWhatsAppBooking}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Book on WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
