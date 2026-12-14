import { BENCHMARKS, EDITORIAL_IMAGES, SERVICES, type ServiceDiscipline } from '../data/estates';
import { ResilientImage } from './ResilientImage';

export function EditorialIntro() {
  return (
    <section id="editorial-intro" className="max-w-[1360px] mx-auto px-6 lg:px-12 py-12 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <span className="font-body text-label-md uppercase text-antique-brass-dark tracking-widest">
            Our Philosophy
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-espresso text-balance">
            More than finding a property. Finding your place.
          </h2>
          <p className="font-body text-body-lg text-espresso/90 max-w-prose text-pretty">
            Atelier Estates is an international real estate consultancy built on architectural appreciation and quiet
            discretion. Whether advising on a lakeside villa, a light-filled city apartment, or a landmark commercial
            acquisition, we begin with how a space makes you feel.
          </p>
          <div className="pt-4 border-t border-stone grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-headline text-headline-md text-espresso tabular-nums">12+ Markets</span>
              <span className="font-body text-label-md uppercase text-antique-brass-dark">European &amp; Global</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-headline text-headline-md text-espresso tabular-nums">Private Desk</span>
              <span className="font-body text-label-md uppercase text-antique-brass-dark">Off-Market Access</span>
            </div>
          </div>
        </div>

        {/* Overlapping Layered Image Composition */}
        <div className="lg:col-span-7 relative pb-12 lg:pb-16">
          <div className="lg:ml-16 overflow-hidden rounded-2xl border border-stone shadow-sm bg-stone">
            <ResilientImage
              src={EDITORIAL_IMAGES.editorialIntro.url}
              alt={EDITORIAL_IMAGES.editorialIntro.alt}
              fallbackTitle="Travertine Residence"
              className="w-full aspect-[4/3] object-cover hover:scale-[1.03] transition-transform duration-image-reveal"
            />
          </div>
          <div className="hidden sm:block absolute bottom-0 left-0 w-64 lg:w-72 overflow-hidden rounded-xl border-4 border-warm-ivory shadow-lg bg-stone">
            <ResilientImage
              src={EDITORIAL_IMAGES.editorialCourtyard.url}
              alt={EDITORIAL_IMAGES.editorialCourtyard.alt}
              fallbackTitle="Limestone Courtyard"
              className="w-full aspect-[4/3] object-cover hover:scale-[1.03] transition-transform duration-image-reveal"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function BenchmarksBand() {
  return (
    <section className="max-w-[1360px] mx-auto px-6 lg:px-12 pt-12 lg:pt-16">
      <div className="bg-espresso text-warm-ivory rounded-2xl p-8 lg:p-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {BENCHMARKS.map((item) => (
          <div key={item.label} className="flex flex-col gap-1">
            <span className="font-headline text-display-lg-mobile lg:text-headline-lg text-warm-ivory tabular-nums">
              {item.value}
            </span>
            <span className="font-body text-label-md uppercase text-antique-brass">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AboutAgency() {
  return (
    <section id="about-agency" className="max-w-[1360px] mx-auto px-6 lg:px-12 py-12 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Layered Architectural Imagery */}
        <div className="lg:col-span-6 order-2 lg:order-1 relative pb-12">
          <div className="overflow-hidden rounded-2xl border border-stone shadow-sm lg:mr-12 bg-stone">
            <ResilientImage
              src={EDITORIAL_IMAGES.aboutArchitecture.url}
              alt={EDITORIAL_IMAGES.aboutArchitecture.alt}
              fallbackTitle="Mayfair Gallery Facade"
              className="w-full aspect-[4/3] object-cover hover:scale-[1.03] transition-transform duration-image-reveal"
            />
          </div>
          <div className="hidden sm:block absolute bottom-0 right-0 w-52 lg:w-60 overflow-hidden rounded-xl border-4 border-warm-ivory shadow-lg bg-stone">
            <ResilientImage
              src={EDITORIAL_IMAGES.aboutStudioDetail.url}
              alt={EDITORIAL_IMAGES.aboutStudioDetail.alt}
              fallbackTitle="Lake Como Limestone Villa"
              className="w-full aspect-[3/4] object-cover hover:scale-[1.03] transition-transform duration-image-reveal"
            />
          </div>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-6">
          <span className="font-body text-label-md uppercase text-antique-brass-dark tracking-widest">
            The Consultancy
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-display-lg text-espresso text-balance">
            Real estate, considered differently.
          </h2>
          <p className="font-body text-body-lg text-espresso/90 text-pretty">
            Founded by architects and international property advisors, Atelier Estates bridges aesthetic discernment
            with rigorous market intelligence. We represent only properties of genuine architectural merit, offering
            transparent due diligence from initial viewing to cross-border closing.
          </p>
          <p className="font-body text-body-md text-espresso/85 text-pretty">
            Our partners work across Europe and select global hubs, guiding private families, collectors, and
            commercial principals with clarity and poise.
          </p>
          <div className="pt-2">
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 bg-espresso text-warm-ivory px-8 py-4 rounded-md border border-espresso hover:bg-espresso-deep transition-colors duration-state-change uppercase tracking-widest whitespace-nowrap"
            >
              <span className="font-body text-label-lg uppercase">Discover More</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ServicesSectionProps {
  onSelectService: (service: ServiceDiscipline) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-stone/45 border-y border-stone py-12 lg:py-24">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-body text-label-md uppercase text-antique-brass-dark tracking-widest">
              Advisory Disciplines
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-espresso text-balance">
              Tailored representation across every asset class.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-pure-white border border-stone hover:border-antique-brass rounded-lg p-8 flex flex-col justify-between gap-6 transition-colors duration-state-change"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-warm-ivory text-antique-brass-dark">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {service.icon}
                    </span>
                  </span>
                  <span className="font-body text-label-md text-muted-taupe tabular-nums">{service.indexLabel}</span>
                </div>
                <h3 className="font-headline text-headline-sm text-espresso">{service.title}</h3>
                <p className="font-body text-body-md text-muted-taupe text-pretty">{service.description}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectService(service)}
                className="inline-flex items-center gap-1 font-body text-label-lg uppercase text-espresso group-hover:text-antique-brass-dark transition-colors duration-state-change self-start cursor-pointer"
              >
                <span>Inquire</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
