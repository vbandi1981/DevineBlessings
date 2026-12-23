import React, { useMemo, useState } from 'react';
import { MainShell } from '../components/Layout';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppLink } from '../components/WhatsApp';
import { useApp } from '../context/AppContext';
import type { OrderRecord } from '../types';

type HistoryFilter = 'all' | 'active' | 'completed' | 'gift-only';

function orderMatchesFilter(order: OrderRecord, filter: HistoryFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'gift-only') return order.blessingStatus === 'none';
  if (filter === 'active') {
    return (
      order.giftStatus !== 'delivered' ||
      order.blessingStatus === 'pending' ||
      order.blessingStatus === 'scheduled'
    );
  }
  return order.giftStatus === 'delivered' && order.blessingStatus === 'completed';
}

export const BelieverDashboard: React.FC = () => {
  const { user, orders, navigate } = useApp();
  const [activeFilter, setActiveFilter] = useState<HistoryFilter>('all');
  const [search, setSearch] = useState('');
  const [openDrawers, setOpenDrawers] = useState<Record<string, boolean>>({});

  const toggleDrawer = (id: string) => {
    setOpenDrawers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalSpent = useMemo(
    () => orders.reduce((sum, o) => sum + o.totalAmount, 0),
    [orders]
  );
  const activeCount = useMemo(
    () => orders.filter((o) => o.giftStatus !== 'delivered').length,
    [orders]
  );
  const blessedCount = useMemo(
    () => orders.filter((o) => o.blessingStatus === 'completed').length,
    [orders]
  );
  const pendingBlessingCount = useMemo(
    () => orders.filter((o) => o.blessingStatus === 'pending').length,
    [orders]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((order) => {
      if (!orderMatchesFilter(order, activeFilter)) return false;
      if (!q) return true;
      const haystack = `${order.orderId} ${order.recipientName} ${order.recipientArea} ${order.itemsSummary} ${order.churchName || ''} ${order.occasion}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [orders, activeFilter, search]);

  return (
    <MainShell activeNav="dashboard">
      <div className="py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          {/* Welcome Banner */}
          <section className="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg lg:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md">
              <div
                className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center font-display text-headline-lg shrink-0"
                aria-hidden="true"
              >
                {user.initials}
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                    Believer Account · {user.city}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-surface border border-outline-variant font-label text-label-sm text-on-surface-variant">
                    {user.denomination}
                    {user.diocese ? ` · ${user.diocese}` : ''}
                  </span>
                </div>
                <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                  Welcome back, {user.fullName}
                </h1>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Home Parish: {user.homeChurch || "St. Peter's Lutheran Church (East Parish), Vijayawada"}{' '}
                  · {user.phone}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
              <button
                type="button"
                onClick={() => navigate('create-account')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-label text-label-md hover:bg-surface-container transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  manage_accounts
                </span>
                <span>Account Details</span>
              </button>
              <WhatsAppLink
                label="WhatsApp Help"
                message={`Hello Devine Blessings, I am ${user.fullName} and I would like assistance with my order history.`}
              />
              <button
                type="button"
                onClick={() => navigate('marketplace')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-on-primary-container transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  add_circle
                </span>
                <span>New Gift &amp; Blessing</span>
              </button>
            </div>
          </section>

          {/* KPI Metrics Row */}
          <section
            aria-label="Account Activity Summary"
            className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"
          >
            <article className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col justify-between gap-2 h-full">
              <span className="font-label text-label-md text-on-surface-variant">
                Total Gifts Sent
              </span>
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-display-md-mobile lg:text-display-md text-on-surface tabular-nums">
                  {orders.length}
                </span>
                <span className="font-mono text-mono-md text-primary tabular-nums">
                  ₹{totalSpent.toLocaleString('en-IN')}
                </span>
              </div>
            </article>

            <article className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col justify-between gap-2 h-full">
              <span className="font-label text-label-md text-on-surface-variant">
                Active Orders
              </span>
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-display-md-mobile lg:text-display-md text-primary tabular-nums">
                  {activeCount}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                  In Transit
                </span>
              </div>
            </article>

            <article className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col justify-between gap-2 h-full">
              <span className="font-label text-label-md text-on-surface-variant">
                Blessings Confirmed
              </span>
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-display-md-mobile lg:text-display-md text-success tabular-nums">
                  {blessedCount}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-success-container text-success font-label text-label-sm">
                  Blessed
                </span>
              </div>
            </article>

            <article className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col justify-between gap-2 h-full">
              <span className="font-label text-label-md text-on-surface-variant">
                Pending Church Review
              </span>
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-display-md-mobile lg:text-display-md text-warning tabular-nums">
                  {pendingBlessingCount}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                  Model C
                </span>
              </div>
            </article>
          </section>

          {/* Filter & Search Bar */}
          <section className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter Order and Blessing History"
            >
              {(
                [
                  { id: 'all', label: `All History (${orders.length})` },
                  { id: 'active', label: 'In Progress' },
                  { id: 'completed', label: 'Blessed & Delivered' },
                  { id: 'gift-only', label: 'Gift Only' },
                ] as { id: HistoryFilter; label: string }[]
              ).map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(tab.id)}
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

            <div className="relative w-full md:w-72">
              <span
                className="material-symbols-outlined text-on-surface-variant text-title-md absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <label htmlFor="history-search" className="sr-only">
                Search Order ID, Recipient, or Gift
              </label>
              <input
                id="history-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search ID, recipient, or gift..."
                className="w-full pl-10 pr-4 py-2 rounded-md border border-outline-variant bg-surface font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </div>
          </section>

          {/* Order & Blessing History List */}
          {filtered.length > 0 ? (
            <section
              aria-label="Order and Blessing History"
              className="flex flex-col gap-gutter-lg"
            >
              {filtered.map((order) => {
                const isOpen = !!openDrawers[order.orderId];
                const hasNote = Boolean(order.churchConfirmationNote || order.prayerIntention);
                return (
                  <article
                    key={order.orderId}
                    className="rounded-xl bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
                      <div className="flex items-center gap-gutter-md">
                        <SafeImage
                          src={order.primaryImage}
                          alt={order.itemsSummary}
                          className="w-16 h-16 rounded-lg object-cover border border-outline-variant shrink-0"
                          fallbackIcon="redeem"
                        />
                        <div className="flex flex-col gap-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-mono-md text-primary tabular-nums">
                              {order.orderId}
                            </span>
                            <span className="font-label text-label-sm text-on-surface-variant">
                              · {order.dateLabel}
                            </span>
                            <span className="font-mono text-mono-md text-on-surface tabular-nums">
                              · ₹{order.totalAmount.toLocaleString('en-IN')}
                            </span>
                          </div>
                          <h2 className="font-headline text-headline-md text-on-surface">
                            {order.itemsSummary}
                          </h2>
                          <p className="font-body text-body-md text-on-surface-variant">
                            For <strong>{order.recipientName}</strong> ({order.recipientArea}) ·
                            Occasion: {order.occasion}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <span
                          className={`px-3 py-1 rounded-full font-label text-label-sm ${
                            order.giftStatus === 'delivered'
                              ? 'bg-success-container text-success'
                              : 'bg-primary-container text-on-primary-container'
                          }`}
                        >
                          Gift:{' '}
                          {order.giftStatus === 'delivered'
                            ? 'Delivered'
                            : order.giftStatus === 'out-for-delivery'
                              ? 'Out for Delivery'
                              : 'Confirmed'}
                        </span>

                        {order.blessingStatus === 'pending' && (
                          <span className="px-3 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                            Blessing: Pending Church Review
                          </span>
                        )}
                        {order.blessingStatus === 'scheduled' && (
                          <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container border border-primary font-label text-label-sm">
                            Blessing: Scheduled
                          </span>
                        )}
                        {order.blessingStatus === 'completed' && (
                          <span className="px-3 py-1 rounded-full bg-success-container text-success font-label text-label-sm">
                            Blessing: Confirmed &amp; Blessed
                          </span>
                        )}
                        {order.blessingStatus === 'declined' && (
                          <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label text-label-sm">
                            Blessing: Declined
                          </span>
                        )}
                        {order.blessingStatus === 'none' && (
                          <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant border border-outline-variant font-label text-label-sm">
                            Gift-Only Order
                          </span>
                        )}
                      </div>
                    </div>

                    {order.blessingStatus !== 'none' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                        <div className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-md flex items-start gap-2.5">
                          <span
                            className={`material-symbols-outlined text-title-md shrink-0 mt-0.5 ${
                              order.giftStatus === 'delivered' ? 'text-success' : 'text-primary'
                            }`}
                            aria-hidden="true"
                          >
                            {order.giftStatus === 'delivered' ? 'check_circle' : 'local_shipping'}
                          </span>
                          <div className="flex flex-col gap-0.5">
                            <span className="font-label text-label-md text-on-surface">
                              Central Gift Fulfillment
                            </span>
                            <p className="font-body text-body-md text-on-surface-variant">
                              {order.giftStatusNote}
                            </p>
                          </div>
                        </div>

                        <div className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-md flex items-start gap-2.5">
                          <span
                            className={`material-symbols-outlined text-title-md shrink-0 mt-0.5 ${
                              order.blessingStatus === 'completed'
                                ? 'text-success'
                                : order.blessingStatus === 'pending'
                                  ? 'text-warning'
                                  : 'text-primary'
                            }`}
                            aria-hidden="true"
                          >
                            {order.blessingStatus === 'completed' ? 'verified' : 'church'}
                          </span>
                          <div className="flex flex-col gap-0.5">
                            <span className="font-label text-label-md text-on-surface">
                              {order.churchName}
                            </span>
                            <p className="font-body text-body-md text-on-surface-variant">
                              {order.churchConfirmationNote ? (
                                order.churchConfirmationNote
                              ) : (
                                <>
                                  Blessing request{' '}
                                  <span className="font-mono text-mono-md">{order.blessingId}</span>{' '}
                                  awaiting authorized parish review.
                                </>
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-1">
                      {hasNote ? (
                        <button
                          type="button"
                          onClick={() => toggleDrawer(order.orderId)}
                          aria-expanded={isOpen}
                          className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:underline cursor-pointer"
                        >
                          <span
                            className="material-symbols-outlined text-title-md"
                            aria-hidden="true"
                          >
                            {isOpen ? 'expand_less' : 'expand_more'}
                          </span>
                          <span>
                            {order.churchConfirmationNote
                              ? 'View Church Confirmation Note'
                              : 'View Prayer Intention'}
                          </span>
                        </button>
                      ) : (
                        <span className="font-body text-body-md text-on-surface-variant">
                          {order.giftStatusNote}
                        </span>
                      )}

                      <div className="flex flex-wrap items-center gap-gutter-sm">
                        <button
                          type="button"
                          onClick={() =>
                            navigate('tracking', { trackingOrderId: order.orderId })
                          }
                          className="px-4 py-2 rounded border border-outline-variant bg-surface text-on-surface font-label text-label-md hover:bg-surface-container transition-colors duration-state-change cursor-pointer"
                        >
                          {order.giftStatus === 'delivered'
                            ? 'View Receipt & Timeline'
                            : 'Track Live Status'}
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate('marketplace')}
                          className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-on-primary-container transition-colors duration-state-change cursor-pointer"
                        >
                          Order Again
                        </button>
                      </div>
                    </div>

                    {isOpen && hasNote && (
                      <div
                        className={`rounded-lg p-gutter-md font-body text-body-md ${
                          order.churchConfirmationNote && order.blessingStatus === 'completed'
                            ? 'bg-success-container text-on-surface'
                            : 'bg-secondary-container text-on-secondary-container'
                        }`}
                      >
                        {order.churchConfirmationNote ? (
                          <p>
                            <strong>Church Representative Note:</strong> &ldquo;
                            {order.churchConfirmationNote}&rdquo;
                          </p>
                        ) : null}
                        {order.prayerIntention ? (
                          <p className={order.churchConfirmationNote ? 'mt-1.5' : ''}>
                            <strong>Submitted Prayer Intention:</strong> &ldquo;
                            {order.prayerIntention}&rdquo;
                          </p>
                        ) : null}
                      </div>
                    )}
                  </article>
                );
              })}
            </section>
          ) : (
            <div className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-display-md text-on-surface-variant"
                aria-hidden="true"
              >
                history
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                No matching orders found
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-md">
                Try clearing your search or selecting &ldquo;All History&rdquo; to view your past
                gifts and blessing requests.
              </p>
            </div>
          )}
        </div>
      </div>
    </MainShell>
  );
};
