import React, { useState } from 'react';
import { BrandMark } from '../components/Layout';
import { WhatsAppLink } from '../components/WhatsApp';
import { useApp } from '../context/AppContext';
import type { PilotCity } from '../types';

export const CreateAccountPage: React.FC = () => {
  const { navigate, registerAccount } = useApp();

  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState<PilotCity>('Vijayawada');
  const [pinCode, setPinCode] = useState('520002');
  const [denomination, setDenomination] = useState('');
  const [diocese, setDiocese] = useState('');
  const [homeChurch, setHomeChurch] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [createdSummary, setCreatedSummary] = useState<string | null>(null);

  const handleCityChange = (nextCity: PilotCity) => {
    setCity(nextCity);
    setPinCode(nextCity === 'Vijayawada' ? '520002' : '522002');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      setErrorMsg('Please choose a password with at least 8 characters.');
      return;
    }
    if (password !== confirmPwd) {
      setErrorMsg('Passwords do not match. Please re-enter to confirm.');
      return;
    }
    setErrorMsg(null);
    registerAccount({
      fullName: fullName.trim() || 'Believer',
      age,
      gender,
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      city,
      pinCode: pinCode.trim(),
      denomination: denomination || 'Christian',
      diocese: diocese.trim(),
      homeChurch,
    });
    setCreatedSummary(
      `Welcome, ${fullName.trim() || 'Believer'}! Your Devine Blessings account (${denomination || 'Christian'}, ${city}) has been created.`
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-container-low text-on-surface">
      {/* Minimal Auth Header */}
      <header className="bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => navigate('auth')}
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Sign In</span>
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

      <main className="flex-1 py-section px-gutter-md">
        <div className="max-w-3xl mx-auto w-full flex flex-col gap-gutter-lg">
          <section className="rounded-xl bg-surface border border-outline-variant p-gutter-lg lg:p-gutter-xl shadow-sm flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-1 border-b border-outline-variant pb-gutter-md">
              <span className="font-label text-label-md text-primary">
                Believer Registration
              </span>
              <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                Create Your Devine Blessings Account
              </h1>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Enter your personal, contact, address, and denomination details to send Christian
                gifts and request church blessings.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-xl">
              {/* 1. Personal Details */}
              <fieldset className="flex flex-col gap-gutter-md">
                <legend className="font-headline text-headline-md text-on-surface mb-2">
                  1. Personal Details
                </legend>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
                  <div className="md:col-span-6 flex flex-col gap-1">
                    <label htmlFor="full-name" className="font-label text-label-md text-on-surface">
                      Full Name
                    </label>
                    <input
                      id="full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Anand Rao"
                      className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-3 flex flex-col gap-1">
                    <label htmlFor="user-age" className="font-label text-label-md text-on-surface">
                      Age
                    </label>
                    <input
                      id="user-age"
                      type="number"
                      min={13}
                      max={120}
                      required
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="e.g. 34"
                      className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-mono text-mono-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none tabular-nums"
                    />
                  </div>
                  <div className="md:col-span-3 flex flex-col gap-1">
                    <label
                      htmlFor="user-gender"
                      className="font-label text-label-md text-on-surface"
                    >
                      Gender
                    </label>
                    <select
                      id="user-gender"
                      required
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                    </select>
                  </div>
                </div>
              </fieldset>

              {/* 2. Contact Information */}
              <fieldset className="flex flex-col gap-gutter-md border-t border-outline-variant pt-gutter-lg">
                <legend className="font-headline text-headline-md text-on-surface mb-2">
                  2. Contact Information
                </legend>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="mobile-number"
                      className="font-label text-label-md text-on-surface"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="mobile-number"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98480 00000"
                      className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-mono text-mono-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none tabular-nums"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="email-address"
                      className="font-label text-label-md text-on-surface"
                    >
                      Email Address
                    </label>
                    <input
                      id="email-address"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="anand.rao@example.in"
                      className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </fieldset>

              {/* 3. Residential Address */}
              <fieldset className="flex flex-col gap-gutter-md border-t border-outline-variant pt-gutter-lg">
                <legend className="font-headline text-headline-md text-on-surface mb-2">
                  3. Residential Address
                </legend>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  <div className="md:col-span-2 flex flex-col gap-1">
                    <label
                      htmlFor="street-address"
                      className="font-label text-label-md text-on-surface"
                    >
                      House No., Street &amp; Area / Locality
                    </label>
                    <input
                      id="street-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="e.g. D.No. 14-2-48, Samba Murthy Road, Bavajipet"
                      className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="city-select"
                      className="font-label text-label-md text-on-surface"
                    >
                      City
                    </label>
                    <select
                      id="city-select"
                      value={city}
                      onChange={(e) => handleCityChange(e.target.value as PilotCity)}
                      className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      <option value="Vijayawada">Vijayawada, Andhra Pradesh</option>
                      <option value="Guntur">Guntur, Andhra Pradesh</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="pin-code" className="font-label text-label-md text-on-surface">
                      PIN Code
                    </label>
                    <input
                      id="pin-code"
                      type="text"
                      required
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value)}
                      className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-mono text-mono-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none tabular-nums"
                    />
                  </div>
                </div>
              </fieldset>

              {/* 4. Faith & Church Affiliation */}
              <fieldset className="flex flex-col gap-gutter-md border-t border-outline-variant pt-gutter-lg">
                <legend className="font-headline text-headline-md text-on-surface mb-2">
                  4. Faith &amp; Church Affiliation
                </legend>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="denomination"
                      className="font-label text-label-md text-on-surface"
                    >
                      Denomination
                    </label>
                    <select
                      id="denomination"
                      required
                      value={denomination}
                      onChange={(e) => setDenomination(e.target.value)}
                      className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      <option value="">Select Denomination</option>
                      <option value="Lutheran (AELC)">Lutheran (AELC)</option>
                      <option value="Catholic (Latin / Syro-Malabar / Syro-Malankara)">
                        Catholic (Latin / Syro-Malabar / Syro-Malankara)
                      </option>
                      <option value="Church of South India (CSI)">
                        Church of South India (CSI)
                      </option>
                      <option value="Baptist">Baptist</option>
                      <option value="Methodist">Methodist</option>
                      <option value="Pentecostal / Evangelical">Pentecostal / Evangelical</option>
                      <option value="Orthodox">Orthodox</option>
                      <option value="Non-Denominational / Other">
                        Non-Denominational / Other
                      </option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="diocese" className="font-label text-label-md text-on-surface">
                      Diocese / Synod (Optional)
                    </label>
                    <input
                      id="diocese"
                      type="text"
                      value={diocese}
                      onChange={(e) => setDiocese(e.target.value)}
                      placeholder="e.g. East Guntur Synod / Vijayawada Diocese"
                      className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2 flex flex-col gap-1">
                    <label
                      htmlFor="home-church"
                      className="font-label text-label-md text-on-surface"
                    >
                      Preferred Home Church (Optional)
                    </label>
                    <select
                      id="home-church"
                      value={homeChurch}
                      onChange={(e) => setHomeChurch(e.target.value)}
                      className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      <option value="">Select later during checkout</option>
                      <option value="St. Peter's Lutheran Church (East Parish), Vijayawada">
                        St. Peter&apos;s Lutheran Church (East Parish), Vijayawada
                      </option>
                      <option value="St. Paul's Cathedral (CSI), Vijayawada">
                        St. Paul&apos;s Cathedral (CSI), Vijayawada
                      </option>
                      <option value="Andhra Evangelical Lutheran Church, Guntur">
                        Andhra Evangelical Lutheran Church, Guntur
                      </option>
                      <option value="Telugu Baptist Church, Guntur">
                        Telugu Baptist Church, Guntur
                      </option>
                    </select>
                  </div>
                </div>
              </fieldset>

              {/* 5. Account Security */}
              <fieldset className="flex flex-col gap-gutter-md border-t border-outline-variant pt-gutter-lg">
                <legend className="font-headline text-headline-md text-on-surface mb-2">
                  5. Account Security
                </legend>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="pwd" className="font-label text-label-md text-on-surface">
                      Create Password
                    </label>
                    <div className="relative">
                      <input
                        id="pwd"
                        type={showPwd ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Minimum 8 characters"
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
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="confirm-pwd"
                      className="font-label text-label-md text-on-surface"
                    >
                      Confirm Password
                    </label>
                    <input
                      id="confirm-pwd"
                      type="password"
                      required
                      value={confirmPwd}
                      onChange={(e) => setConfirmPwd(e.target.value)}
                      placeholder="Re-enter password"
                      className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-2.5 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    required
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="rounded border-outline-variant accent-[#651B2E]"
                  />
                  <span className="font-body text-body-md text-on-surface-variant">
                    I agree to the DEVINE BLESSINGS Terms of Service and Privacy Policy.
                  </span>
                </label>

                {errorMsg && (
                  <p className="rounded-md bg-error-container text-on-error-container px-3 py-2 font-body text-body-md">
                    {errorMsg}
                  </p>
                )}
              </fieldset>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-t border-outline-variant pt-gutter-lg">
                <p className="font-body text-body-md text-on-surface-variant">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => navigate('auth')}
                    className="font-label text-label-md text-primary hover:underline cursor-pointer"
                  >
                    Sign In
                  </button>
                </p>
                <button
                  type="submit"
                  className="px-8 py-3.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container transition-colors duration-state-change cursor-pointer"
                >
                  Create Account
                </button>
              </div>
            </form>

            {createdSummary && (
              <div className="rounded-lg bg-success-container border border-outline-variant p-gutter-md flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-success text-title-md shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div className="flex flex-col gap-1">
                  <p className="font-body text-body-md text-on-surface">{createdSummary}</p>
                  <button
                    type="button"
                    onClick={() => navigate('dashboard')}
                    className="text-left font-label text-label-md text-primary hover:underline cursor-pointer"
                  >
                    Go to My Believer Dashboard →
                  </button>
                </div>
              </div>
            )}
            <div className="flex justify-center border-t border-outline-variant pt-gutter-md">
              <WhatsAppLink
                variant="subtle"
                label="Need help creating your account? Chat on WhatsApp"
                message="Hello Devine Blessings, I need help creating my account."
              />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
