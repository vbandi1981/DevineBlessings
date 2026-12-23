import React from 'react';
import { MainShell } from '../components/Layout';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppLink } from '../components/WhatsApp';
import { useApp } from '../context/AppContext';
import { CHURCHES } from '../data/seed';

export const ChurchProfile: React.FC = () => {
  const {
    churchId,
    navigate,
    setSelectedChurchForCheckout,
    setPreselectBlessingOnCheckout,
    setPilotCity,
  } = useApp();

  const church = CHURCHES.find((c) => c.id === churchId) || CHURCHES[0];

  const handleRequestBlessing = () => {
    setPilotCity(church.city);
    setSelectedChurchForCheckout(`${church.name}, ${church.address}`);
    setPreselectBlessingOnCheckout(true);
    navigate('checkout');
  };

  return (
    <MainShell activeNav="churches">
      <div className="py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-body text-body-md text-on-surface-variant"
          >
            <button
              type="button"
              onClick={() => navigate('home')}
              className="hover:text-primary cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => navigate('churches')}
              className="hover:text-primary cursor-pointer"
            >
              {church.city} Churches
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-on-surface font-bold">{church.shortName}</span>
          </nav>

          {/* Church Hero Banner Card */}
          <section className="rounded-lg bg-surface-container-low border border-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative min-h-[300px]">
              <SafeImage
                src={church.image}
                alt={church.imageAlt}
                className="w-full h-full object-cover"
                fallbackIcon="church"
                fallbackLabel={church.shortName}
              />
            </div>
            <div className="lg:col-span-7 p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span
                    role="status"
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-label-sm ${
                      church.isPilotTarget
                        ? 'bg-warning-container text-on-warning-container'
                        : 'bg-surface-container text-on-surface-variant'
                    }`}
                  >
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                      pending
                    </span>
                    <span>{church.statusLabel}</span>
                  </span>
                  <span className="px-3 py-1 rounded-full bg-surface-container font-label text-label-sm text-on-surface">
                    Denomination: {church.denominationLabel}
                  </span>
                </div>

                <div>
                  <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                    {church.name}
                  </h1>
                  <p className="font-body text-body-lg text-on-surface-variant flex items-center gap-1.5 mt-1">
                    <span
                      className="material-symbols-outlined text-primary text-title-lg shrink-0"
                      aria-hidden="true"
                    >
                      location_on
                    </span>
                    <span>{church.address}</span>
                  </p>
                </div>

                <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                  {church.profileIntro}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md pt-2 border-t border-outline-variant">
                <button
                  type="button"
                  onClick={handleRequestBlessing}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-on-primary-container cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    volunteer_activism
                  </span>
                  <span>Request a Blessing</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('marketplace')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded border border-outline-variant bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container transition-colors duration-state-change cursor-pointer"
                >
                  <span>Pair with a Christian Gift</span>
                </button>
                {church.isPilotTarget && (
                  <button
                    type="button"
                    onClick={() => navigate('church-dashboard')}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 font-label text-label-md text-primary hover:underline cursor-pointer"
                  >
                    <span>Open Representative Portal →</span>
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* Partnership Status & Disclaimer Row */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
            <div className="rounded-md bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-on-surface">
                Church Partnership Workflow
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Churches are never displayed as official partners until formal authorization is
                received from an independent church representative.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                <div className="rounded bg-warning-container text-on-warning-container p-gutter-md flex flex-col gap-1">
                  <span className="font-label text-label-md">1. Onboarding</span>
                  <span className="font-body text-body-md">
                    Current Status — Invitation &amp; review
                  </span>
                </div>
                <div className="rounded bg-surface p-gutter-md border border-outline-variant flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface">2. Verified</span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    Identity &amp; rep authorized
                  </span>
                </div>
                <div className="rounded bg-surface p-gutter-md border border-outline-variant flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface">
                    3. Active Partner
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    Accepting live requests
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-md bg-primary-container border border-outline-variant p-gutter-lg flex flex-col justify-center gap-gutter-sm">
              <div className="flex items-center gap-2 text-on-primary-container">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  info
                </span>
                <h2 className="font-headline text-headline-md">Important Blessing Request Notice</h2>
              </div>
              <p className="font-body text-body-md text-on-primary-container text-pretty">
                Submitting a blessing request does not guarantee acceptance or completion. All
                blessing requests are reviewed, accepted or declined, and scheduled exclusively by
                authorized church representatives—never automatically granted when a gift order is
                placed.
              </p>
            </div>
          </section>

          {/* Details Grid */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="rounded-md bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary" aria-hidden="true">
                  schedule
                </span>
                <span>Worship Service Information</span>
              </h2>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-variant">
                {church.worshipSchedule.map((item, idx) => (
                  <li
                    key={item.label}
                    className={`flex justify-between py-2 ${
                      idx < church.worshipSchedule.length - 1
                        ? 'border-b border-outline-variant'
                        : ''
                    }`}
                  >
                    <span className="text-on-surface font-bold">{item.label}</span>
                    <span className="font-mono tabular-nums">{item.time}</span>
                  </li>
                ))}
              </ul>
              <p className="font-body text-body-md text-on-surface-variant">
                Office Hours: {church.officeHours}.
              </p>
            </article>

            <article className="rounded-md bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary" aria-hidden="true">
                  contact_mail
                </span>
                <span>Location &amp; Parish Info</span>
              </h2>
              <div className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-variant">
                <div>
                  <span className="font-label text-label-md text-on-surface block">
                    Church Address
                  </span>
                  <span>{church.address}</span>
                </div>
                {(church.mapsUrl || church.websiteUrl) && (
                  <div>
                    <span className="font-label text-label-md text-on-surface block">
                      Location Map &amp; Website
                    </span>
                    <div className="flex flex-wrap items-center gap-3 mt-1">
                      {church.mapsUrl && (
                        <a
                          href={church.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline"
                        >
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            map
                          </span>
                          <span>Open in Google Maps</span>
                        </a>
                      )}
                      {church.websiteUrl && (
                        <a
                          href={church.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline"
                        >
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            language
                          </span>
                          <span>Parish Website</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}
                <div>
                  <span className="font-label text-label-md text-on-surface block">
                    Authorized Representative Contact
                  </span>
                  <span>Pending formal onboarding approval</span>
                </div>
              </div>
            </article>

            <article className="rounded-md bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary" aria-hidden="true">
                  account_tree
                </span>
                <span>Blessing Workflow</span>
              </h2>
              <ol className="flex flex-col gap-2 font-body text-body-md text-on-surface-variant list-decimal list-inside">
                <li>Customer selects gift in {church.city}</li>
                <li>Chooses {church.shortName}</li>
                <li>Submits optional Blessing Request</li>
                <li>Church Representative reviews request</li>
                <li>Blessing scheduled &amp; confirmed</li>
                <li>Gift delivered to loved one</li>
              </ol>
            </article>
          </section>

          {/* Venue, Event Facilities & Booking Inquiries */}
          <section className="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
            <div className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary" aria-hidden="true">
                  event_available
                </span>
                <span>How to Inquire &amp; Book</span>
              </h2>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-variant">
                <li>
                  <strong className="text-on-surface">Parish Office Contact:</strong>{' '}
                  {church.phone && church.email ? (
                    <>
                      Reach out to the {church.shortName} office by phone at{' '}
                      <a
                        href={`tel:${church.phone.replace(/\s+/g, '')}`}
                        className="font-mono text-mono-md text-primary hover:underline tabular-nums"
                      >
                        {church.phone}
                      </a>{' '}
                      or by email at{' '}
                      <a
                        href={`mailto:${church.email}`}
                        className="text-primary hover:underline break-all"
                      >
                        {church.email}
                      </a>{' '}
                      to check date availability and fee structures.
                    </>
                  ) : (
                    'Contact details are published only after independent church representative verification.'
                  )}
                </li>
                <li>
                  <strong className="text-on-surface">Office Hours:</strong> The administrative
                  office handles inquiries {church.officeHours}.
                </li>
                <li>
                  <strong className="text-on-surface">Location &amp; Travel:</strong>{' '}
                  {church.travelNote}
                </li>
              </ul>
              <div className="pt-2 flex flex-wrap items-center gap-gutter-sm">
                <WhatsAppLink
                  phone={church.phone ? church.phone.replace(/\D/g, '') : undefined}
                  label={church.phone ? 'Message Parish on WhatsApp' : 'Inquire via WhatsApp'}
                  message={`Hello, I would like to inquire about ${church.name} and blessing requests.`}
                />
              </div>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary" aria-hidden="true">
                  apartment
                </span>
                <span>Venue &amp; Event Facilities</span>
              </h2>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-variant">
                <li>
                  <strong className="text-on-surface">Event Spaces:</strong> Visitor reviews note
                  that the renovated main sanctuary and campus include dedicated dining areas and
                  spacious facilities suited for Christian weddings and community functions.
                </li>
                <li>
                  <strong className="text-on-surface">Guest Parking &amp; Access:</strong> The
                  grounds provide wheelchair-accessible entrances and parking, with additional
                  commercial parking options nearby in the Gandhi Nagar / D-Mart area.
                </li>
                <li>
                  <strong className="text-on-surface">Booking Specifics:</strong> Exact seating
                  capacities, rental pricing, catering policies, and whether non-member bookings
                  are permitted are confirmed directly with the parish administrator when you call.
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </MainShell>
  );
};
