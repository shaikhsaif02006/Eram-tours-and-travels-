import { BookingPrefill, BookingSection } from '../BookingSection';

interface ContactViewProps {
  bookingPrefill: BookingPrefill | null;
}

export function ContactView({ bookingPrefill }: ContactViewProps) {
  return (
    <div className="bg-white">
      <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 max-w-3xl">
          <p className="text-sm font-semibold text-blue-700 mb-2">Contact Us</p>
          <h1
            className="font-display font-bold tracking-tight text-[#0B1F3A] text-balance"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
          >
            Book your cab or reach our Mumbai dispatch desk
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Reserve online for instant booking confirmation, or message us directly on WhatsApp for fast vehicle quotes and driver allocation.
          </p>
        </div>
      </section>

      <BookingSection prefill={bookingPrefill} compactHeader />
    </div>
  );
}
