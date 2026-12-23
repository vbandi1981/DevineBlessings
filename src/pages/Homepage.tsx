import React, { useState } from 'react';
import { MainShell } from '../components/Layout';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppLink } from '../components/WhatsApp';
import { useApp } from '../context/AppContext';
import { CHURCHES, EXPANSION_REGIONS, IMAGES, PRODUCTS } from '../data/seed';
import type { GiftCategory, PilotCity } from '../types';

export const Homepage: React.FC = () => {
  const { navigate, pilotCity, setPilotCity, addToCart } = useApp();
  const [selectedGiftTab, setSelectedGiftTab] = useState<'all' | GiftCategory>('all');

  const stPeters = CHURCHES[0];
  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const displayedProducts =
    selectedGiftTab === 'all'
      ? featuredProducts
      : PRODUCTS.filter((p) => p.category === selectedGiftTab).slice(0, 3);

  const cityLabel =
    pilotCity === 'Guntur' ? 'Guntur, Andhra Pradesh' : 'Vijayawada, Andhra Pradesh';

  return (
    <MainShell activeNav="home">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-tertiary text-on-tertiary">
        <SafeImage
          src={IMAGES.stPaulsVijayawada}
          alt="St. Paul's Cathedral architecture in Vijayawada, Andhra Pradesh"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25"
          fallbackIcon="church"
        />
        <div className="relative max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-section lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            {/* Faith Badge */}
            <div className="inline-flex items-center self-start gap-2 px-4 py-1.5 rounded-full bg-secondary text-on-secondary font-label text-label-md">
              <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
              <span>Faith · Gifts · Church Blessings</span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-tertiary text-balance">
              Share Faith. Send Love. Spread Blessings.
            </h1>

            <p className="font-body text-body-lg text-on-tertiary max-w-prose text-pretty">
              Meaningful Christian gifts and heartfelt blessings, connecting you with participating
              churches and your loved ones.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              <button
                type="button"
                onClick={() => navigate('marketplace')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
              >
                <span>Explore Gifts</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('churches')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded border border-secondary bg-tertiary text-on-tertiary font-label text-label-lg transition-colors duration-state-change hover:bg-surface hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  church
                </span>
                <span>Find a Church</span>
              </button>

              <WhatsAppLink
                label="Connect on WhatsApp"
                message="Hello Devine Blessings, I would like to connect with you regarding Christian gifts and church blessings."
                className="px-6 py-3.5 rounded font-label text-label-lg"
              />
            </div>
          </div>

          {/* Interactive City Selector Card */}
          <div className="lg:col-span-5">
            <div className="rounded-lg bg-surface text-on-surface p-gutter-lg lg:p-gutter-xl border border-outline-variant shadow-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Select Your City
                </h2>
                <span className="px-3 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                  Active Locations
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Choose your delivery and church blessing city to view local participating churches
                and gift availability.
              </p>

              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
                role="radiogroup"
                aria-label="City selection"
              >
                {(['Vijayawada', 'Guntur'] as PilotCity[]).map((city) => {
                  const selected = pilotCity === city;
                  return (
                    <button
                      key={city}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setPilotCity(city)}
                      className={`rounded-md p-gutter-md text-left flex flex-col gap-1 transition-colors duration-state-change cursor-pointer ${
                        selected
                          ? 'border-2 border-primary bg-primary-container'
                          : 'border border-outline-variant bg-surface-container-low hover:bg-surface-container'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-title text-title-md ${
                            selected ? 'text-on-primary-container' : 'text-on-surface'
                          }`}
                        >
                          {city}
                        </span>
                        <span
                          className={`material-symbols-outlined text-title-lg ${
                            selected ? 'text-primary' : 'text-on-surface-variant'
                          }`}
                          style={{
                            fontVariationSettings: selected ? "'FILL' 1" : "'FILL' 0",
                          }}
                          aria-hidden="true"
                        >
                          {selected ? 'check_circle' : 'radio_button_unchecked'}
                        </span>
                      </div>
                      <span
                        className={`font-body text-body-md ${
                          selected ? 'text-on-primary-container' : 'text-on-surface-variant'
                        }`}
                      >
                        Andhra Pradesh
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded bg-surface-container p-gutter-md flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-primary text-title-lg shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  info
                </span>
                <p className="font-body text-body-md text-on-surface">
                  Showing churches, gifts, and delivery slots for <strong>{cityLabel}</strong>.
                  More locations coming soon.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Service Categories */}
      <section id="how-it-works" className="py-section bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance">
              How Devine Blessings Serves Your Family
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Centralized gift curation paired with respectful, church-verified blessing
              coordination.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            <button
              type="button"
              onClick={() => navigate('churches')}
              className="text-left rounded-md bg-surface border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change hover:bg-surface-container h-full cursor-pointer"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="w-12 h-12 rounded-full bg-primary-container text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    church
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-on-surface">Find Your Church</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Browse verified and onboarding churches with service timings and parish details.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 font-label text-label-lg text-primary">
                Browse Directory{' '}
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('marketplace')}
              className="text-left rounded-md bg-surface border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change hover:bg-surface-container h-full cursor-pointer"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    menu_book
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-on-surface">Send a Holy Gift</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Order Family Bibles, Rosaries, Holy Crosses, and Prayer Kits packaged and
                  delivered with care.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 font-label text-label-lg text-primary">
                Shop Religious Gifts{' '}
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('church-profile', { churchId: 'st-peters' })}
              className="text-left rounded-md bg-surface border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change hover:bg-surface-container h-full cursor-pointer"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="w-12 h-12 rounded-full bg-primary-container text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    volunteer_activism
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Request a Church Blessing
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Submit a separate blessing request for review and scheduling by an authorized
                  church representative.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 font-label text-label-lg text-primary">
                View Blessing Process{' '}
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('marketplace')}
              className="text-left rounded-md bg-surface border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change hover:bg-surface-container h-full cursor-pointer"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    cake
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Celebrate Special Moments
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Mark baptisms, birthdays, anniversaries, and housewarmings with curated
                  celebration hampers and cakes.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 font-label text-label-lg text-primary">
                Explore Celebrations{' '}
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Featured Church Integration: St. Peter's Lutheran Church */}
      <section id="churches" className="py-section bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                Featured Church
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Our featured church currently onboarding, demonstrating transparent partnership
                statuses.
              </p>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-surface-container border border-outline-variant font-label text-label-md text-on-surface">
              Hybrid Model C · Verified Governance
            </span>
          </div>

          <article className="rounded-lg bg-surface-container-low border border-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative min-h-[280px]">
              <SafeImage
                src={stPeters.image}
                alt={stPeters.imageAlt}
                className="w-full h-full object-cover"
                fallbackIcon="church"
                fallbackLabel={stPeters.shortName}
              />
            </div>
            <div className="lg:col-span-7 p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span
                    role="status"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm"
                  >
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                      pending
                    </span>
                    <span>{stPeters.statusLabel}</span>
                  </span>
                  <span className="px-3 py-1 rounded-full bg-surface-container font-label text-label-sm text-on-surface">
                    {stPeters.denominationLabel}
                  </span>
                </div>

                <div>
                  <h3 className="font-headline text-headline-lg text-on-surface">
                    St. Peter&apos;s Lutheran Church (East Parish), Vijayawada
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant flex items-center gap-1.5 mt-1">
                    <span
                      className="material-symbols-outlined text-primary text-title-md"
                      aria-hidden="true"
                    >
                      location_on
                    </span>
                    <span>Samba Murthy Road, Vijayawada, Andhra Pradesh</span>
                  </p>
                </div>

                <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                  Currently in the formal onboarding and representative verification stage. Once
                  activated as an Active Partner, authorized church representatives will review and
                  schedule incoming blessing requests directly.
                </p>

                <div className="rounded-md bg-surface border border-outline-variant p-gutter-md flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-primary text-title-lg shrink-0"
                    aria-hidden="true"
                  >
                    verified_user
                  </span>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    <strong className="text-on-surface">Blessing Request Policy:</strong> Placing a
                    gift order never automatically grants a blessing. All blessing requests are
                    independently reviewed, accepted, or declined by the church.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md pt-2">
                <button
                  type="button"
                  onClick={() => navigate('church-profile', { churchId: 'st-peters' })}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-on-primary-container cursor-pointer"
                >
                  <span>View Church Profile</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
                <span className="font-body text-body-md text-on-surface-variant">
                  Additional churches onboarding soon
                </span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Curated Gift Marketplace Preview */}
      <section
        id="gifts"
        className="py-section bg-surface-container-low border-t border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                Christian Gift Marketplace
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Curated religious gifts, celebration cakes, and gift combos available for delivery
                in {pilotCity}.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              {(
                [
                  { id: 'all', label: 'All Gifts' },
                  { id: 'Religious Gifts', label: 'Religious Gifts' },
                  { id: 'Celebration Gifts', label: 'Celebration Gifts' },
                  { id: 'Gift Combos', label: 'Gift Combos' },
                ] as { id: 'all' | GiftCategory; label: string }[]
              ).map((tab) => {
                const active = selectedGiftTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedGiftTab(tab.id)}
                    className={`px-4 py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                      active
                        ? 'bg-primary-container text-on-primary-container border border-primary'
                        : 'bg-surface border border-outline-variant text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {displayedProducts.map((product) => (
              <article
                key={product.id}
                className="rounded-md bg-surface border border-outline-variant overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <SafeImage
                    src={product.image}
                    alt={product.imageAlt}
                    className="w-full h-56 object-cover"
                    fallbackIcon="redeem"
                    fallbackLabel={product.title}
                  />
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                        {product.categoryLabel}
                      </span>
                      <span className="font-label text-label-sm text-success">
                        {product.stockLabel}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-md text-on-surface">
                      {product.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {product.description}
                    </p>
                  </div>
                </div>
                <div className="p-gutter-lg pt-0 flex flex-col gap-gutter-md">
                  <div className="flex items-baseline justify-between border-t border-outline-variant pt-gutter-md">
                    <span className="font-mono text-title-lg text-primary tabular-nums">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="font-body text-body-md text-on-surface-variant">
                      {product.blessingNote}
                    </span>
                  </div>
                  <footer className="flex items-center gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => addToCart(product, 1)}
                      className="flex-1 px-4 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change cursor-pointer"
                    >
                      Add to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(product, 1);
                        navigate('checkout');
                      }}
                      className="px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container transition-colors duration-state-change cursor-pointer"
                    >
                      Buy Now
                    </button>
                  </footer>
                </div>
              </article>
            ))}
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => navigate('marketplace')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded border border-outline-variant bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container transition-colors duration-state-change cursor-pointer"
            >
              <span>View All 9 Gifts in Marketplace</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Future India Expansion Section */}
      <section id="expansion" className="py-section bg-surface border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container border border-outline-variant font-label text-label-sm text-on-surface-variant">
              Future Vision · Upcoming Regions
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance">
              Growing Across India, One Blessing at a Time.
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              As we expand into more communities, our platform is architected to onboard churches
              and gifting partners across India.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {EXPANSION_REGIONS.map((region) => (
                <span
                  key={region.label}
                  className={`px-3 py-1.5 rounded-full font-label text-label-md ${
                    region.active
                      ? 'bg-primary-container text-on-primary-container'
                      : 'bg-surface-container text-on-surface-variant'
                  }`}
                >
                  {region.label}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-md">
              <SafeImage
                src={IMAGES.indiaExpansionMap}
                alt="Map of India highlighting upcoming pan-India expansion regions"
                className="w-full h-80 object-cover rounded-md"
                fallbackIcon="public"
                fallbackLabel="Pan-India Expansion Roadmap"
              />
            </div>
          </div>
        </div>
      </section>
    </MainShell>
  );
};
