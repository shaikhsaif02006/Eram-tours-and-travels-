import { useState } from 'react';
import { Phone, Mail, MapPin, Copy, Check, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, PageId, buildWhatsAppUrl } from '../data/travelData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored cleanly in non-HTTPS environments
    }
  };

  const handleLink = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappHref = buildWhatsAppUrl(
    `Hello Eram Tours and Travels, I would like to enquire about booking a cab.`
  );

  return (
    <footer className="bg-[#0B1F3A] text-slate-200 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-800">
          {/* Brand summary */}
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-display text-xl font-bold text-white tracking-tight">
              {BUSINESS_INFO.name}
            </h2>
            <p className="text-blue-200 font-medium text-sm">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="text-slate-300 text-sm leading-relaxed max-w-md">
              Trusted Mumbai car rentals, airport transfers, outstation family tours, and Tempo Traveller group travel operated 24/7 from Dharavi, Mumbai.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Booking</span>
              </a>
            </div>
          </div>

          {/* Navigation pages */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Website Pages</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home' as PageId, label: 'Home' },
                { id: 'about' as PageId, label: 'About Us' },
                { id: 'services' as PageId, label: 'Our Services' },
                { id: 'vehicles' as PageId, label: 'Our Vehicles' },
                { id: 'gallery' as PageId, label: 'Gallery' },
                { id: 'contact' as PageId, label: 'Contact Us' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleLink(item.id)}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info with copy actions */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold text-white">Office &amp; Dispatch</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start justify-between gap-2">
                <a
                  href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
                  className="flex items-center gap-2.5 text-slate-200 hover:text-white font-mono tabular-nums"
                >
                  <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>{BUSINESS_INFO.phoneRaw}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(BUSINESS_INFO.phoneRaw, 'phone')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 rounded transition-colors whitespace-nowrap shrink-0"
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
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

              <div className="flex items-start justify-between gap-2">
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-center gap-2.5 text-slate-200 hover:text-white break-all"
                >
                  <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(BUSINESS_INFO.email, 'email')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 rounded transition-colors whitespace-nowrap shrink-0"
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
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

              <div className="flex items-start gap-2.5 text-slate-300 leading-relaxed">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>{BUSINESS_INFO.hours}</p>
        </div>
      </div>
    </footer>
  );
}
