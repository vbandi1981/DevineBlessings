import React, { useState } from 'react';
import { BrandMark } from '../components/Layout';
import { WhatsAppLink } from '../components/WhatsApp';
import { useApp } from '../context/AppContext';
import type { PilotCity, UserRole } from '../types';

export const AuthPortal: React.FC = () => {
  const { navigate, signIn, setPilotCity } = useApp();
  const [role, setRole] = useState<UserRole>('customer');
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [showPwd, setShowPwd] = useState(false);

  const [email, setEmail] = useState('anand.rao@example.in');
  const [password, setPassword] = useState('••••••••••');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState<PilotCity>('Vijayawada');
  const [churchName, setChurchName] = useState('');
  const [repRole, setRepRole] = useState('Senior Pastor / Priest');
  const [denom, setDenom] = useState('');

  const [feedback, setFeedback] = useState<{
    text: string;
    linkLabel: string;
    target: 'home' | 'church-dashboard';
  } | null>(null);

  const switchRole = (nextRole: UserRole) => {
    setRole(nextRole);
    setFeedback(null);
    if (mode === 'signin') {
      setEmail(
        nextRole === 'customer' ? 'anand.rao@example.in' : 'parish.office@stpetersvja.org'
      );
    } else {
      setEmail('');
    }
  };

  const switchMode = (nextMode: 'signin' | 'register') => {
    setMode(nextMode);
    setFeedback(null);
    if (nextMode === 'signin') {
      setEmail(role === 'customer' ? 'anand.rao@example.in' : 'parish.office@stpetersvja.org');
    } else {
      setEmail('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPilotCity(city);
    signIn(role, email, fullName.trim() || undefined);

    if (role === 'customer') {
      setFeedback({
        text:
          mode === 'signin'
            ? 'Signed in as Believer.'
            : 'Believer account created! You can now send gifts and request blessings.',
        linkLabel: 'Enter Devine Blessings →',
        target: 'home',
      });
    } else {
      setFeedback({
        text:
          mode === 'signin'
            ? 'Signed in to the Authorized Church Representative Portal.'
            : 'Church onboarding request submitted (Status: Onboarding / Partnership Pending).',
        linkLabel: 'Open Church Blessing Dashboard →',
        target: 'church-dashboard',
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-container-low text-on-surface">
      {/* Minimal Auth Header */}
      <header className="bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Homepage</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <BrandMark />
            <span className="font-headline text-title-md text-primary tracking-wide leading-none">
              DEVINE BLESSINGS
            </span>
          </button>
        </div>
      </header>

      {/* Centered Auth Card */}
      <main className="flex-1 flex items-center justify-center py-section px-gutter-md">
        <section className="w-full max-w-lg rounded-xl bg-surface border border-outline-variant p-gutter-lg lg:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-1 text-center">
            <span className="font-label text-label-md text-primary">
              Member &amp; Parish Access
            </span>
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
              Welcome to Devine Blessings
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Sign in or register as a believer sending gifts, or as an authorized church
              representative.
            </p>
          </div>

          {/* Role Switcher */}
          <div
            className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-surface-container border border-outline-variant"
            role="tablist"
            aria-label="Account Type"
          >
            <button
              type="button"
              role="tab"
              aria-selected={role === 'customer'}
              onClick={() => switchRole('customer')}
              className={`py-2.5 px-3 rounded-md font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                role === 'customer'
                  ? 'bg-surface text-primary border border-outline-variant'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Believer / Customer
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={role === 'church'}
              onClick={() => switchRole('church')}
              className={`py-2.5 px-3 rounded-md font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                role === 'church'
                  ? 'bg-surface text-primary border border-outline-variant'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Church Representative
            </button>
          </div>

          {/* Sign In / Register Switcher */}
          <div className="flex items-center justify-center gap-gutter-lg border-b border-outline-variant pb-gutter-sm">
            <button
              type="button"
              onClick={() => switchMode('signin')}
              className={`font-label text-label-lg pb-1 cursor-pointer ${
                mode === 'signin'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => switchMode('register')}
              className={`font-label text-label-lg pb-1 cursor-pointer ${
                mode === 'register'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {role === 'church' ? 'Onboard Church' : 'Create Account'}
            </button>
          </div>

          {/* Auth Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            {mode === 'register' && (
              <div className="flex flex-col gap-gutter-md">
                {role === 'church' && (
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="church-name-input"
                        className="font-label text-label-md text-on-surface"
                      >
                        Church / Parish Name
                      </label>
                      <input
                        id="church-name-input"
                        type="text"
                        value={churchName}
                        onChange={(e) => setChurchName(e.target.value)}
                        placeholder="e.g. St. Peter's Lutheran Church (East Parish)"
                        className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                      <div className="flex flex-col gap-1">
                        <label
                          htmlFor="rep-role-input"
                          className="font-label text-label-md text-on-surface"
                        >
                          Representative Role
                        </label>
                        <select
                          id="rep-role-input"
                          value={repRole}
                          onChange={(e) => setRepRole(e.target.value)}
                          className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                        >
                          <option>Senior Pastor / Priest</option>
                          <option>Parish Secretary</option>
                          <option>Authorized Deacon / Elder</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-1">
                        <label
                          htmlFor="denom-input"
                          className="font-label text-label-md text-on-surface"
                        >
                          Denomination / Diocese
                        </label>
                        <input
                          id="denom-input"
                          type="text"
                          value={denom}
                          onChange={(e) => setDenom(e.target.value)}
                          placeholder="e.g. Lutheran / CSI / Catholic"
                          className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="full-name-input"
                    className="font-label text-label-md text-on-surface"
                  >
                    Full Name
                  </label>
                  <input
                    id="full-name-input"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="phone-input"
                      className="font-label text-label-md text-on-surface"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="phone-input"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98480 00000"
                      className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-mono text-mono-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none tabular-nums"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="pilot-city-input"
                      className="font-label text-label-md text-on-surface"
                    >
                      City
                    </label>
                    <select
                      id="pilot-city-input"
                      value={city}
                      onChange={(e) => setCity(e.target.value as PilotCity)}
                      className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      <option value="Vijayawada">Vijayawada, AP</option>
                      <option value="Guntur">Guntur, AP</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-1">
              <label htmlFor="email-input" className="font-label text-label-md text-on-surface">
                Email Address
              </label>
              <input
                id="email-input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="password-input"
                  className="font-label text-label-md text-on-surface"
                >
                  Password
                </label>
                {mode === 'signin' && (
                  <button
                    type="button"
                    onClick={() =>
                      setFeedback({
                        text: 'A password reset link would be sent to your registered email address in production.',
                        linkLabel: 'Continue to Homepage →',
                        target: 'home',
                      })
                    }
                    className="font-label text-label-sm text-primary hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  id="password-input"
                  type={showPwd ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 pr-11 rounded-md border border-outline-variant bg-surface font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
                <button
                  type="button"
                  aria-label={showPwd ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {showPwd ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {mode === 'register' && role === 'church' && (
              <p className="rounded-md bg-secondary-container p-gutter-sm font-body text-body-md text-on-secondary-container text-pretty">
                New church onboarding requests are held in{' '}
                <strong>Onboarding / Partnership Pending</strong> status until verified by DEVINE
                BLESSINGS.
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change cursor-pointer"
            >
              {role === 'customer'
                ? mode === 'signin'
                  ? 'Sign In as Believer'
                  : 'Create Believer Account'
                : mode === 'signin'
                  ? 'Sign In to Church Portal'
                  : 'Submit Church Onboarding Request'}
            </button>
          </form>

          {role === 'customer' && (
            <p className="text-center font-body text-body-md text-on-surface-variant">
              Need full denomination &amp; parish profile setup?{' '}
              <button
                type="button"
                onClick={() => navigate('create-account')}
                className="font-label text-label-md text-primary hover:underline cursor-pointer"
              >
                Open Full Registration Form
              </button>
            </p>
          )}

          {/* Feedback Banner */}
          {feedback && (
            <div className="rounded-lg bg-success-container border border-outline-variant p-gutter-md flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-success text-title-md shrink-0 mt-0.5"
                aria-hidden="true"
              >
                check_circle
              </span>
              <div className="flex flex-col gap-1">
                <p className="font-body text-body-md text-on-surface">{feedback.text}</p>
                <button
                  type="button"
                  onClick={() => navigate(feedback.target)}
                  className="text-left font-label text-label-md text-primary hover:underline cursor-pointer"
                >
                  {feedback.linkLabel}
                </button>
              </div>
            </div>
          )}
          <div className="flex justify-center border-t border-outline-variant pt-gutter-md">
            <WhatsAppLink
              variant="subtle"
              label="Need help signing in? Chat on WhatsApp"
              message="Hello Devine Blessings, I need help signing in or registering my account."
            />
          </div>
        </section>
      </main>
    </div>
  );
};
