import React, { useEffect, useMemo, useState } from 'react';

export type PaymentTab = 'upi-qr' | 'card' | 'netbanking';

export const RazorpayMark: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
    <path d="M14.6 2L6.8 14.5h4.1L7.5 22l10.2-12.5h-4.4L14.6 2z" fill="#3395FF" />
    <path d="M11.6 10.5L6.8 14.5h4.1L7.5 22l4.1-11.5z" fill="#072654" fillOpacity="0.45" />
  </svg>
);

/**
 * Renders a crisp deterministic QR-style SVG graphic for demonstration purposes.
 * Clearly labeled as Demo/Test QR in the UI so users know no real funds are charged.
 */
export const DemoQRCode: React.FC<{ size?: number; seedText?: string }> = ({
  size = 180,
  seedText = 'DEVINE-BLESSINGS-RAZORPAY',
}) => {
  const modules = 25;
  const cells = useMemo(() => {
    const grid: boolean[][] = Array.from({ length: modules }, () => Array(modules).fill(false));

    const drawFinder = (startR: number, startC: number) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
          const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[startR + r][startC + c] = isBorder || isCenter;
        }
      }
    };

    const isFinderZone = (r: number, c: number) =>
      (r < 8 && c < 8) || (r < 8 && c >= modules - 8) || (r >= modules - 8 && c < 8);

    const isAlignmentZone = (r: number, c: number) => r >= 16 && r <= 20 && c >= 16 && c <= 20;

    drawFinder(0, 0);
    drawFinder(0, modules - 7);
    drawFinder(modules - 7, 0);

    // Alignment pattern (bottom-right)
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const isBorder = r === 0 || r === 4 || c === 0 || c === 4;
        const isCenter = r === 2 && c === 2;
        grid[16 + r][16 + c] = isBorder || isCenter;
      }
    }

    // Timing patterns
    for (let i = 8; i < modules - 8; i++) {
      grid[6][i] = i % 2 === 0;
      grid[i][6] = i % 2 === 0;
    }

    // Deterministic data modules from seedText
    let hash = 2166136261;
    for (let i = 0; i < seedText.length; i++) {
      hash ^= seedText.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    for (let r = 0; r < modules; r++) {
      for (let c = 0; c < modules; c++) {
        if (isFinderZone(r, c) || isAlignmentZone(r, c) || r === 6 || c === 6) continue;
        // Clear small central logo space
        if (r >= 10 && r <= 14 && c >= 10 && c <= 14) continue;
        hash ^= (r * 31 + c * 17) >>> 0;
        hash = Math.imul(hash, 16777619) >>> 0;
        grid[r][c] = (hash & 1) === 1;
      }
    }

    return grid;
  }, [seedText]);

  const cellSize = size / modules;

  return (
    <div
      className="relative inline-flex items-center justify-center bg-white p-3 rounded-lg border border-outline-variant shadow-sm"
      role="img"
      aria-label="Demo UPI QR code for Razorpay test checkout"
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="block">
        <rect width={size} height={size} fill="#FFFFFF" />
        {cells.map((row, r) =>
          row.map((filled, c) =>
            filled ? (
              <rect
                key={`${r}-${c}`}
                x={c * cellSize}
                y={r * cellSize}
                width={cellSize + 0.15}
                height={cellSize + 0.15}
                rx={cellSize * 0.15}
                fill="#072654"
              />
            ) : null
          )
        )}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-8 h-8 rounded-md bg-white border border-outline-variant shadow flex items-center justify-center">
          <RazorpayMark className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};

interface RazorpayDemoModalProps {
  open: boolean;
  amount: number;
  initialTab: PaymentTab;
  customerName: string;
  customerPhone: string;
  onClose: () => void;
  onSuccess: (paymentMethodLabel: string, paymentId: string) => void;
}

const BANKS = [
  'State Bank of India',
  'HDFC Bank',
  'ICICI Bank',
  'Axis Bank',
  'Kotak Mahindra Bank',
  'Union Bank of India',
];

