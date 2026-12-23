import React from 'react';
import { MainShell } from '../components/Layout';
import { WhatsAppLink } from '../components/WhatsApp';
import { useApp } from '../context/AppContext';

export const ServicesPage: React.FC = () => {
  const { navigate } = useApp();

  const scrollToVenue = () => {
    const el = document.getElementById('venue-inquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MainShell
      activeNav="services"
      governanceNote="Hybrid Model C: Gift fulfillment is managed centrally; church blessing requests and venue bookings are reviewed solely by authorized church representatives."
    >
      <div className="py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          {/* Page Header */}
          <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md border-b border-outline-variant pb-gutter-lg">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                Christian Gift &amp; Church Services
              </span>
              <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                Sacred Gifts, Church Blessings &amp; Event Venue Services
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Explore meaningful Christian gifts starting from ₹500, optional parish blessing
                requests under Hybrid Model C, and church venue &amp; wedding hall booking
                inquiries.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('marketplace')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                redeem
              </span>
              <span>Browse Gift Marketplace</span>
            </button>
          </section>

          {/* Core Services Grid */}
          <section
            aria-label="Core Services"
            className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch"
          >
            <article className="rounded-xl bg-surface border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <div className="w-12 h-12 rounded-lg bg-primary-container text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    redeem
                  </span>
                </div>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Christian Gift Delivery
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Send Gift Cards, Greeting Cards, Holy Water vials, Pocket Bibles, Small Crosses,
                  and Celebration Cakes starting from ₹500.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('marketplace')}
                className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:underline w-fit cursor-pointer"
              >
                <span>Explore Gifts from ₹500</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </article>

            <article className="rounded-xl bg-surface border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <div className="w-12 h-12 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    volunteer_activism
                  </span>
                </div>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Church Blessing Requests
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Attach an optional prayer intention to your gift. Under Hybrid Model C,
                  authorized church representatives independently review, schedule, and confirm
                  every blessing.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('churches')}
                className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:underline w-fit cursor-pointer"
              >
                <span>Find Participating Churches</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </article>

            <article className="rounded-xl bg-surface border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <div className="w-12 h-12 rounded-lg bg-surface-container text-primary flex items-center justify-center border border-outline-variant">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    celebration
                  </span>
                </div>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Church Venue &amp; Event Facilities
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Inquire directly with participating parishes for Christian weddings, thanksgiving
                  gatherings, and community functions—including sanctuary and dining spaces.
                </p>
              </div>
              <button
                type="button"
                onClick={scrollToVenue}
                className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:underline w-fit cursor-pointer"
              >
                <span>View Parish Venue Details</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_downward
                </span>
              </button>
            </article>
          </section>

          {/* Featured Church Venue & Event Facilities */}
          <section
            id="venue-inquiry"
            className="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-xl"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-lg">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-primary">
                  Featured Parish · Venue &amp; Booking Services
                </span>
                <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                  St. Peter&apos;s Lutheran Church – East Parish
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Samba Murthy Road, Bavajipet, Vijayawada (approx. 9-minute drive from Kanuru)
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('church-profile', { churchId: 'st-peters' })}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-label text-label-md hover:bg-surface-container transition-colors duration-state-change shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  church
                </span>
                <span>Open Full Church Profile</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
              <article className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                <h3 className="font-headline text-headline-md text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary" aria-hidden="true">
                    event_available
                  </span>
                  <span>How to Inquire &amp; Book</span>
                </h3>

                <ul className="flex flex-col gap-gutter-md font-body text-body-md text-on-surface-variant">
                  <li className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-primary text-title-md shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      call
                    </span>
                    <div>
                      <strong className="text-on-surface block">Parish Office Contact</strong>
                      <span>
                        Reach out to the <strong>St. Peter&apos;s Lutheran Church – East Parish</strong>{' '}
                        office by phone at{' '}
                        <a
                          href="tel:+917993830711"
                          className="font-mono text-mono-md text-primary hover:underline tabular-nums"
                        >
                          +91 79938 30711
                        </a>{' '}
                        or by email at{' '}
                        <a
                          href="mailto:stpeterslutheranchurchep@gmail.com"
                          className="text-primary hover:underline break-all"
                        >
                          stpeterslutheranchurchep@gmail.com
                        </a>{' '}
                        to check date availability and fee structures.
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-primary text-title-md shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      schedule
                    </span>
                    <div>
                      <strong className="text-on-surface block">Office Hours</strong>
                      <span>
                        The administrative office handles inquiries Monday through Saturday from{' '}
                        <strong className="text-on-surface">9:00 AM to 5:00 PM</strong>.
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-primary text-title-md shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      directions_car
                    </span>
                    <div>
                      <strong className="text-on-surface block">Location &amp; Travel</strong>
                      <span>
                        The campus sits on Samba Murthy Road in Bavajipet (roughly a 9-minute drive
                        from Kanuru).
                      </span>
                    </div>
                  </li>
                </ul>

                <div className="flex flex-wrap items-center gap-gutter-sm pt-2">
                  <a
                    href="tel:+917993830711"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-on-primary-container transition-colors duration-state-change"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      call
                    </span>
                    <span>Call Parish Office</span>
                  </a>
                  <a
                    href="mailto:stpeterslutheranchurchep@gmail.com"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-label text-label-md hover:bg-surface-container transition-colors duration-state-change"
                  >
                    <span
                      className="material-symbols-outlined text-title-md text-primary"
                      aria-hidden="true"
                    >
                      mail
                    </span>
                    <span>Email Parish Office</span>
                  </a>
                  <WhatsAppLink
                    phone="917993830711"
                    label="WhatsApp Inquiry"
                    message="Hello St. Peter's Lutheran Church (East Parish), I would like to inquire about venue availability and booking details."
                  />
                </div>
              </article>

              <article className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                <h3 className="font-headline text-headline-md text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary" aria-hidden="true">
                    apartment
                  </span>
                  <span>Venue &amp; Event Facilities</span>
                </h3>

                <ul className="flex flex-col gap-gutter-md font-body text-body-md text-on-surface-variant">
                  <li className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-primary text-title-md shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      meeting_room
                    </span>
                    <div>
                      <strong className="text-on-surface block">Event Spaces</strong>
                      <span>
                        The renovated main sanctuary and campus include dedicated dining areas and
                        spacious facilities suited for Christian weddings and community functions.
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-primary text-title-md shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      accessible
                    </span>
                    <div>
                      <strong className="text-on-surface block">Guest Parking &amp; Access</strong>
                      <span>
                        The grounds provide wheelchair-accessible entrances and parking, with
                        additional commercial parking options nearby in the Gandhi Nagar / D-Mart
                        area.
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-warning text-title-md shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      info
                    </span>
                    <div>
                      <strong className="text-on-surface block">Booking Specifics Notice</strong>
                      <span>
                        Exact seating capacities, rental pricing, catering policies, and whether
                        non-member bookings are permitted are confirmed directly with the parish
                        administrator when you call.
                      </span>
                    </div>
                  </li>
                </ul>
              </article>
            </div>
          </section>
        </div>
      </div>
    </MainShell>
  );
};
