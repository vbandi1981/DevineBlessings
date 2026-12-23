import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { PilotCity, RouteKey } from '../types';
import { PWAInstallButton } from './PWAControls';
import { WhatsAppLink } from './WhatsApp';

export const BrandMark: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true" className="shrink-0">
    <rect width="36" height="36" rx="8" fill="#651B2E" />
    <path d="M18 7V29M11.5 14.5H24.5" stroke="#C6A15B" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M13 24C15.5 22 20.5 22 23 24" stroke="#FFFDF7" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const SiteFooter: React.FC<{ governanceNote?: string }> = ({ governanceNote }) => {
  const { navigate } = useApp();
  return (
    <footer id="footer" className="bg-tertiary text-on-tertiary py-section border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="text-left font-headline text-headline-md text-secondary hover:opacity-90 transition-opacity w-fit cursor-pointer"
          >
            DEVINE BLESSINGS
          </button>
          <p className="font-body text-body-md text-surface-container max-w-sm text-pretty">
            DEVINE BLESSINGS – Connecting Faith, Churches &amp; Loved Ones. Meaningful Christian
            gifts paired with respectful, church-verified blessing coordination.
          </p>
          <WhatsAppLink
            variant="footer"
            label="Connect with us on WhatsApp"
            message="Hello Devine Blessings, I would like to connect with you regarding Christian gifts and church blessings."
            className="mt-1"
          />
          <PWAInstallButton variant="footer" className="mt-0.5" />
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="font-label text-label-sm text-secondary/90 hover:text-secondary underline underline-offset-4 w-fit mt-1 cursor-pointer"
          >
            View Sacred Welcome Page
          </button>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-on-tertiary">Platform</h3>
          <button
            type="button"
            onClick={() => navigate('churches')}
            className="text-left font-body text-body-md text-surface-container hover:text-secondary cursor-pointer w-fit"
          >
            Church Directory
          </button>
          <button
            type="button"
            onClick={() => navigate('marketplace')}
            className="text-left font-body text-body-md text-surface-container hover:text-secondary cursor-pointer w-fit"
          >
            Gift Marketplace
          </button>
          <button
            type="button"
            onClick={() => navigate('church-profile', { churchId: 'st-peters' })}
            className="text-left font-body text-body-md text-surface-container hover:text-secondary cursor-pointer w-fit"
          >
            St. Peter&apos;s Lutheran Church
          </button>
          <button
            type="button"
            onClick={() => navigate('church-dashboard')}
            className="text-left font-body text-body-md text-surface-container hover:text-secondary cursor-pointer w-fit"
          >
            Church Representative Portal
          </button>
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-on-tertiary">Governance &amp; Support</h3>
          <p className="font-body text-body-md text-surface-container text-pretty">
            {governanceNote ||
              'Hybrid Model C: Gift fulfillment is managed centrally; church blessing requests are reviewed and confirmed solely by authorized church representatives.'}
          </p>
        </div>
      </div>
    </footer>
  );
};

interface MainShellProps {
  activeNav?: 'home' | 'churches' | 'services' | 'tracking' | 'dashboard' | 'marketplace';
  children: React.ReactNode;
  citySelectValue?: string;
  onCitySelectChange?: (value: string) => void;
  includeAllCitiesOption?: boolean;
  governanceNote?: string;
}