export const RazorpayDemoModal: React.FC<RazorpayDemoModalProps> = ({
  open,
  amount,
  initialTab,
  customerName,
  customerPhone,
  onClose,
  onSuccess,
}) => {
  const [tab, setTab] = useState<PaymentTab>(initialTab);
  const [upiId, setUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState(BANKS[0]);
  const [cardNumber, setCardNumber] = useState('4111 1111 1111 1111');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('123');
  const [secondsLeft, setSecondsLeft] = useState(299);
  const [copied, setCopied] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'processing' | 'failed'>('idle');

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setSecondsLeft(299);
      setPhase('idle');
      setCopied(false);
    }
  }, [open, initialTab]);

  useEffect(() => {
    if (!open || phase === 'processing') return;
    const t = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [open, phase]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && phase !== 'processing') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, phase, onClose]);

  if (!open) return null;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleCopyUpi = () => {
    try {
      navigator.clipboard?.writeText('devineblessings@razorpay');
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleSimulateSuccess = () => {
    setPhase('processing');
    window.setTimeout(() => {
      const paymentId = `pay_DEMO${Math.floor(10000000 + Math.random() * 89999999)}`;
      const methodLabel =
        tab === 'upi-qr'
          ? 'Razorpay · UPI / QR Code (Demo)'
          : tab === 'card'
            ? 'Razorpay · Card (Demo)'
            : `Razorpay · Net Banking · ${selectedBank} (Demo)`;
      onSuccess(methodLabel, paymentId);
    }, 1100);
  };

  const handleSimulateFailure = () => {
    setPhase('processing');
    window.setTimeout(() => {
      setPhase('failed');
    }, 700);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rzp-modal-title"
    >
      <div className="w-full max-w-2xl rounded-xl overflow-hidden bg-surface border border-outline-variant shadow-2xl flex flex-col">
        {/* Razorpay Header */}
        <div className="bg-[#072654] text-white px-5 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-lg bg-white text-[#651B2E] flex items-center justify-center font-headline font-bold text-lg shrink-0">
              DB
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 id="rzp-modal-title" className="font-title text-title-md text-white leading-tight truncate">
                  Devine Blessings
                </h2>
                <span className="px-2 py-0.5 rounded bg-[#3395FF]/25 border border-[#3395FF]/50 text-[#9CCBFF] font-label text-label-sm">
                  Test Mode
                </span>
              </div>
              <p className="font-body text-xs text-white/75 flex items-center gap-1 mt-0.5">
                <span className="material-symbols-outlined text-[14px] text-[#3395FF]" aria-hidden="true">
                  verified_user
                </span>
                <span>Razorpay Trusted Business · Demo Gateway</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right">
              <span className="block text-[11px] uppercase tracking-wider text-white/70">
                Total
              </span>
              <span className="font-mono text-title-lg font-bold text-white tabular-nums">
                ₹{amount.toLocaleString('en-IN')}.00
              </span>
            </div>
            <button
              type="button"
              disabled={phase === 'processing'}
              onClick={onClose}
              aria-label="Close payment window"
              className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white cursor-pointer disabled:opacity-40"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        {/* Notice Strip */}
        <div className="bg-[#EEF6FF] border-b border-[#CCE2FF] px-5 py-2 flex items-center justify-between gap-2 text-xs text-[#072654]">
          <span className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[15px] text-[#3395FF]" aria-hidden="true">
              info
            </span>
            <span>Demo checkout only — no real money will be deducted.</span>
          </span>
          <span className="font-mono tabular-nums hidden sm:inline">
            {customerPhone}
          </span>
        </div>

        {/* Body */}
        {phase === 'processing' ? (
          <div className="py-16 px-6 flex flex-col items-center text-center gap-3">
            <div className="w-12 h-12 rounded-full border-4 border-[#CCE2FF] border-t-[#3395FF] animate-spin" />
            <h3 className="font-headline text-headline-md text-on-surface">
              Verifying Demo Payment...
            </h3>
            <p className="font-body text-body-md text-on-surface-variant max-w-sm">
              Simulating Razorpay authorization for <strong>₹{amount.toLocaleString('en-IN')}</strong>.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Sidebar Tabs */}
            <nav
              aria-label="Payment options"
              className="md:col-span-4 bg-surface-container-low border-b md:border-b-0 md:border-r border-outline-variant p-3 flex md:flex-col gap-1.5 overflow-x-auto"
            >
              {(
                [
                  { id: 'upi-qr', label: 'UPI / QR Code', sub: 'GPay, PhonePe, Paytm', icon: 'qr_code_2' },
                  { id: 'card', label: 'Card', sub: 'Visa, Master, RuPay', icon: 'credit_card' },
                  { id: 'netbanking', label: 'Netbanking', sub: 'All Indian banks', icon: 'account_balance' },
                ] as { id: PaymentTab; label: string; sub: string; icon: string }[]
              ).map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setTab(item.id);
                      setPhase('idle');
                    }}
                    className={`flex items-center gap-2.5 text-left px-3 py-2.5 rounded-lg transition-colors duration-state-change cursor-pointer shrink-0 md:w-full ${
                      active
                        ? 'bg-surface border border-[#3395FF] text-[#072654] shadow-sm'
                        : 'border border-transparent text-on-surface-variant hover:bg-surface-container'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-title-md ${
                        active ? 'text-[#3395FF]' : 'text-on-surface-variant'
                      }`}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <div className="min-w-0">
                      <span className="font-label text-label-md block whitespace-nowrap">
                        {item.label}
                      </span>
                      <span className="hidden md:block text-[11px] text-on-surface-variant truncate">
                        {item.sub}
                      </span>
                    </div>
                  </button>
                );
              })}
            </nav>

            {/* Active Payment Panel */}
            <div className="md:col-span-8 p-5 flex flex-col gap-4">
              {phase === 'failed' && (
                <div className="rounded-lg bg-error-container text-on-error-container px-3.5 py-2.5 text-sm flex items-start gap-2">
                  <span className="material-symbols-outlined text-title-md shrink-0 mt-0.5" aria-hidden="true">
                    error
                  </span>
                  <span>
                    <strong>Simulated Payment Failed:</strong> Bank authorization was declined in test
                    mode. Please retry below.
                  </span>
                </div>
              )}

              {tab === 'upi-qr' && (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <DemoQRCode
                      size={148}
                      seedText={`DB-${amount}-${customerName}`}
                    />
                    <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-2 min-w-0">
                      <span className="font-title text-title-md text-on-surface">
                        Scan with any UPI App
                      </span>
                      <p className="font-body text-sm text-on-surface-variant">
                        Open Google Pay, PhonePe, Paytm, or BHIM and scan this demo QR code.
                      </p>
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 text-[11px] font-label text-[#072654]">
                        <span className="px-2 py-0.5 rounded bg-surface-container border border-outline-variant">
                          GPay
                        </span>
                        <span className="px-2 py-0.5 rounded bg-surface-container border border-outline-variant">
                          PhonePe
                        </span>
                        <span className="px-2 py-0.5 rounded bg-surface-container border border-outline-variant">
                          Paytm
                        </span>
                        <span className="px-2 py-0.5 rounded bg-surface-container border border-outline-variant">
                          BHIM
                        </span>
                      </div>
                      <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                        QR valid for {mins}:{secs}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[11px] text-on-surface-variant block">Demo UPI ID</span>
                      <span className="font-mono text-sm text-on-surface truncate block">
                        devineblessings@razorpay
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyUpi}
                      className="px-3 py-1.5 rounded border border-outline-variant bg-surface font-label text-label-sm text-primary hover:bg-surface-container cursor-pointer shrink-0"
                    >
                      {copied ? 'Copied!' : 'Copy'}
                    </button>
                  </div>

                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-on-surface-variant">
                      Or enter your UPI ID (optional)
                    </span>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="yourname@okaxis"
                      className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface font-mono focus:border-[#3395FF] focus:ring-1 focus:ring-[#3395FF] focus:outline-none"
                    />
                  </label>
                </div>
              )}

              {tab === 'card' && (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-title text-title-md text-on-surface">
                      Pay Using Card (Test Mode)
                    </span>
                    <span className="text-[11px] font-label text-on-surface-variant">
                      Visa · Master · RuPay
                    </span>
                  </div>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-on-surface-variant">
                      Card Number
                    </span>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-mono text-body-md text-on-surface tabular-nums focus:border-[#3395FF] focus:ring-1 focus:ring-[#3395FF] focus:outline-none"
                    />
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex flex-col gap-1">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Expiry (MM/YY)
                      </span>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-mono text-body-md text-on-surface tabular-nums focus:border-[#3395FF] focus:ring-1 focus:ring-[#3395FF] focus:outline-none"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="font-label text-label-sm text-on-surface-variant">CVV</span>
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-mono text-body-md text-on-surface tabular-nums focus:border-[#3395FF] focus:ring-1 focus:ring-[#3395FF] focus:outline-none"
                      />
                    </label>
                  </div>
                  <p className="text-xs text-on-surface-variant bg-surface-container rounded px-3 py-2">
                    Pre-filled with dummy test card values. Do not enter real card details.
                  </p>
                </div>
              )}

              {tab === 'netbanking' && (
                <div className="flex flex-col gap-3">
                  <span className="font-title text-title-md text-on-surface">
                    Select Bank (Demo)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {BANKS.map((bank) => {
                      const active = selectedBank === bank;
                      return (
                        <button
                          key={bank}
                          type="button"
                          onClick={() => setSelectedBank(bank)}
                          className={`text-left px-3 py-2.5 rounded-lg border font-body text-sm transition-colors duration-state-change cursor-pointer flex items-center gap-2 ${
                            active
                              ? 'border-[#3395FF] bg-[#EEF6FF] text-[#072654] font-bold'
                              : 'border-outline-variant bg-surface text-on-surface hover:bg-surface-container'
                          }`}
                        >
                          <span
                            className="material-symbols-outlined text-title-md text-[#3395FF]"
                            aria-hidden="true"
                          >
                            account_balance
                          </span>
                          <span className="truncate">{bank}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Simulation Actions */}
              <div className="pt-2 border-t border-outline-variant flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={handleSimulateSuccess}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#072654] hover:bg-[#0B3573] text-white font-label text-label-md transition-colors duration-state-change cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md text-[#6FE7A4]" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Simulate Payment Success</span>
                </button>
                <button
                  type="button"
                  onClick={handleSimulateFailure}
                  className="px-4 py-3 rounded-lg border border-outline-variant bg-surface text-on-surface-variant hover:text-error hover:bg-error-container/40 font-label text-label-md transition-colors duration-state-change cursor-pointer"
                >
                  Simulate Failure
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Razorpay Footer */}
        <div className="bg-surface-container-low border-t border-outline-variant px-5 py-2.5 flex items-center justify-between gap-2 text-xs text-on-surface-variant">
          <span className="flex items-center gap-1.5">
            <RazorpayMark className="w-4 h-4" />
            <span>
              Secured by <strong className="text-[#072654]">Razorpay</strong>
            </span>
          </span>
          <span>256-bit Encryption · Demo Simulation</span>
        </div>
      </div>
    </div>
  );
};
