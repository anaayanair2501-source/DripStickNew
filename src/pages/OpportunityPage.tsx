import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { FRANCHISE_PILLARS } from '../data/dripstickData';
import type { FranchiseEnquiry } from '../types';

interface OpportunityPageProps {
  enquiries: FranchiseEnquiry[];
  onSubmitEnquiry: (enquiry: Omit<FranchiseEnquiry, 'refId' | 'createdAt'>) => FranchiseEnquiry;
}

export function OpportunityPage({ enquiries, onSubmitEnquiry }: OpportunityPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [cityLocation, setCityLocation] = useState('');
  const [investmentRange, setInvestmentRange] = useState('₹12L – ₹18L (Express Kiosk)');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<FranchiseEnquiry | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim() || !cityLocation.trim()) {
      setError('Please complete your name, phone, email, and preferred city/location.');
      return;
    }
    setError('');
    const saved = onSubmitEnquiry({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      cityLocation: cityLocation.trim(),
      investmentRange,
      message: message.trim(),
    });
    setSubmitted(saved);
    setName('');
    setPhone('');
    setEmail('');
    setCityLocation('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Left Value Pillars */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        <div>
          <p className="font-label text-[12px] font-semibold uppercase tracking-[0.14em] text-dark-primary">
            Franchise Opportunity
          </p>
          <h1 className="font-headline text-[42px] leading-[1.05] sm:text-[58px] font-bold tracking-[-0.02em] text-dark-on-surface mt-1 text-balance">
            BRING DRIPSTICK TO YOUR CITY.
          </h1>
          <p className="font-body text-[16px] sm:text-[17px] leading-[1.6] text-dark-on-surface-variant mt-3">
            High-margin street-dessert economics engineered for malls, university hubs, and high-footfall food courts.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {FRANCHISE_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="p-5 rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant"
            >
              <h2 className="font-title text-[16px] font-semibold text-dark-primary">
                {pillar.title}
              </h2>
              <p className="font-body text-[14px] leading-relaxed text-dark-on-surface-variant mt-1">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Partner Enquiry Form */}
      <div className="lg:col-span-7 p-6 sm:p-10 rounded-3xl bg-dark-surface-container-low border border-dark-outline-variant">
        <h2 className="font-headline text-[32px] sm:text-[36px] font-bold text-dark-primary mb-6">
          Franchise Partner Enquiry
        </h2>

        {submitted ? (
          <div className="rounded-2xl bg-dark-surface-container border border-dark-primary p-6 sm:p-8 flex flex-col gap-5">
            <div className="w-11 h-11 rounded-full bg-dark-primary text-dark-on-primary flex items-center justify-center">
              <Check className="w-5 h-5" strokeWidth={2.5} />
            </div>
            <div>
              <p className="font-mono text-[13px] text-dark-primary tabular-nums">
                Application #{submitted.refId} Saved
              </p>
              <h3 className="font-headline text-[28px] text-dark-on-surface mt-1">
                Thank you, {submitted.name}.
              </h3>
              <p className="font-body text-[14px] leading-relaxed text-dark-on-surface-variant mt-2">
                Our expansion desk has logged your interest for{' '}
                <span className="text-dark-on-surface font-medium">{submitted.cityLocation}</span> ({submitted.investmentRange}). Expect our franchise dossier at{' '}
                <span className="text-dark-on-surface font-medium">{submitted.email}</span>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSubmitted(null)}
              className="self-start px-6 py-2.5 rounded-full border border-dark-primary text-dark-primary font-label text-[13px] font-semibold cursor-pointer hover:bg-dark-primary hover:text-dark-on-primary transition-colors"
            >
              Submit Another Application
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-dark-on-surface">
                Name
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Kabir Malhotra"
                className="px-4 py-2.5 rounded-xl bg-dark-surface border border-dark-outline-variant text-dark-on-surface text-[15px] placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-dark-on-surface">
                Phone
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98112 30941"
                className="px-4 py-2.5 rounded-xl bg-dark-surface border border-dark-outline-variant text-dark-on-surface text-[15px] placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-dark-on-surface">
                Email
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="kabir@ventures.in"
                className="px-4 py-2.5 rounded-xl bg-dark-surface border border-dark-outline-variant text-dark-on-surface text-[15px] placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-dark-on-surface">
                City &amp; Preferred Location
              </span>
              <input
                type="text"
                value={cityLocation}
                onChange={(e) => setCityLocation(e.target.value)}
                placeholder="Hyderabad · Jubilee Hills"
                className="px-4 py-2.5 rounded-xl bg-dark-surface border border-dark-outline-variant text-dark-on-surface text-[15px] placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
              />
            </label>
            <label className="sm:col-span-2 flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-dark-on-surface">
                Investment Range
              </span>
              <select
                value={investmentRange}
                onChange={(e) => setInvestmentRange(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-dark-surface border border-dark-outline-variant text-dark-on-surface text-[15px] focus:border-dark-primary focus:outline-none"
              >
                <option>₹12L – ₹18L (Express Kiosk)</option>
                <option>₹18L – ₹28L (High-Street Café)</option>
                <option>₹30L+ (Multi-Unit City Partner)</option>
              </select>
            </label>
            <label className="sm:col-span-2 flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-dark-on-surface">
                Message
              </span>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your retail space or background..."
                className="px-4 py-2.5 rounded-xl bg-dark-surface border border-dark-outline-variant text-dark-on-surface text-[15px] placeholder:text-dark-outline focus:border-dark-primary focus:outline-none resize-none"
              />
            </label>
            {error && (
              <p className="sm:col-span-2 text-[13px] text-amber-300 font-body" role="alert">
                {error}
              </p>
            )}
            <div className="sm:col-span-2 pt-1">
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-[14px] font-semibold uppercase tracking-wide cursor-pointer hover:opacity-90 active:scale-[0.99] transition-all"
              >
                Become A DripStick Partner
              </button>
            </div>
          </form>
        )}

        {enquiries.length > 0 && (
          <div className="mt-8 pt-6 border-t border-dark-outline-variant flex flex-col gap-3">
            <p className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-dark-on-surface-variant">
              Saved Partner Applications
            </p>
            <div className="flex flex-col gap-2.5">
              {enquiries.slice(0, 3).map((enq) => (
                <div
                  key={enq.refId}
                  className="px-4 py-3 rounded-xl bg-dark-surface border border-dark-outline-variant flex items-center justify-between gap-4 text-[13px]"
                >
                  <div className="min-w-0">
                    <p className="text-dark-on-surface font-medium truncate">
                      {enq.name} · {enq.cityLocation}
                    </p>
                    <p className="text-dark-on-surface-variant truncate">{enq.investmentRange}</p>
                  </div>
                  <span className="font-mono text-dark-primary tabular-nums shrink-0">
                    #{enq.refId}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
