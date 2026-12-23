import React, { useState } from 'react';
import { BrandMark, SiteFooter } from '../components/Layout';
import {
  DemoQRCode,
  RazorpayDemoModal,
  RazorpayMark,
  type PaymentTab,
} from '../components/RazorpayDemoModal';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppLink } from '../components/WhatsApp';
import { useApp } from '../context/AppContext';
import { INITIAL_CART } from '../data/seed';
import type { OrderRecord, PilotCity } from '../types';

const CHURCH_OPTIONS = [
  {
    id: 'st-peters',
    value: "St. Peter's Lutheran Church (East Parish), Samba Murthy Road, Vijayawada",
    label:
      "St. Peter's Lutheran Church (East Parish) · Samba Murthy Rd, Vijayawada",
  },
  {
    id: 'st-pauls-csi',
    value: "St. Paul's CSI Centenary Church, Vijayawada",
    label: "St. Paul's CSI Centenary Church · Benz Circle, Vijayawada (Prospective Demo)",
  },
  {
    id: 'grace-lutheran-guntur',
    value: 'Grace Lutheran Fellowship Church, Guntur',
    label: 'Grace Lutheran Fellowship Church · Brodipet, Guntur (Prospective Demo)',
  },
];

export const CheckoutPage: React.FC = () => {
  const {
    navigate,
    pilotCity,
    setPilotCity,
    cart,
    placeOrder,
    selectedChurchForCheckout,
    setSelectedChurchForCheckout,
    preselectBlessingOnCheckout,
  } = useApp();

  const [city, setCity] = useState<PilotCity>(pilotCity);
  const [requestBlessing, setRequestBlessing] = useState<boolean>(preselectBlessingOnCheckout);
  const [selectedChurch, setSelectedChurch] = useState<string>(
    CHURCH_OPTIONS.some((c) => c.value === selectedChurchForCheckout)
      ? selectedChurchForCheckout
      : CHURCH_OPTIONS[0].value
  );
  const [recipientName, setRecipientName] = useState('Graceamma Rao');
  const [recipientPhone, setRecipientPhone] = useState('+91 98480 12345');
  const [recipientAddress, setRecipientAddress] = useState(
    'Door No. 27-14-42, Governorpet, Near Samba Murthy Road'
  );
  const [recipientPin, setRecipientPin] = useState(city === 'Guntur' ? '522002' : '520002');
  const [occasion, setOccasion] = useState('Birthday');
  const [personalMessage, setPersonalMessage] = useState(
    "Wishing you abundant peace, health, and God's grace on your special day. With love from our family."
  );
  const [paymentTab, setPaymentTab] = useState<PaymentTab>('upi-qr');
  const [razorpayOpen, setRazorpayOpen] = useState(false);
  const [demoPaymentId, setDemoPaymentId] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<OrderRecord | null>(null);

  const summaryItems = cart.length > 0 ? cart : INITIAL_CART;
  const subtotal = summaryItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const handleCityChange = (nextCity: PilotCity) => {
    setCity(nextCity);
    setPilotCity(nextCity);
    setRecipientPin(nextCity === 'Vijayawada' ? '520002' : '522002');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRazorpayOpen(true);
  };

  const handlePaymentSuccess = (paymentMethodLabel: string, paymentId: string) => {
    setRazorpayOpen(false);
    setDemoPaymentId(paymentId);
    setSelectedChurchForCheckout(selectedChurch);
    const churchObj = CHURCH_OPTIONS.find((c) => c.value === selectedChurch) || CHURCH_OPTIONS[0];
    const order = placeOrder({
      city,
      requestBlessing,
      churchName: selectedChurch,
      churchId: churchObj.id,
      recipientName: recipientName.trim() || 'Loved One',
      recipientPhone: recipientPhone.trim(),
      recipientAddress: recipientAddress.trim(),
      recipientPin: recipientPin.trim(),
      occasion,
      personalMessage: personalMessage.trim(),
      paymentMethod: `${paymentMethodLabel}`,
    });
    setSubmittedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Focused Task Flow Header */}
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md min-w-0">
            <button
              type="button"
              onClick={() => navigate('marketplace')}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
              <span className="hidden sm:inline">Back to Marketplace</span>
            </button>
            <span className="hidden sm:inline-block h-6 w-px bg-outline-variant" aria-hidden="true" />
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-2.5 min-w-0 cursor-pointer"
            >
              <BrandMark size={32} />
              <span className="font-headline text-title-md text-primary tracking-wide leading-none whitespace-nowrap">
                DEVINE BLESSINGS
              </span>
            </button>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container border border-outline-variant font-label text-label-sm text-on-surface">
              <span className="material-symbols-outlined text-primary text-label-md" aria-hidden="true">
                lock
              </span>
              <span>Secure Checkout</span>
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          {/* Page Heading & Step Progress */}
          <section className="flex flex-col gap-gutter-md border-b border-outline-variant pb-gutter-lg">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-primary">
                  Hybrid Model C · Gift Order &amp; Optional Church Blessing
                </span>
                <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                  Complete Your Gift &amp; Blessing Request
                </h1>
              </div>
              <div className="flex flex-wrap items-center gap-2 font-label text-label-sm">
                <span
                  className={`px-3 py-1 rounded-full border ${
                    !submittedOrder
                      ? 'bg-primary-container text-on-primary-container border-primary'
                      : 'bg-surface-container text-on-surface-variant border-outline-variant'
                  }`}
                >
                  1. Delivery &amp; Blessing
                </span>
                <span className="text-on-surface-variant" aria-hidden="true">
                  →
                </span>
                <span
                  className={`px-3 py-1 rounded-full border ${
                    submittedOrder
                      ? 'bg-primary-container text-on-primary-container border-primary'
                      : 'bg-surface-container text-on-surface-variant border-outline-variant'
                  }`}
                >
                  2. Order Confirmation
                </span>
              </div>
            </div>
          </section>

          {!submittedOrder ? (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
            >
              {/* Left Column */}
              <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
                {/* Step 1: City Selection */}
                <section className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-headline text-headline-md text-on-surface">
                      1. Confirm Delivery City
                    </h2>
                    <span className="px-3 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                      Delivery Area
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    Choose your preferred delivery city to confirm church and gift availability.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    {(['Vijayawada', 'Guntur'] as PilotCity[]).map((c) => {
                      const active = city === c;
                      return (
                        <label
                          key={c}
                          className={`cursor-pointer rounded-md p-gutter-md flex items-center justify-between gap-2 transition-colors duration-state-change ${
                            active
                              ? 'border-2 border-primary bg-primary-container'
                              : 'border border-outline-variant bg-surface hover:bg-surface-container'
                          }`}
                        >
                          <div className="flex flex-col">
                            <span
                              className={`font-title text-title-md ${
                                active ? 'text-on-primary-container' : 'text-on-surface'
                              }`}
                            >
                              {c}
                            </span>
                            <span
                              className={`font-body text-body-md ${
                                active ? 'text-on-primary-container' : 'text-on-surface-variant'
                              }`}
                            >
                              Andhra Pradesh
                            </span>
                          </div>
                          <input
                            type="radio"
                            name="pilotCity"
                            value={c}
                            checked={active}
                            onChange={() => handleCityChange(c)}
                            className="text-primary focus:ring-primary accent-[#651B2E]"
                          />
                        </label>
                      );
                    })}
                  </div>
                </section>

                {/* Step 2: Blessing Preference & Church */}
                <section className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-headline text-headline-md text-on-surface">
                      2. Blessing Preference &amp; Church
                    </h2>
                    <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                      Separate Review
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-gutter-sm">
                    <label
                      className={`cursor-pointer rounded-md bg-surface p-gutter-md flex items-start gap-3 ${
                        requestBlessing
                          ? 'border-2 border-primary'
                          : 'border border-outline-variant hover:bg-surface-container'
                      }`}
                    >
                      <input
                        type="radio"
                        name="blessingPref"
                        checked={requestBlessing}
                        onChange={() => setRequestBlessing(true)}
                        className="mt-1 accent-[#651B2E]"
                      />
                      <div className="flex flex-col gap-1">
                        <span className="font-title text-title-md text-on-surface">
                          Request a blessing from a participating church
                        </span>
                        <span className="font-body text-body-md text-on-surface-variant">
                          Your blessing request is routed separately to the selected church&apos;s
                          authorized representative for review and scheduling.
                        </span>
                      </div>
                    </label>

                    <label
                      className={`cursor-pointer rounded-md bg-surface p-gutter-md flex items-start gap-3 ${
                        !requestBlessing
                          ? 'border-2 border-primary'
                          : 'border border-outline-variant hover:bg-surface-container'
                      }`}
                    >
                      <input
                        type="radio"
                        name="blessingPref"
                        checked={!requestBlessing}
                        onChange={() => setRequestBlessing(false)}
                        className="mt-1 accent-[#651B2E]"
                      />
                      <div className="flex flex-col gap-1">
                        <span className="font-title text-title-md text-on-surface">
                          Send the gift without a blessing request
                        </span>
                        <span className="font-body text-body-md text-on-surface-variant">
                          Deliver the gift and personal message card directly to your loved one.
                        </span>
                      </div>
                    </label>
                  </div>

                  {requestBlessing && (
                    <div className="rounded-md bg-surface border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                      <label
                        htmlFor="selected-church"
                        className="font-label text-label-md text-on-surface"
                      >
                        Select Church for Blessing Request
                      </label>
                      <select
                        id="selected-church"
                        value={selectedChurch}
                        onChange={(e) => setSelectedChurch(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface-container-low px-3 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      >
                        {CHURCH_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <div className="rounded bg-primary-container p-3 flex items-start gap-2 text-on-primary-container">
                        <span
                          className="material-symbols-outlined text-title-md shrink-0 mt-0.5"
                          aria-hidden="true"
                        >
                          info
                        </span>
                        <p className="font-body text-body-md text-pretty">
                          <strong>Blessing Policy:</strong> Placing a gift order never automatically
                          grants a blessing. The church representative independently reviews, accepts
                          or declines, and schedules all blessing requests.
                        </p>
                      </div>
                    </div>
                  )}
                </section>

                {/* Step 3: Recipient Details & Personal Message */}
                <section className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    3. Recipient Details &amp; Personal Message
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-on-surface">
                        Recipient Full Name *
                      </span>
                      <input
                        type="text"
                        required
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-on-surface">
                        Recipient Mobile Number *
                      </span>
                      <input
                        type="tel"
                        required
                        value={recipientPhone}
                        onChange={(e) => setRecipientPhone(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface font-mono focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none tabular-nums"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5 sm:col-span-2">
                      <span className="font-label text-label-md text-on-surface">
                        Delivery Address *
                      </span>
                      <input
                        type="text"
                        required
                        value={recipientAddress}
                        onChange={(e) => setRecipientAddress(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-on-surface">
                        City
                      </span>
                      <input
                        type="text"
                        readOnly
                        value={`${city}, Andhra Pradesh`}
                        className="w-full rounded border border-outline-variant bg-surface-container px-3 py-2 text-body-md text-on-surface-variant cursor-not-allowed"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-on-surface">PIN Code *</span>
                      <input
                        type="text"
                        required
                        value={recipientPin}
                        onChange={(e) => setRecipientPin(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface font-mono focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none tabular-nums"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5 sm:col-span-2">
                      <span className="font-label text-label-md text-on-surface">Occasion</span>
                      <select
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      >
                        <option value="Birthday">Birthday Blessing</option>
                        <option value="Wedding Anniversary">Wedding Anniversary</option>
                        <option value="Baptism / Child Dedication">
                          Baptism / Child Dedication
                        </option>
                        <option value="Housewarming Prayer">Housewarming Prayer</option>
                        <option value="Thanksgiving & Family Prayer">
                          Thanksgiving &amp; Family Prayer
                        </option>
                      </select>
                    </label>

                    <label className="flex flex-col gap-1.5 sm:col-span-2">
                      <span className="font-label text-label-md text-on-surface">
                        Personal Message for Card
                      </span>
                      <textarea
                        rows={3}
                        value={personalMessage}
                        onChange={(e) => setPersonalMessage(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </label>
                  </div>
                </section>

                {/* Step 4: Dummy Razorpay Payment Gateway & QR Code */}
                <section className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h2 className="font-headline text-headline-md text-on-surface">
                        4. Payment Gateway (Razorpay)
                      </h2>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF6FF] border border-[#CCE2FF] text-[#072654] font-label text-label-sm">
                      <RazorpayMark className="w-4 h-4" />
                      <span>Razorpay · Test Mode</span>
                    </span>
                  </div>

                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    Temporary demo checkout powered by a simulated Razorpay interface. No real
                    payment will be charged.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                    {(
                      [
                        { id: 'upi-qr', label: 'UPI / QR Code', sub: 'Scan & Pay', icon: 'qr_code_2' },
                        { id: 'card', label: 'Card', sub: 'Visa · Master · RuPay', icon: 'credit_card' },
                        { id: 'netbanking', label: 'Net Banking', sub: 'Indian Banks', icon: 'account_balance' },
                      ] as { id: PaymentTab; label: string; sub: string; icon: string }[]
                    ).map((method) => {
                      const active = paymentTab === method.id;
                      return (
                        <label
                          key={method.id}
                          className={`cursor-pointer rounded-md bg-surface p-gutter-md flex items-center gap-2.5 ${
                            active
                              ? 'border-2 border-[#3395FF] bg-[#F5FAFF]'
                              : 'border border-outline-variant hover:bg-surface-container'
                          }`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={method.id}
                            checked={active}
                            onChange={() => setPaymentTab(method.id)}
                            className="accent-[#072654]"
                          />
                          <div className="flex flex-col min-w-0">
                            <span className="font-label text-label-md text-on-surface flex items-center gap-1">
                              <span
                                className="material-symbols-outlined text-title-md text-[#072654]"
                                aria-hidden="true"
                              >
                                {method.icon}
                              </span>
                              <span>{method.label}</span>
                            </span>
                            <span className="text-xs text-on-surface-variant">{method.sub}</span>
                          </div>
                        </label>
                      );
                    })}
                  </div>

                  {/* Inline Preview Card showing Razorpay + Demo QR Code */}
                  <div className="rounded-lg bg-surface border border-outline-variant p-gutter-md flex flex-col sm:flex-row items-center gap-gutter-lg">
                    <DemoQRCode size={124} seedText={`CHECKOUT-${subtotal}-${city}`} />
                    <div className="flex flex-col gap-2 text-center sm:text-left flex-1">
                      <div className="flex items-center justify-center sm:justify-start gap-2">
                        <RazorpayMark className="w-5 h-5" />
                        <span className="font-title text-title-md text-[#072654]">
                          Razorpay UPI QR (Demo Preview)
                        </span>
                      </div>
                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        Scan with GPay, PhonePe, Paytm, or click{' '}
                        <strong className="text-on-surface">Pay with Razorpay</strong> to open the
                        full simulated Razorpay payment window for{' '}
                        <strong className="font-mono text-primary tabular-nums">
                          ₹{subtotal.toLocaleString('en-IN')}
                        </strong>
                        .
                      </p>
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                        <span className="px-2.5 py-1 rounded bg-surface-container border border-outline-variant font-mono text-xs text-on-surface">
                          UPI ID: devineblessings@razorpay
                        </span>
                        <button
                          type="button"
                          onClick={() => setRazorpayOpen(true)}
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded bg-[#072654] text-white font-label text-label-sm hover:bg-[#0B3573] transition-colors duration-state-change cursor-pointer"
                        >
                          <span>Open Razorpay Window</span>
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            open_in_new
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              {/* Right Column: Order Summary */}
              <aside className="lg:col-span-4 rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md sticky top-24">
                <h2 className="font-headline text-headline-md text-on-surface">Order Summary</h2>

                <div className="flex flex-col gap-gutter-sm border-b border-outline-variant pb-gutter-md">
                  {summaryItems.map((item) => (
                    <div key={item.productId} className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <SafeImage
                          src={item.image}
                          alt={item.title}
                          className="w-12 h-12 rounded object-cover shrink-0"
                          fallbackIcon="redeem"
                        />
                        <div className="min-w-0">
                          <p className="font-title text-title-md text-on-surface leading-tight truncate">
                            {item.title}
                          </p>
                          <p className="font-body text-body-md text-on-surface-variant">
                            Qty: {item.quantity}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-mono-md text-on-surface tabular-nums shrink-0">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-2 font-body text-body-md">
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Gift Subtotal</span>
                    <span className="font-mono tabular-nums text-on-surface">
                      ₹{subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between text-on-surface-variant">
                    <span>City Delivery ({city})</span>
                    <span className="font-mono tabular-nums text-success">Free</span>
                  </div>
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Church Blessing Request</span>
                    <span className="font-label text-label-sm text-primary">
                      {requestBlessing ? 'Separate Review' : 'Not Requested'}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-outline-variant pt-3 mt-1">
                    <span className="font-title text-title-md text-on-surface">Total Payable</span>
                    <span className="font-mono text-headline-md text-primary tabular-nums">
                      ₹{subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-[#072654] text-white font-label text-label-lg hover:bg-[#0B3573] transition-colors duration-state-change cursor-pointer"
                >
                  <RazorpayMark className="w-5 h-5" />
                  <span>Pay ₹{subtotal.toLocaleString('en-IN')} with Razorpay</span>
                </button>

                <p className="font-body text-body-md text-on-surface-variant text-center text-pretty">
                  Blessing requests are never auto-confirmed upon payment.
                </p>

                <div className="flex justify-center pt-1 border-t border-outline-variant">
                  <WhatsAppLink
                    variant="subtle"
                    label="Questions? Chat on WhatsApp"
                    message="Hello Devine Blessings, I have a question while completing my checkout."
                  />
                </div>
              </aside>
            </form>
          ) : (
            /* Confirmation View */
            <section className="max-w-3xl mx-auto w-full flex flex-col gap-gutter-lg">
              <div className="rounded-lg bg-success-container border border-outline-variant p-gutter-xl flex flex-col items-center text-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-display-md text-success"
                  aria-hidden="true"
                >
                  task_alt
                </span>
                <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">
                  Gift Order Confirmed
                </h2>
                <p className="font-body text-body-lg text-on-surface-variant max-w-lg">
                  Thank you! Your gift order has been received for{' '}
                  <strong>{submittedOrder.city}</strong> delivery.
                </p>
                <div className="mt-2 px-4 py-2 rounded-full bg-surface border border-outline-variant font-mono text-mono-md text-on-surface tabular-nums">
                  Order ID: {submittedOrder.orderId}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                <article className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-headline text-headline-md text-on-surface">
                      Gift Delivery
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-success-container text-success font-label text-label-sm">
                      Confirmed
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Recipient:{' '}
                    <strong className="text-on-surface">{submittedOrder.recipientName}</strong>
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Estimated Delivery:{' '}
                    <strong className="text-on-surface">Tomorrow, 10:00 AM – 01:00 PM</strong>
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Total Paid:{' '}
                    <strong className="font-mono text-on-surface tabular-nums">
                      ₹{submittedOrder.totalAmount.toLocaleString('en-IN')}
                    </strong>{' '}
                    ({submittedOrder.paymentMethod})
                  </p>
                  {demoPaymentId && (
                    <p className="font-body text-sm text-on-surface-variant">
                      Payment Ref:{' '}
                      <span className="font-mono text-on-surface tabular-nums">{demoPaymentId}</span>
                    </p>
                  )}
                </article>

                <article className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-headline text-headline-md text-on-surface">
                      Blessing Request
                    </h3>
                    {submittedOrder.blessingId ? (
                      <span className="px-3 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                        Pending Church Review
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label text-label-sm">
                        Gift-Only Order
                      </span>
                    )}
                  </div>
                  <p className="font-body text-body-md text-on-surface">
                    {submittedOrder.blessingId
                      ? submittedOrder.churchName
                      : 'No church blessing requested'}
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {submittedOrder.blessingId ? (
                      <>
                        Request ID:{' '}
                        <span className="font-mono">{submittedOrder.blessingId}</span>. Awaiting
                        independent review and scheduling by an authorized church representative.
                      </>
                    ) : (
                      'Your gift and personal message card will be delivered directly.'
                    )}
                  </p>
                </article>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-gutter-md">
                <button
                  type="button"
                  onClick={() =>
                    navigate('tracking', { trackingOrderId: submittedOrder.orderId })
                  }
                  className="px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change cursor-pointer"
                >
                  Track Live Status
                </button>
                <button
                  type="button"
                  onClick={() => navigate('marketplace')}
                  className="px-6 py-3 rounded border border-outline-variant bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container transition-colors duration-state-change cursor-pointer"
                >
                  Continue Browsing Gifts
                </button>
                <button
                  type="button"
                  onClick={() => setSubmittedOrder(null)}
                  className="px-6 py-3 rounded border border-outline-variant bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container transition-colors duration-state-change cursor-pointer"
                >
                  Place Another Order
                </button>
                <WhatsAppLink
                  label="Share Order on WhatsApp"
                  message={`Hello Devine Blessings, I just placed Order ${submittedOrder.orderId}${
                    submittedOrder.blessingId
                      ? ` with Blessing Request ${submittedOrder.blessingId}`
                      : ''
                  } for ${submittedOrder.recipientName}.`}
                  className="px-6 py-3 rounded font-label text-label-lg"
                />
              </div>
            </section>
          )}
        </div>
      </main>

      <RazorpayDemoModal
        open={razorpayOpen}
        amount={subtotal}
        initialTab={paymentTab}
        customerName={recipientName}
        customerPhone={recipientPhone}
        onClose={() => setRazorpayOpen(false)}
        onSuccess={handlePaymentSuccess}
      />

      <SiteFooter />
    </div>
  );
};