export const MainShell: React.FC<MainShellProps> = ({
  activeNav,
  children,
  citySelectValue,
  onCitySelectChange,
  includeAllCitiesOption = false,
  governanceNote,
}) => {
  const { navigate, pilotCity, setPilotCity, cartCount, user } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { key: RouteKey; id: NonNullable<MainShellProps['activeNav']>; label: string }[] = [
    { key: 'home', id: 'home', label: 'Home' },
    { key: 'churches', id: 'churches', label: 'Find a Church' },
    { key: 'services', id: 'services', label: 'Services' },
    { key: 'tracking', id: 'tracking', label: 'Track Order' },
    { key: 'dashboard', id: 'dashboard', label: 'My History' },
  ];

  const handleCityChange = (val: string) => {
    if (onCitySelectChange) {
      onCitySelectChange(val);
    }
    if (val === 'Vijayawada' || val === 'Guntur') {
      setPilotCity(val as PilotCity);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-2.5 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded cursor-pointer text-left"
          >
            <BrandMark />
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-title-md text-primary tracking-wide leading-none whitespace-nowrap">
                DEVINE BLESSINGS
              </span>
              <span className="hidden sm:block font-label text-label-sm text-on-surface-variant mt-0.5 whitespace-nowrap">
                Connecting Faith, Churches &amp; Loved Ones
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden xl:flex items-center gap-gutter-lg">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.key)}
                  className={`font-label text-label-lg py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ${
                    isActive
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-on-surface hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Global Actions & City Selector */}
          <div className="flex items-center gap-gutter-sm lg:gap-gutter-md shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 bg-surface-container border border-outline-variant rounded-full px-3 py-1.5">
              <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                near_me
              </span>
              <label htmlFor="header-city-select" className="sr-only">
                Select City
              </label>
              <select
                id="header-city-select"
                value={citySelectValue ?? pilotCity}
                onChange={(e) => handleCityChange(e.target.value)}
                className="bg-transparent border-0 p-0 pr-5 font-label text-label-md text-on-surface focus:ring-0 focus:outline-none cursor-pointer"
              >
                {includeAllCitiesOption && <option value="all">All Cities</option>}
                <option value="Vijayawada">Vijayawada, AP</option>
                <option value="Guntur">Guntur, AP</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => navigate(user.signedIn ? (user.role === 'church' ? 'church-dashboard' : 'dashboard') : 'auth')}
              className="hidden md:inline-flex font-label text-label-lg text-on-surface hover:text-primary px-2 py-1.5 transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              {user.signedIn ? (user.role === 'church' ? 'Church Portal' : user.fullName.split(' ')[0]) : 'Login / Register'}
            </button>

            <button
              type="button"
              onClick={() => navigate('marketplace')}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded border border-outline-variant bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                shopping_bag
              </span>
              <span>
                Cart{cartCount > 0 ? <span className="tabular-nums"> ({cartCount})</span> : null}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('checkout')}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                shopping_cart_checkout
              </span>
              <span className="hidden sm:inline">Checkout</span>
            </button>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant bg-surface text-on-surface hover:bg-surface-container cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="xl:hidden border-t border-outline-variant bg-surface-container-low px-gutter-md py-gutter-md flex flex-col gap-2"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate(item.key);
                }}
                className={`text-left px-3 py-2.5 rounded font-label text-label-lg cursor-pointer ${
                  activeNav === item.id
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface hover:bg-surface-container'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('marketplace');
              }}
              className="text-left px-3 py-2.5 rounded font-label text-label-lg text-on-surface hover:bg-surface-container cursor-pointer"
            >
              Gift Marketplace
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('church-dashboard');
              }}
              className="text-left px-3 py-2.5 rounded font-label text-label-lg text-on-surface hover:bg-surface-container cursor-pointer"
            >
              Church Representative Portal
            </button>
            <WhatsAppLink
              variant="subtle"
              label="Connect on WhatsApp"
              message="Hello Devine Blessings, I would like to connect with you regarding Christian gifts and church blessings."
              className="px-3 py-2.5"
            />
            <PWAInstallButton variant="drawer" />
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('auth');
              }}
              className="text-left px-3 py-2.5 rounded font-label text-label-lg text-primary hover:bg-surface-container cursor-pointer"
            >
              Login / Register
            </button>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <SiteFooter governanceNote={governanceNote} />
    </div>
  );
};

export const ToastBanner: React.FC = () => {
  const { toastMessage } = useApp();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 right-5 z-50 rounded-lg bg-tertiary text-on-tertiary border border-secondary px-4 py-3 shadow-lg flex items-center gap-2.5 max-w-sm"
    >
      <span className="material-symbols-outlined text-secondary text-title-lg shrink-0" aria-hidden="true">
        check_circle
      </span>
      <span className="font-body text-body-md">{toastMessage}</span>
    </div>
  );
};
