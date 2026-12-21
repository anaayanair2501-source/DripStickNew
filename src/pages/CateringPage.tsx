import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { ASSETS, CATERING_PACKAGES } from '../data/dripstickData';
import type { CateringEnquiry } from '../types';
import { SafeImage } from '../components/SafeImage';

interface CateringPageProps {
  enquiries: CateringEnquiry[];
  onSubmitEnquiry: (enquiry: Omit<CateringEnquiry, 'refId' | 'createdAt'>) => CateringEnquiry;
}

export function CateringPage({ enquiries, onSubmitEnquiry }: CateringPageProps) {
  const [guestCount, setGuestCount] = useState(350);
  const [selectedPkgId, setSelectedPkgId] = useState(CATERING_PACKAGES[1].id);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [eventType, setEventType] = useState('Corporate Event');
  const [eventDate, setEventDate] = useState('');
  const [locationAndGuests, setLocationAndGuests] = useState('');
  const [contact, setContact] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<CateringEnquiry | null>(null);

  const recommendedPkg =
    guestCount <= 220
      ? CATERING_PACKAGES[0]
      : guestCount <= 550
        ? CATERING_PACKAGES[1]
        : CATERING_PACKAGES[2];

  const estHours = guestCount <= 220 ? 3 : guestCount <= 550 ? 4 : 6;
  const estArtists = guestCount <= 220 ? 2 : guestCount <= 550 ? 3 : 5;
  const estBudgetLow = Math.round((guestCount * 175) / 1000) * 1000;
  const estBudgetHigh = Math.round((guestCount * 225) / 1000) * 1000;

  const handleUseEstimate = () => {
    setSelectedPkgId(recommendedPkg.id);
    setEventType(recommendedPkg.eventType);
    setLocationAndGuests(`Mumbai · ~${guestCount} guests`);
    const formEl = document.getElementById('catering-form-section');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleSelectPackage = (pkgId: string) => {
    const pkg = CATERING_PACKAGES.find((p) => p.id === pkgId);
    if (!pkg) return;
    setSelectedPkgId(pkg.id);
    setEventType(pkg.eventType);
    setGuestCount(pkg.id === 'campus-private' ? 150 : pkg.id === 'corporate-weddings' ? 350 : 800);
    if (!locationAndGuests) {
      setLocationAndGuests(`Mumbai · ${pkg.guestHint}`);
    }
    const formEl = document.getElementById('catering-form-section');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !eventDate) {
      setError('Please enter your name, preferred event date, and phone or email.');
      return;
    }
    setError('');
    const pkg = CATERING_PACKAGES.find((p) => p.id === selectedPkgId) || recommendedPkg;
    const saved = onSubmitEnquiry({
      name: name.trim(),
      company: company.trim() || 'Private Event',
      eventType,
      eventDate,
      locationAndGuests: locationAndGuests.trim() || pkg.guestHint,
      contact: contact.trim(),
      packageName: pkg.title,
    });
    setSubmitted(saved);
    setName('');
    setCompany('');
    setEventDate('');
    setLocationAndGuests('');
    setContact('');
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-6 py-12 flex flex-col gap-12">
      {/* Hero Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <p className="font-label text-[12px] font-semibold uppercase tracking-[0.14em] text-dark-primary">
            Private &amp; Festival Catering
          </p>
          <h1 className="font-headline text-[42px] leading-[1.05] sm:text-[60px] lg:text-[66px] font-bold tracking-[-0.02em] text-dark-on-surface text-balance">
            WE DON&apos;T JUST CATER. WE SHOW UP.
          </h1>
          <p className="font-body text-[16px] sm:text-[17px] leading-[1.6] text-dark-on-surface-variant max-w-[54ch]">
            Make your event drip. Live cone-waffle bars for college festivals, corporate socials, weddings, brand activations, and pop-ups.
          </p>
        </div>

        {/* Live event collage visual */}
        <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-dark-outline-variant bg-dark-surface-container-low relative">
          <div className="grid grid-cols-12 h-72 sm:h-80">
            <div className="col-span-7 overflow-hidden">
              <SafeImage
                src={ASSETS.storyPouringChocolate}
                alt="Live Belgian chocolate pouring station"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-5 overflow-hidden border-l border-dark-outline-variant">
              <SafeImage
                src={ASSETS.storyFriendsEnjoying}
                alt="Guests enjoying DripStick waffles at a live evening event"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-6 py-4">
            <p className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-dark-primary">
              Live Dual-Station Bar
            </p>
            <p className="font-body text-[13px] text-dark-on-surface mt-0.5">
              Warm couverture kettles, custom branded sleeves, and on-site waffle artists.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Live Event Bar Estimator */}
      <section className="p-6 sm:p-8 rounded-3xl bg-dark-surface-container border border-dark-outline-variant cocoa-grain flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-label text-[12px] font-semibold uppercase tracking-[0.14em] text-dark-primary">
              Live Bar Estimator
            </p>
            <h2 className="font-headline text-[30px] sm:text-[36px] font-bold text-dark-on-surface mt-1">
              Size Your Dessert Station
            </h2>
          </div>
          <p className="font-mono text-[28px] sm:text-[32px] text-dark-primary font-medium tabular-nums">
            {guestCount} <span className="text-[14px] font-body text-dark-on-surface-variant">guests</span>
          </p>
        </div>

        <input
          type="range"
          min={80}
          max={1200}
          step={10}
          value={guestCount}
          onChange={(e) => setGuestCount(Number(e.target.value))}
          aria-label="Estimated guest count"
          className="w-full accent-[#E5B47B] cursor-pointer"
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 pt-4 border-t border-dark-outline-variant">
          <div>
            <p className="font-label text-[11px] uppercase tracking-[0.12em] text-dark-on-surface-variant">
              Recommended Tier
            </p>
            <p className="font-headline text-[24px] font-semibold text-dark-on-surface mt-0.5">
              {recommendedPkg.title}
            </p>
          </div>
          <div>
            <p className="font-label text-[11px] uppercase tracking-[0.12em] text-dark-on-surface-variant">
              Service Window
            </p>
            <p className="font-mono text-[20px] text-dark-on-surface mt-1 tabular-nums">
              {estHours} hrs · {estArtists} staff
            </p>
          </div>
          <div>
            <p className="font-label text-[11px] uppercase tracking-[0.12em] text-dark-on-surface-variant">
              Indicative Estimate
            </p>
            <p className="font-mono text-[18px] text-dark-primary mt-1 tabular-nums">
              ₹{(estBudgetLow / 1000).toFixed(0)}k – ₹{(estBudgetHigh / 1000).toFixed(0)}k
            </p>
          </div>
          <div className="flex items-center lg:justify-end">
            <button
              type="button"
              onClick={handleUseEstimate}
              className="w-full lg:w-auto px-6 py-2.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-[13px] font-semibold cursor-pointer hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Use Estimate
            </button>
          </div>
        </div>
      </section>

      {/* Catering Packages */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CATERING_PACKAGES.map((pkg) => {
          const isSelected = selectedPkgId === pkg.id;
          return (
            <button
              key={pkg.id}
              type="button"
              onClick={() => handleSelectPackage(pkg.id)}
              className={`p-6 rounded-2xl text-left flex flex-col gap-2 cursor-pointer transition-all duration-150 ${
                isSelected
                  ? 'bg-dark-surface-container border-2 border-dark-primary'
                  : 'bg-dark-surface-container-low border border-dark-outline-variant hover:border-dark-outline'
              }`}
            >
              <span className="font-label text-[12px] font-semibold uppercase tracking-[0.1em] text-dark-primary">
                {pkg.kicker}
              </span>
              <h2 className="font-headline text-[30px] leading-tight font-semibold text-dark-on-surface">
                {pkg.title}
              </h2>
              <p className="font-body text-[14px] leading-relaxed text-dark-on-surface-variant">
                {pkg.details}
              </p>
            </button>
          );
        })}
      </section>

      {/* Event Enquiry Form */}
      <section
        id="catering-form-section"
        className="p-6 sm:p-10 rounded-3xl bg-dark-surface-container-low border border-dark-outline-variant"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <h2 className="font-headline text-[32px] sm:text-[38px] font-bold text-dark-primary">
            MAKE YOUR EVENT DRIP.
          </h2>
          <p className="font-body text-[13px] text-dark-on-surface-variant">
            Selected package:{' '}
            <span className="text-dark-on-surface font-medium">
              {CATERING_PACKAGES.find((p) => p.id === selectedPkgId)?.title}
            </span>
          </p>
        </div>

        {submitted ? (
          <div className="rounded-2xl bg-dark-surface-container border border-dark-primary p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-dark-primary text-dark-on-primary flex items-center justify-center shrink-0">
                <Check className="w-5 h-5" strokeWidth={2.5} />
              </div>
              <div>
                <p className="font-mono text-[13px] text-dark-primary tabular-nums">
                  Enquiry #{submitted.refId} Received
                </p>
                <h3 className="font-headline text-[26px] text-dark-on-surface mt-0.5">
                  We&apos;ll bring the drip to {submitted.company}.
                </h3>
                <p className="font-body text-[14px] text-dark-on-surface-variant mt-1">
                  {submitted.packageName} · {submitted.eventType} on {submitted.eventDate} · {submitted.locationAndGuests}. Our events team will reach out via {submitted.contact}.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSubmitted(null)}
              className="self-start sm:self-center px-6 py-2.5 rounded-full border border-dark-primary text-dark-primary font-label text-[13px] font-semibold cursor-pointer hover:bg-dark-primary hover:text-dark-on-primary transition-colors whitespace-nowrap"
            >
              Submit Another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-dark-on-surface">
                Name
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Riya Sharma"
                className="px-4 py-2.5 rounded-xl bg-dark-surface border border-dark-outline-variant text-dark-on-surface text-[15px] placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-dark-on-surface">
                Company / Organization
              </span>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Mood Indigo IITB"
                className="px-4 py-2.5 rounded-xl bg-dark-surface border border-dark-outline-variant text-dark-on-surface text-[15px] placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-dark-on-surface">
                Event Type
              </span>
              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-dark-surface border border-dark-outline-variant text-dark-on-surface text-[15px] focus:border-dark-primary focus:outline-none"
              >
                <option>College Festival</option>
                <option>Corporate Event</option>
                <option>Wedding / Private Party</option>
                <option>Brand Activation</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-dark-on-surface">
                Event Date
              </span>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-dark-surface border border-dark-outline-variant text-dark-on-surface text-[15px] focus:border-dark-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-dark-on-surface">
                Location &amp; Estimated Guests
              </span>
              <input
                type="text"
                value={locationAndGuests}
                onChange={(e) => setLocationAndGuests(e.target.value)}
                placeholder="Mumbai · 400 guests"
                className="px-4 py-2.5 rounded-xl bg-dark-surface border border-dark-outline-variant text-dark-on-surface text-[15px] placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-dark-on-surface">
                Phone / Email
              </span>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="+91 98201 44510"
                className="px-4 py-2.5 rounded-xl bg-dark-surface border border-dark-outline-variant text-dark-on-surface text-[15px] placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
              />
            </label>
            {error && (
              <p className="md:col-span-3 text-[13px] text-amber-300 font-body" role="alert">
                {error}
              </p>
            )}
            <div className="md:col-span-3 flex justify-end pt-2">
              <button
                type="submit"
                className="px-8 py-3.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-[14px] font-semibold uppercase tracking-wide cursor-pointer hover:opacity-90 active:scale-[0.99] transition-all"
              >
                Book DripStick For Your Event
              </button>
            </div>
          </form>
        )}

        {enquiries.length > 0 && (
          <div className="mt-8 pt-6 border-t border-dark-outline-variant flex flex-col gap-3">
            <p className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-dark-on-surface-variant">
              Saved Enquiries
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {enquiries.slice(0, 4).map((enq) => (
                <div
                  key={enq.refId}
                  className="px-4 py-3 rounded-xl bg-dark-surface border border-dark-outline-variant flex items-center justify-between gap-4 text-[13px]"
                >
                  <div className="min-w-0">
                    <p className="text-dark-on-surface font-medium truncate">
                      {enq.company} · {enq.packageName}
                    </p>
                    <p className="text-dark-on-surface-variant truncate">
                      {enq.eventType} · {enq.eventDate}
                    </p>
                  </div>
                  <span className="font-mono text-dark-primary tabular-nums shrink-0">
                    #{enq.refId}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
