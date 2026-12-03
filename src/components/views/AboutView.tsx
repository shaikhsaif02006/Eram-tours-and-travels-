import { ArrowRight, ShieldCheck, Clock, Award, MapPin } from 'lucide-react';
import { BUSINESS_INFO, HERO_IMAGE, PageId } from '../../data/travelData';
import { ResilientImage } from '../ResilientImage';

interface AboutViewProps {
  onNavigate: (page: PageId) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="bg-white">
      <section className="py-12 sm:py-16 border-b border-slate-200 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-semibold text-blue-700">About Us</p>
            <h1
              className="font-display font-bold tracking-tight text-[#0B1F3A] text-balance"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              Built on reliability, clean vehicles, and local Mumbai accountability
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Headquartered at 90 Feet Road, Dharavi, {BUSINESS_INFO.name} provides punctual city, airport, and highway car rentals across Mumbai and Maharashtra. Our philosophy is simple: <strong className="text-[#0B1F3A]">{BUSINESS_INFO.tagline}</strong>
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  onNavigate('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors"
              >
                <span>Plan Your Trip</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('vehicles');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 hover:border-blue-700 text-[#0B1F3A] text-sm font-semibold transition-colors"
              >
                <span>Explore Our Vehicles</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle="Eram Tours and Travels Mumbai"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-slate-200 rounded-xl p-6 space-y-3">
              <ShieldCheck className="w-6 h-6 text-blue-700" />
              <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
                01. Verified Chauffeurs
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every driver is background-checked, licensed for commercial tourist vehicles, and experienced in Mumbai traffic as well as Western Ghats highway routes.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-6 space-y-3">
              <Clock className="w-6 h-6 text-blue-700" />
              <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
                02. Punctual Dispatch
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Whether your flight lands at Terminal 2 at 3:00 AM or your family departs for Shirdi at dawn, our driver details are shared ahead of time with 15-minute early arrival.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-6 space-y-3">
              <Award className="w-6 h-6 text-blue-700" />
              <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
                03. Transparent Billing
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                No algorithmic surge pricing. Per-kilometer rates, 8-hour local slabs, driver allowances, and Fastag tolls are communicated clearly before your journey begins.
              </p>
            </div>
          </div>

          <div className="bg-[#0B1F3A] text-white rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sm text-blue-200 font-medium">
                <MapPin className="w-4 h-4" />
                <span>Mumbai Dispatch Office</span>
              </div>
              <h3 className="font-display text-2xl font-bold">
                Visit or contact our Dharavi office anytime
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {BUSINESS_INFO.address} · Phone: <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneRaw}</span> · Email: {BUSINESS_INFO.email}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
