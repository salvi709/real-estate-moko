import { useEffect, useState, type FormEvent } from 'react';
import type { PropertyType, SearchCategory } from '../data/estates';

export interface InquiryPrefill {
  interest: 'buy' | 'rent' | 'commercial' | 'investment' | 'sell';
  location: string;
  message: string;
  nonce: number;
}

interface InquirySectionProps {
  prefill: InquiryPrefill | null;
}

export function InquirySection({ prefill }: InquirySectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState<'buy' | 'rent' | 'commercial' | 'investment' | 'sell'>('buy');
  const [preferredLocation, setPreferredLocation] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!prefill) return;
    setInterest(prefill.interest);
    if (prefill.location) setPreferredLocation(prefill.location);
    if (prefill.message) setMessage(prefill.message);
    setSubmittedRef(null);
    setError(null);
  }, [prefill]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    const reference = `AE-${Math.floor(1000 + Math.random() * 9000)}`;
    try {
      const existing = JSON.parse(localStorage.getItem('atelier_inquiries') || '[]');
      existing.unshift({
        reference,
        name: trimmedName,
        email: trimmedEmail,
        phone: phone.trim(),
        interest,
        preferredLocation: preferredLocation.trim(),
        message: message.trim(),
        submittedAt: new Date().toISOString(),
      });
      localStorage.setItem('atelier_inquiries', JSON.stringify(existing.slice(0, 20)));
    } catch {
      // Ignore storage quota issues
    }

    setSubmittedRef(reference);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <section id="inquiry-section" className="bg-espresso text-warm-ivory py-12 lg:py-24">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-6">
              <span className="font-body text-label-md uppercase text-antique-brass tracking-widest">
                Private Advisory
              </span>
              <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-warm-ivory text-balance">
                Your next chapter starts somewhere.
              </h2>
              <p className="font-body text-body-lg text-warm-ivory/85 text-pretty">
                Tell us what you&apos;re looking for. We&apos;ll help you find the right space.
              </p>
            </div>

            <div className="pt-8 border-t border-warm-ivory/20 flex flex-col gap-4">
              <span className="font-body text-label-md uppercase text-antique-brass">Direct Concierge</span>
              <a
                href="https://wa.me/41440000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-transparent text-warm-ivory px-6 py-4 rounded-md border border-antique-brass hover:bg-antique-brass hover:text-espresso-deep transition-colors duration-state-change uppercase tracking-widest self-start whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span className="font-body text-label-lg uppercase">Inquire via WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-espresso-deep/70 border border-warm-ivory/15 rounded-xl p-6 lg:p-12"
            >
              <label className="flex flex-col gap-1">
                <span className="font-body text-label-md uppercase text-warm-ivory/85">Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full bg-espresso border border-warm-ivory/25 rounded-md px-4 py-2 font-body text-body-md text-warm-ivory placeholder:text-warm-ivory/50 focus:border-antique-brass focus:ring-1 focus:ring-antique-brass focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-body text-label-md uppercase text-warm-ivory/85">Email</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full bg-espresso border border-warm-ivory/25 rounded-md px-4 py-2 font-body text-body-md text-warm-ivory placeholder:text-warm-ivory/50 focus:border-antique-brass focus:ring-1 focus:ring-antique-brass focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-body text-label-md uppercase text-warm-ivory/85">Phone</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+41 44 000 00 00"
                  className="w-full bg-espresso border border-warm-ivory/25 rounded-md px-4 py-2 font-body text-body-md text-warm-ivory placeholder:text-warm-ivory/50 focus:border-antique-brass focus:ring-1 focus:ring-antique-brass focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-body text-label-md uppercase text-warm-ivory/85">Interested in</span>
                <select
                  value={interest}
                  onChange={(e) =>
                    setInterest(e.target.value as 'buy' | 'rent' | 'commercial' | 'investment' | 'sell')
                  }
                  className="w-full bg-espresso border border-warm-ivory/25 rounded-md px-4 py-2 font-body text-body-md text-warm-ivory focus:border-antique-brass focus:ring-1 focus:ring-antique-brass focus:outline-none"
                >
                  <option value="buy">Acquiring a Property</option>
                  <option value="rent">Luxury Rental</option>
                  <option value="commercial">Commercial Space</option>
                  <option value="investment">Investment Consultancy</option>
                  <option value="sell">Selling / Representation</option>
                </select>
              </label>

              <label className="sm:col-span-2 flex flex-col gap-1">
                <span className="font-body text-label-md uppercase text-warm-ivory/85">Preferred location</span>
                <input
                  type="text"
                  value={preferredLocation}
                  onChange={(e) => setPreferredLocation(e.target.value)}
                  placeholder="e.g. Lake Como, Lisbon, Zurich, Mallorca"
                  className="w-full bg-espresso border border-warm-ivory/25 rounded-md px-4 py-2 font-body text-body-md text-warm-ivory placeholder:text-warm-ivory/50 focus:border-antique-brass focus:ring-1 focus:ring-antique-brass focus:outline-none"
                />
              </label>

              <label className="sm:col-span-2 flex flex-col gap-1">
                <span className="font-body text-label-md uppercase text-warm-ivory/85">Message</span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your timeline, architectural preferences, or specific properties of interest..."
                  className="w-full bg-espresso border border-warm-ivory/25 rounded-md px-4 py-2 font-body text-body-md text-warm-ivory placeholder:text-warm-ivory/50 focus:border-antique-brass focus:ring-1 focus:ring-antique-brass focus:outline-none"
                />
              </label>

              {error && (
                <div role="alert" className="sm:col-span-2 font-body text-body-sm text-antique-brass flex items-center gap-1">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    error
                  </span>
                  <span>{error}</span>
                </div>
              )}

              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center bg-warm-ivory text-espresso px-8 py-4 rounded-md border border-warm-ivory hover:bg-antique-brass hover:border-antique-brass hover:text-espresso-deep transition-colors duration-state-change uppercase tracking-widest cursor-pointer whitespace-nowrap"
                >
                  <span className="font-body text-label-lg uppercase">Submit Inquiry</span>
                </button>
                {submittedRef && (
                  <span role="status" className="font-body text-body-sm text-antique-brass tabular-nums">
                    Thank you. Reference {submittedRef} received—an advisor will respond shortly.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

interface FooterProps {
  onFilterFromFooter: (category: SearchCategory, propertyType?: PropertyType | 'all') => void;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

export function Footer({ onFilterFromFooter, onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-warm-ivory border-t border-stone py-12">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-stone">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-espresso font-headline text-title-lg text-espresso">
                AE
              </span>
              <span className="font-body text-label-lg uppercase tracking-widest text-espresso">
                ATELIER E S T A T E S
              </span>
            </div>
            <p className="font-body text-body-sm text-espresso/85 max-w-sm text-pretty">
              An international real estate consultancy dedicated to architectural residences, estates, and commercial
              landmarks.
            </p>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-2">
            <span className="font-body text-label-md uppercase text-antique-brass-dark">Navigation</span>
            <a href="#hero" className="font-body text-body-sm text-espresso hover:text-antique-brass-dark">
              Home
            </a>
            <a
              href="#featured-properties"
              className="font-body text-body-sm text-espresso hover:text-antique-brass-dark"
            >
              Properties
            </a>
            <a href="#about-agency" className="font-body text-body-sm text-espresso hover:text-antique-brass-dark">
              About
            </a>
            <a href="#services" className="font-body text-body-sm text-espresso hover:text-antique-brass-dark">
              Services
            </a>
            <a href="#inquiry-section" className="font-body text-body-sm text-espresso hover:text-antique-brass-dark">
              Contact Us
            </a>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-2">
            <span className="font-body text-label-md uppercase text-antique-brass-dark">Categories</span>
            <button
              type="button"
              onClick={() => onFilterFromFooter('buy', 'all')}
              className="text-left font-body text-body-sm text-espresso hover:text-antique-brass-dark cursor-pointer"
            >
              Residential Sales
            </button>
            <button
              type="button"
              onClick={() => onFilterFromFooter('rent', 'all')}
              className="text-left font-body text-body-sm text-espresso hover:text-antique-brass-dark cursor-pointer"
            >
              Property Rentals
            </button>
            <button
              type="button"
              onClick={() => onFilterFromFooter('buy', 'villa')}
              className="text-left font-body text-body-sm text-espresso hover:text-antique-brass-dark cursor-pointer"
            >
              Luxury Estates &amp; Villas
            </button>
            <button
              type="button"
              onClick={() => onFilterFromFooter('commercial', 'commercial')}
              className="text-left font-body text-body-sm text-espresso hover:text-antique-brass-dark cursor-pointer"
            >
              Commercial Properties
            </button>
            <button
              type="button"
              onClick={() => onFilterFromFooter('buy', 'land')}
              className="text-left font-body text-body-sm text-espresso hover:text-antique-brass-dark cursor-pointer"
            >
              Land &amp; Plots
            </button>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-2">
            <span className="font-body text-label-md uppercase text-antique-brass-dark">Contact</span>
            <a
              href="mailto:advisory@atelierestates.example"
              className="font-body text-body-sm text-espresso hover:text-antique-brass-dark"
            >
              advisory@atelierestates.example
            </a>
            <span className="font-body text-body-sm text-espresso tabular-nums">+41 44 000 00 00</span>
            <span className="font-body text-body-sm text-espresso/80">Talstrasse 82, 8001 Zurich</span>
            <div className="flex items-center gap-4 pt-1">
              <a
                href="#inquiry-section"
                className="font-body text-label-md uppercase text-espresso hover:text-antique-brass-dark"
              >
                Instagram
              </a>
              <a
                href="#inquiry-section"
                className="font-body text-label-md uppercase text-espresso hover:text-antique-brass-dark"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-body text-body-sm text-espresso/80">© 2026 Atelier Estates. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="font-body text-body-sm text-espresso/80 hover:text-espresso cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="font-body text-body-sm text-espresso/80 hover:text-espresso cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
