import React, { useEffect, useState } from 'react';
import { MainShell } from '../components/Layout';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppLink } from '../components/WhatsApp';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';
import type { BlessingStatus, GiftDeliveryStatus, TimelineStep } from '../types';

function giftBadgeMeta(status: GiftDeliveryStatus) {
  if (status === 'delivered') {
    return {
      text: 'Delivered',
      cls: 'bg-success-container text-success',
    };
  }
  if (status === 'out-for-delivery') {
    return {
      text: 'Out for Delivery',
      cls: 'bg-secondary-container text-on-secondary-container',
    };
  }
  return {
    text: 'Order Confirmed',
    cls: 'bg-primary-container text-on-primary-container border border-primary',
  };
}

function blessingBadgeMeta(status: BlessingStatus) {
  if (status === 'completed') {
    return {
      text: 'Blessing Completed',
      cls: 'bg-success-container text-success',
    };
  }
  if (status === 'scheduled') {
    return {
      text: 'Accepted & Scheduled',
      cls: 'bg-primary-container text-on-primary-container border border-primary',
    };
  }
  if (status === 'declined') {
    return {
      text: 'Declined',
      cls: 'bg-surface-container text-on-surface-variant',
    };
  }
  if (status === 'none') {
    return {
      text: 'Gift-Only Order',
      cls: 'bg-surface-container text-on-surface-variant border border-outline-variant',
    };
  }
  return {
    text: 'Pending Church Review',
    cls: 'bg-warning-container text-on-warning-container',
  };
}

