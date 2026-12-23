import React, { useMemo, useState } from 'react';
import { BrandMark, SiteFooter } from '../components/Layout';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppLink } from '../components/WhatsApp';
import { useApp } from '../context/AppContext';
import { IMAGES, SCHEDULE_SLOTS } from '../data/seed';
import type { BlessingRequest } from '../types';

type RepFilter = 'all' | 'pending' | 'scheduled' | 'completed' | 'declined';

export const ChurchRepDashboard: React.FC = () => {
  const {
    navigate,
    blessingRequests,
    isAcceptingBlessings,
    toggleAcceptingBlessings,
    updateBlessingStatus,
  } = useApp();

  const [filter, setFilter] = useState<RepFilter>('all');
  const [search, setSearch] = useState('');
  const [slotDrafts, setSlotDrafts] = useState<Record<string, string>>({});

  const kpis = useMemo(
    () => ({
      pending: blessingRequests.filter((r) => r.status === 'pending').length,
      scheduled: blessingRequests.filter((r) => r.status === 'scheduled').length,
      completed: blessingRequests.filter((r) => r.status === 'completed').length,
      declined: blessingRequests.filter((r) => r.status === 'declined').length,
    }),
    [blessingRequests]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return blessingRequests.filter((r) => {
      const matchFilter = filter === 'all' || r.status === filter;
      const matchSearch =
        !q ||
        r.id.toLowerCase().includes(q) ||
        r.recipient.toLowerCase().includes(q) ||
        r.occasion.toLowerCase().includes(q) ||
        r.city.toLowerCase().includes(q);
      return matchFilter && matchSearch;
    });
  }, [blessingRequests, filter, search]);

  const badgeFor = (status: BlessingRequest['status']) => {
    if (status === 'pending') {
      return (
        <span className="px-3 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
          Pending Review
        </span>
      );
    }
    if (status === 'scheduled') {
      return (
        <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container border border-primary font-label text-label-sm">
          Accepted &amp; Scheduled
        </span>
      );
    }
    if (status === 'completed') {
      return (
        <span className="px-3 py-1 rounded-full bg-success-container text-success font-label text-label-sm">
          Blessing Completed
        </span>
      );
    }
    return (
      <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label text-label-sm">
        Declined
      </span>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Contextual Portal Header */}
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md min-w-0">
            <button
              type="button"
              onClick={() => navigate('church-profile', { churchId: 'st-peters' })}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
              <span className="hidden sm:inline">Church Profile</span>
            </button>
            <span className="text-outline-variant hidden sm:inline" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-2.5 min-w-0 cursor-pointer"
            >
              <BrandMark />
              <span className="font-headline text-title-md text-primary tracking-wide leading-none truncate">
                DEVINE BLESSINGS
              </span>
            </button>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <WhatsAppLink
              variant="outline"
              label="WhatsApp Support"
              message="Hello Devine Blessings, I am contacting support from the Church Representative Portal."
              className="hidden sm:inline-flex"
            />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container border border-outline-variant font-label text-label-sm text-on-surface">
              <span
                className="material-symbols-outlined text-primary text-label-md"
                aria-hidden="true"
              >
                verified_user
              </span>
              <span>Authorized Church Portal</span>
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          {/* Parish Header & Availability Toggle */}
          <section className="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg lg:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md">
              <SafeImage
                src={IMAGES.stPetersLutheran}
                alt="St. Peter's Lutheran Church (East Parish), Vijayawada"
                className="w-20 h-20 rounded-lg object-cover border border-outline-variant shrink-0"
                fallbackIcon="church"
              />
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                    Hybrid Model C · Church Governance
                  </span>
                  <span className="px-3 py-1 rounded-full bg-surface border border-outline-variant font-label text-label-sm text-on-surface-variant">
                    Authorized Parish
                  </span>
                </div>
                <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                  St. Peter&apos;s Lutheran Church (East Parish)
                </h1>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Samba Murthy Road, Bavajipet, Vijayawada · Representative: Pastor / Parish Office
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:items-end gap-2 shrink-0">
              <span className="font-label text-label-sm text-on-surface-variant">
                Parish Blessing Availability
              </span>
              <button
                type="button"
                onClick={toggleAcceptingBlessings}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-outline-variant font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                  isAcceptingBlessings
                    ? 'bg-success-container text-success'
                    : 'bg-warning-container text-on-warning-container'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {isAcceptingBlessings ? 'check_circle' : 'pause_circle'}
                </span>
                <span>
                  {isAcceptingBlessings
                    ? 'Accepting Blessing Requests'
                    : 'Paused by Parish Office'}
                </span>
              </button>
            </div>
          </section>

          {/* Governance Notice */}
          <section className="rounded-lg bg-secondary-container border border-outline-variant p-gutter-md flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-on-secondary-container text-headline-md shrink-0"
              aria-hidden="true"
            >
              info
            </span>
            <p className="font-body text-body-md text-on-secondary-container text-pretty">
              Gift delivery is coordinated centrally by DEVINE BLESSINGS. Only authorized church
              representatives may review, accept, schedule, decline, or confirm completed blessings
              below.
            </p>
          </section>

          {/* KPI Metrics Row */}
          <section
            aria-label="Blessing Request Summary"
            className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"
          >
            <article className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col justify-between gap-2 h-full">
              <span className="font-label text-label-md text-on-surface-variant">
                Pending Review
              </span>
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-display-md-mobile lg:text-display-md text-warning tabular-nums">
                  {kpis.pending}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                  Action Needed
                </span>
              </div>
            </article>

            <article className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col justify-between gap-2 h-full">
              <span className="font-label text-label-md text-on-surface-variant">
                Accepted &amp; Scheduled
              </span>
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-display-md-mobile lg:text-display-md text-primary tabular-nums">
                  {kpis.scheduled}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                  Upcoming
                </span>
              </div>
            </article>

            <article className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col justify-between gap-2 h-full">
              <span className="font-label text-label-md text-on-surface-variant">
                Confirmed Completed
              </span>
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-display-md-mobile lg:text-display-md text-success tabular-nums">
                  {kpis.completed}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-success-container text-success font-label text-label-sm">
                  Blessed
                </span>
              </div>
            </article>

            <article className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col justify-between gap-2 h-full">
              <span className="font-label text-label-md text-on-surface-variant">Declined</span>
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-display-md-mobile lg:text-display-md text-on-surface-variant tabular-nums">
                  {kpis.declined}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label text-label-sm">
                  Closed
                </span>
              </div>
            </article>
          </section>

          {/* Filter Bar */}
          <section className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter Blessing Requests"
            >
              {(
                [
                  { id: 'all', label: 'All Requests' },
                  { id: 'pending', label: 'Pending Review' },
                  { id: 'scheduled', label: 'Scheduled' },
                  { id: 'completed', label: 'Completed' },
                  { id: 'declined', label: 'Declined' },
                ] as { id: RepFilter; label: string }[]
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change cursor-pointer ${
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

            <div className="w-full md:w-72 relative">
              <label htmlFor="request-search" className="sr-only">
                Search requests
              </label>
              <span
                className="material-symbols-outlined text-on-surface-variant text-title-md absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                id="request-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search ID, recipient, or occasion..."
                className="w-full pl-10 pr-4 py-2 rounded-md border border-outline-variant bg-surface font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </div>
          </section>

          {/* Queue */}
          {filtered.length > 0 ? (
            <section className="flex flex-col gap-gutter-md" aria-live="polite">
              {filtered.map((r) => {
                const currentSlot = slotDrafts[r.id] || r.scheduledSlot;
                return (
                  <article
                    key={r.id}
                    className="rounded-xl bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-mono-md text-primary tabular-nums">
                          {r.id}
                        </span>
                        <span className="text-outline-variant" aria-hidden="true">
                          ·
                        </span>
                        <button
                          type="button"
                          onClick={() => navigate('tracking', { trackingOrderId: r.orderId })}
                          className="font-label text-label-sm text-on-surface-variant hover:text-primary hover:underline tabular-nums cursor-pointer"
                        >
                          Gift Order: {r.orderId}
                        </button>
                      </div>
                      {badgeFor(r.status)}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
                      <div className="md:col-span-5 flex flex-col gap-1">
                        <h2 className="font-headline text-headline-md text-on-surface">
                          {r.recipient}
                        </h2>
                        <p className="font-body text-body-md text-on-surface-variant">
                          Occasion: <strong className="text-on-surface">{r.occasion}</strong>
                        </p>
                        <p className="font-body text-body-md text-on-surface-variant">
                          Requested by {r.sender} · {r.city}
                        </p>
                      </div>

                      <div className="md:col-span-7 rounded-lg bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-1">
                        <span className="font-label text-label-sm text-primary">
                          Prayer Intention &amp; Linked Gift ({r.giftSummary})
                        </span>
                        <p className="font-body text-body-md text-on-surface text-pretty">
                          “{r.message}”
                        </p>
                      </div>
                    </div>

                    {r.status === 'pending' && (
                      <div className="pt-gutter-sm border-t border-outline-variant flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 flex-1">
                          <label
                            htmlFor={`slot-${r.id}`}
                            className="font-label text-label-sm text-on-surface-variant shrink-0"
                          >
                            Schedule Slot:
                          </label>
                          <select
                            id={`slot-${r.id}`}
                            value={currentSlot}
                            onChange={(e) =>
                              setSlotDrafts((prev) => ({ ...prev, [r.id]: e.target.value }))
                            }
                            className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                          >
                            {SCHEDULE_SLOTS.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateBlessingStatus(r.id, 'accept', currentSlot)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-on-primary-container transition-colors duration-state-change cursor-pointer"
                          >
                            <span
                              className="material-symbols-outlined text-title-md"
                              aria-hidden="true"
                            >
                              event_available
                            </span>
                            <span>Accept &amp; Schedule</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => updateBlessingStatus(r.id, 'decline')}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-outline-variant bg-surface text-error hover:bg-error-container font-label text-label-md transition-colors duration-state-change cursor-pointer"
                          >
                            <span
                              className="material-symbols-outlined text-title-md"
                              aria-hidden="true"
                            >
                              close
                            </span>
                            <span>Decline</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {r.status === 'scheduled' && (
                      <div className="pt-gutter-sm border-t border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                        <p className="font-body text-body-md text-on-surface flex items-center gap-2">
                          <span
                            className="material-symbols-outlined text-primary text-title-md"
                            aria-hidden="true"
                          >
                            schedule
                          </span>
                          <span>
                            Scheduled: <strong>{r.scheduledSlot}</strong>
                          </span>
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            updateBlessingStatus(r.id, 'complete', r.scheduledSlot)
                          }
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-on-primary-container transition-colors duration-state-change self-start sm:self-auto cursor-pointer"
                        >
                          <span
                            className="material-symbols-outlined text-title-md"
                            aria-hidden="true"
                          >
                            task_alt
                          </span>
                          <span>Confirm Blessing Completed</span>
                        </button>
                      </div>
                    )}

                    {(r.status === 'completed' || r.status === 'declined') && (
                      <div className="pt-gutter-sm border-t border-outline-variant flex items-center gap-2">
                        <span
                          className="material-symbols-outlined text-on-surface-variant text-title-md"
                          aria-hidden="true"
                        >
                          notes
                        </span>
                        <p className="font-body text-body-md text-on-surface-variant">
                          {r.statusNote}
                        </p>
                      </div>
                    )}
                  </article>
                );
              })}
            </section>
          ) : (
            <section className="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-display-md text-on-surface-variant"
                aria-hidden="true"
              >
                inbox
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                No matching blessing requests
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-md">
                Try switching the status filter or clearing your search query.
              </p>
            </section>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
};
