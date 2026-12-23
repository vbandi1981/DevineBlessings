import React, { useMemo, useState } from 'react';
import { MainShell } from '../components/Layout';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppLink } from '../components/WhatsApp';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/seed';
import type { GiftCategory } from '../types';

export const GiftMarketplace: React.FC = () => {
  const {
    pilotCity,
    navigate,
    addToCart,
    cart,
    cartCount,
    cartSubtotal,
    updateCartQty,
    removeFromCart,
  } = useApp();

  const [category, setCategory] = useState<'all' | GiftCategory>('all');
  const [search, setSearch] = useState('');
  const [priceRange, setPriceRange] = useState('all');
  const [cardQtys, setCardQtys] = useState<Record<string, number>>({});

  const getQty = (id: string) => cardQtys[id] || 1;
  const setQty = (id: string, next: number) => {
    setCardQtys((prev) => ({ ...prev, [id]: Math.max(1, Math.min(20, next)) }));
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchCat = category === 'all' || p.category === category;
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.searchKeywords.toLowerCase().includes(q);
      let matchPrice = true;
      if (priceRange === '500-650') matchPrice = p.price >= 500 && p.price <= 650;
      else if (priceRange === '651-1100') matchPrice = p.price >= 651 && p.price <= 1100;
      else if (priceRange === '1101+') matchPrice = p.price >= 1101;
      return matchCat && matchSearch && matchPrice;
    });
  }, [category, search, priceRange]);

  const resetFilters = () => {
    setCategory('all');
    setSearch('');
    setPriceRange('all');
  };

  return (
    <MainShell activeNav="marketplace">
      <div className="py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          {/* Page Header */}
          <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md border-b border-outline-variant pb-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                Christian Gift Marketplace · Starting from ₹500
              </span>
              <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                Meaningful Gifts &amp; Keepsakes
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Send Gift Cards, Greeting Cards, Holy Water, Pocket Bibles, Small Crosses, and
                Celebration Hampers across <strong className="text-on-surface">{pilotCity}</strong>.
                Optionally pair any gift with a church blessing request.
              </p>
            </div>
            <div className="rounded-md bg-surface-container border border-outline-variant px-4 py-3 flex items-center gap-2.5 shrink-0">
              <span className="material-symbols-outlined text-primary text-title-lg" aria-hidden="true">
                local_shipping
              </span>
              <p className="font-body text-body-md text-on-surface">
                <strong className="tabular-nums">{filtered.length}</strong> gifts available in{' '}
                <span>{pilotCity}</span>
              </p>
            </div>
          </section>

          {/* Category Tabs, Price Filter & Search Bar */}
          <section
            aria-label="Filter gifts"
            className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <div
                className="flex flex-wrap items-center gap-gutter-sm"
                role="tablist"
                aria-label="Gift categories"
              >
                {(
                  [
                    { id: 'all', label: `All Gifts (${PRODUCTS.length})` },
                    { id: 'Religious Gifts', label: 'Religious Gifts' },
                    { id: 'Celebration Gifts', label: 'Cards & Celebrations' },
                    { id: 'Gift Combos', label: 'Gift Combos' },
                  ] as { id: 'all' | GiftCategory; label: string }[]
                ).map((tab) => {
                  const active = category === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCategory(tab.id)}
                      className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                        active
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface border border-outline-variant text-on-surface hover:bg-surface-container'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-gutter-sm w-full lg:w-auto">
                <div className="relative flex-1 sm:w-60">
                  <span
                    className="material-symbols-outlined text-on-surface-variant text-title-md absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  >
                    search
                  </span>
                  <label htmlFor="gift-search" className="sr-only">
                    Search gifts
                  </label>
                  <input
                    id="gift-search"
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search Bible, cross, card..."
                    className="w-full rounded border border-outline-variant bg-surface pl-9 pr-3 py-2 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <label htmlFor="price-filter" className="sr-only">
                  Filter by price range
                </label>
                <select
                  id="price-filter"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="rounded border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="all">All Prices (₹500+)</option>
                  <option value="500-650">₹500 – ₹650 (Budget)</option>
                  <option value="651-1100">₹651 – ₹1,100</option>
                  <option value="1101+">₹1,101 &amp; Above</option>
                </select>
              </div>
            </div>

            <div className="rounded bg-surface border border-outline-variant px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <p className="font-body text-body-md text-on-surface-variant flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-primary text-title-md shrink-0"
                  aria-hidden="true"
                >
                  verified_user
                </span>
                <span>
                  <strong className="text-on-surface">Hybrid Model C:</strong> Placing a gift order
                  does not automatically grant a church blessing. Blessing requests are reviewed
                  separately by authorized church representatives.
                </span>
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md">
                <WhatsAppLink
                  variant="subtle"
                  label="Ask on WhatsApp"
                  message="Hello Devine Blessings, I would like help choosing a Christian gift from your marketplace."
                />
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-label text-label-md text-primary hover:underline cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          </section>

          {/* Product Grid */}
          {filtered.length > 0 ? (
            <section
              aria-label="Gift catalogue"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
            >
              {filtered.map((product) => {
                const qty = getQty(product.id);
                return (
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
                        <h2 className="font-headline text-headline-md text-on-surface">
                          {product.title}
                        </h2>
                        <p className="font-body text-body-md text-on-surface-variant text-pretty">
                          {product.description}
                        </p>
                      </div>
                    </div>
                    <div className="p-gutter-lg pt-0 flex flex-col gap-gutter-md">
                      <div className="flex items-center justify-between border-t border-outline-variant pt-gutter-md">
                        <span className="font-mono text-title-lg text-primary tabular-nums">
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                        <div className="inline-flex items-center rounded border border-outline-variant bg-surface-container-low">
                          <button
                            type="button"
                            onClick={() => setQty(product.id, qty - 1)}
                            className="px-2.5 py-1 text-on-surface hover:bg-surface-container cursor-pointer"
                            aria-label={`Decrease quantity of ${product.title}`}
                          >
                            −
                          </button>
                          <span className="px-3 py-1 font-mono text-mono-md tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQty(product.id, qty + 1)}
                            className="px-2.5 py-1 text-on-surface hover:bg-surface-container cursor-pointer"
                            aria-label={`Increase quantity of ${product.title}`}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <footer className="flex items-center gap-gutter-sm">
                        <button
                          type="button"
                          onClick={() => addToCart(product, qty)}
                          className="flex-1 px-4 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change cursor-pointer"
                        >
                          Add to Cart
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            addToCart(product, qty);
                            document
                              .getElementById('cart-summary')
                              ?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container transition-colors duration-state-change cursor-pointer"
                        >
                          Buy Now
                        </button>
                      </footer>
                    </div>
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
                redeem
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                No gifts match those filters
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-md">
                Try clearing the price filter or search term to browse all gifts starting from
                ₹500.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-on-primary-container cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Cart & Blessing Request Summary */}
          <section
            id="cart-summary"
            className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="material-symbols-outlined text-primary text-headline-md"
                    aria-hidden="true"
                  >
                    shopping_bag
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Your Gift Basket
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-surface text-on-surface-variant font-label text-label-sm border border-outline-variant tabular-nums">
                    {cartCount} {cartCount === 1 ? 'item' : 'items'}
                  </span>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">
                  {cart.length > 0
                    ? `Ready for delivery in ${pilotCity}. Adjust quantities below or proceed to checkout.`
                    : 'Select any gift above to add it to your basket.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <div className="flex flex-col sm:items-end">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Estimated Subtotal
                  </span>
                  <span className="font-mono text-headline-md text-primary tabular-nums">
                    ₹{cartSubtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('checkout')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change cursor-pointer"
                >
                  <span>Proceed to Checkout &amp; Blessing</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>

            {cart.length > 0 && (
              <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
                {cart.map((item) => (
                  <div
                    key={item.productId}
                    className="rounded-md bg-surface border border-outline-variant p-3 flex flex-wrap items-center justify-between gap-gutter-md"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        className="w-12 h-12 rounded object-cover shrink-0"
                        fallbackIcon="redeem"
                      />
                      <div className="min-w-0">
                        <p className="font-title text-title-md text-on-surface truncate">
                          {item.title}
                        </p>
                        <p className="font-body text-body-md text-on-surface-variant">
                          ₹{item.price.toLocaleString('en-IN')} each
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-gutter-md shrink-0">
                      <div className="inline-flex items-center rounded border border-outline-variant bg-surface-container-low">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.productId, item.quantity - 1)}
                          className="px-2.5 py-1 text-on-surface hover:bg-surface-container cursor-pointer"
                          aria-label={`Remove one ${item.title}`}
                        >
                          −
                        </button>
                        <span className="px-3 py-1 font-mono text-mono-md tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.productId, item.quantity + 1)}
                          className="px-2.5 py-1 text-on-surface hover:bg-surface-container cursor-pointer"
                          aria-label={`Add one more ${item.title}`}
                        >
                          +
                        </button>
                      </div>
                      <span className="font-mono text-title-md text-primary tabular-nums min-w-[72px] text-right">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId)}
                        aria-label={`Remove ${item.title} from cart`}
                        className="text-on-surface-variant hover:text-error cursor-pointer p-1"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          delete
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </MainShell>
  );
};