const TimelineList: React.FC<{ steps: TimelineStep[]; label: string }> = ({ steps, label }) => (
  <ol className="flex flex-col gap-gutter-md" aria-label={label}>
    {steps.map((s) => {
      let icon = 'radio_button_unchecked';
      let iconClass = 'text-on-surface-variant bg-surface-container border-outline-variant';
      if (s.state === 'done') {
        icon = 'check_circle';
        iconClass = 'text-success bg-success-container border-outline-variant';
      } else if (s.state === 'active') {
        icon = 'pending';
        iconClass = 'text-primary bg-primary-container border-primary';
      }
      return (
        <li key={s.title} className="flex items-start gap-gutter-md">
          <div
            className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 ${iconClass}`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {icon}
            </span>
          </div>
          <div className="flex-1 flex flex-col gap-0.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-title text-title-md text-on-surface">{s.title}</span>
              <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                {s.time}
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">{s.desc}</p>
          </div>
        </li>
      );
    })}
  </ol>
);

export const TrackingPage: React.FC = () => {
  const { orders, activeTrackingOrderId, setActiveTrackingOrderId, navigate } = useApp();
  const [query, setQuery] = useState(activeTrackingOrderId);
  const [notFoundMsg, setNotFoundMsg] = useState<string | null>(null);

  useEffect(() => {
    setQuery(activeTrackingOrderId);
  }, [activeTrackingOrderId]);

  const activeOrder =
    orders.find((o) => o.orderId === activeTrackingOrderId) ||
    orders.find((o) => o.blessingId === activeTrackingOrderId) ||
    orders[0];

  const sampleOrders = orders.filter((o) => o.isSampleInTracking).slice(0, 4);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const code = query.trim().toUpperCase();
    const match = orders.find(
      (o) =>
        o.orderId.toUpperCase() === code ||
        (o.blessingId && o.blessingId.toUpperCase() === code)
    );
    if (match) {
      setActiveTrackingOrderId(match.orderId);
      setNotFoundMsg(null);
    } else {
      setNotFoundMsg(
        `No order or blessing request matched "${code}". Showing ${activeOrder.orderId}.`
      );
    }
  };

  const gBadge = giftBadgeMeta(activeOrder.giftStatus);
  const bBadge = blessingBadgeMeta(activeOrder.blessingStatus);

  return (
    <MainShell activeNav="tracking">
      <div className="py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          {/* Page Heading & Lookup */}
          <section className="flex flex-col gap-gutter-md border-b border-outline-variant pb-gutter-lg">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-1 max-w-2xl">
                <span className="font-label text-label-md text-primary">
                  Hybrid Model C · Dual-Track Transparency
                </span>
                <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                  Track Your Gift Order &amp; Blessing Request
                </h1>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Gift delivery and church blessing review are tracked independently so you always
                  have clear, honest updates.
                </p>
              </div>

              <form
                onSubmit={handleLookup}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto"
              >
                <label htmlFor="lookup-input" className="sr-only">
                  Enter Order ID or Blessing Request ID
                </label>
                <input
                  id="lookup-input"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. DB-VJA-2026-4821 or BLR-2026-1094"
                  className="w-full sm:w-72 rounded-md border border-outline-variant bg-surface px-3 py-2.5 font-mono text-mono-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none tabular-nums"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change shrink-0 cursor-pointer"
                >
                  Track Status
                </button>
              </form>
            </div>

            {notFoundMsg && (
              <p className="font-body text-body-md text-warning bg-warning-container rounded px-3 py-2 w-fit">
                {notFoundMsg}
              </p>
            )}

            {/* Sample Order Switcher */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="font-label text-label-sm text-on-surface-variant">
                Sample Orders:
              </span>
              {sampleOrders.map((o) => {
                const isActive = o.orderId === activeOrder.orderId;
                const labelSuffix =
                  o.blessingStatus === 'pending'
                    ? 'Pending Blessing'
                    : o.blessingStatus === 'scheduled'
                      ? 'Scheduled'
                      : o.blessingStatus === 'completed'
                        ? 'Completed'
                        : o.blessingStatus === 'declined'
                          ? 'Declined'
                          : 'Gift Only';
                return (
                  <button
                    key={o.orderId}
                    type="button"
                    onClick={() => {
                      setQuery(o.orderId);
                      setActiveTrackingOrderId(o.orderId);
                      setNotFoundMsg(null);
                    }}
                    className={`px-3 py-1 rounded-full font-mono text-mono-md tabular-nums cursor-pointer transition-colors duration-state-change ${
                      isActive
                        ? 'bg-primary-container text-on-primary-container border border-primary'
                        : 'bg-surface border border-outline-variant text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {o.orderId} ({labelSuffix})
                  </button>
                );
              })}
            </div>
          </section>

          {/* Dual-Track Status Cards */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
            {/* Left Track: Gift Order & Delivery */}
            <article className="rounded-xl bg-surface border border-outline-variant p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg h-full">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant pb-gutter-md">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-sm text-primary">
                    Managed Centrally · DEVINE BLESSINGS
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Gift Delivery Status
                  </h2>
                </div>
                <span className={`px-3 py-1 rounded-full font-label text-label-sm ${gBadge.cls}`}>
                  {gBadge.text}
                </span>
              </div>

              <div className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-md flex items-center gap-gutter-md">
                <SafeImage
                  src={activeOrder.primaryImage}
                  alt={activeOrder.itemsSummary}
                  className="w-16 h-16 rounded-md object-cover border border-outline-variant shrink-0"
                  fallbackIcon="redeem"
                />
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-mono text-mono-md text-primary tabular-nums">
                    {activeOrder.orderId}
                  </span>
                  <h3 className="font-title text-title-md text-on-surface">
                    {activeOrder.itemsSummary} · ₹{activeOrder.totalAmount.toLocaleString('en-IN')}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    To: {activeOrder.recipientName} · {activeOrder.city}, AP
                  </p>
                </div>
              </div>

              <TimelineList steps={activeOrder.giftSteps} label="Gift Delivery Timeline" />
            </article>

            {/* Right Track: Church Blessing Request */}
            <article className="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg h-full">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant pb-gutter-md">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-sm text-primary">
                    Managed Independently · Church Representative
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Blessing Request Status
                  </h2>
                </div>
                <span className={`px-3 py-1 rounded-full font-label text-label-sm ${bBadge.cls}`}>
                  {bBadge.text}
                </span>
              </div>

              {activeOrder.blessingStatus !== 'none' ? (
                <>
                  <div className="rounded-lg bg-surface border border-outline-variant p-gutter-md flex items-center gap-gutter-md">
                    <SafeImage
                      src={IMAGES.stPetersLutheran}
                      alt={activeOrder.churchName || "St. Peter's Lutheran Church"}
                      className="w-16 h-16 rounded-md object-cover border border-outline-variant shrink-0"
                      fallbackIcon="church"
                    />
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="font-mono text-mono-md text-primary tabular-nums">
                        {activeOrder.blessingId}
                      </span>
                      <h3 className="font-title text-title-md text-on-surface">
                        {activeOrder.churchName}
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant">
                        Occasion: {activeOrder.occasion}
                      </p>
                    </div>
                  </div>
                  <TimelineList
                    steps={activeOrder.blessingSteps}
                    label="Blessing Request Timeline"
                  />
                </>
              ) : (
                <div className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col items-center text-center gap-gutter-sm my-auto">
                  <span
                    className="material-symbols-outlined text-headline-lg text-on-surface-variant"
                    aria-hidden="true"
                  >
                    redeem
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    Gift-Only Order
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant max-w-sm">
                    No church blessing request was attached to this order. Your gift and message
                    card are fulfilled directly by DEVINE BLESSINGS.
                  </p>
                </div>
              )}
            </article>
          </section>

          {/* Helpful Actions Strip */}
          <section className="rounded-xl bg-surface-container border border-outline-variant p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-md text-on-surface">
                Need Assistance With This Order?
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                For gift packaging or delivery queries, contact DEVINE BLESSINGS support. Church
                blessing schedules are confirmed directly by the parish office.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
              <WhatsAppLink
                label="WhatsApp Support"
                message={`Hello Devine Blessings, I need help with Order ID ${activeOrder.orderId}${
                  activeOrder.blessingId ? ` (Blessing Request ${activeOrder.blessingId})` : ''
                }.`}
                className="px-5 py-2.5 rounded font-label text-label-lg"
              />
              <button
                type="button"
                onClick={() => navigate('church-profile', { churchId: 'st-peters' })}
                className="px-5 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container-low transition-colors duration-state-change cursor-pointer"
              >
                View Church Profile
              </button>
              <button
                type="button"
                onClick={() => navigate('marketplace')}
                className="px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change cursor-pointer"
              >
                Send Another Gift
              </button>
            </div>
          </section>
        </div>
      </div>
    </MainShell>
  );
};
