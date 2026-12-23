import React, { useMemo, useState } from 'react';
import { MainShell } from '../components/Layout';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppLink } from '../components/WhatsApp';
import { useApp } from '../context/AppContext';
import { CHURCHES } from '../data/seed';

export const ChurchDirectory: React.FC = () => {
  const { navigate } = useApp();
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('all');
  const [locality, setLocality] = useState('all');
  const [denomination, setDenomination] = useState('all');
  const [diocese, setDiocese] = useState('all');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CHURCHES.filter((c) => {
      const matchSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.locality.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.denominationLabel.toLowerCase().includes(q);
      const matchCity = city === 'all' || c.city === city;
      const matchLoc = locality === 'all' || c.locality === locality;
      const matchDenom = denomination === 'all' || c.denominationKey === denomination;
      const matchDiocese = diocese === 'all' || c.dioceseKey === diocese;
      return matchSearch && matchCity && matchLoc && matchDenom && matchDiocese;
    });
  }, [search, city, locality, denomination, diocese]);

  const resetFilters = () => {
    setSearch('');
    setCity('all');
    setLocality('all');
    setDenomination('all');
    setDiocese('all');
  };

  return (
    <MainShell
      activeNav="churches"
      citySelectValue={city}
      onCitySelectChange={(val) => setCity(val)}
      includeAllCitiesOption
    >
      <div className="py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          {/* Page Header */}
          <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md border-b border-outline-variant pb-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                Church Discovery
              </span>
              <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                Find a Participating Church
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Browse participating and prospective churches. Official partner badges are displayed
                only after independent church verification and authorization.
              </p>
            </div>
            <div className="rounded-md bg-surface-container border border-outline-variant px-4 py-3 flex items-center gap-2.5 shrink-0">
              <span className="material-symbols-outlined text-primary text-title-lg" aria-hidden="true">
                verified_user
              </span>
              <p className="font-body text-body-md text-on-surface">
                <strong className="tabular-nums">{filtered.length}</strong>{' '}
                {filtered.length === 1 ? 'church' : 'churches'} listed
              </p>
            </div>
          </section>

          {/* Filter Panel */}
          <section
            aria-label="Church filters"
            className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Church Name</span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined absolute left-3 text-on-surface-variant text-title-md"
                  >
                    search
                  </span>
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search church..."
                    className="w-full rounded border border-outline-variant bg-surface pl-9 pr-3 py-2 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">City</span>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="all">All Cities</option>
                  <option value="Vijayawada">Vijayawada</option>
                  <option value="Guntur">Guntur</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Area / Locality</span>
                <select
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="all">All Localities</option>
                  <option value="Governorpet">Governorpet (Vijayawada)</option>
                  <option value="Benz Circle">Benz Circle (Vijayawada)</option>
                  <option value="Brodipet">Brodipet (Guntur)</option>
                  <option value="Lakshmipuram">Lakshmipuram (Guntur)</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Denomination</span>
                <select
                  value={denomination}
                  onChange={(e) => setDenomination(e.target.value)}
                  className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="all">All Denominations</option>
                  <option value="Lutheran">Lutheran – Protestant</option>
                  <option value="CSI">CSI – Protestant</option>
                  <option value="Baptist">Baptist</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Diocese / Association
                </span>
                <select
                  value={diocese}
                  onChange={(e) => setDiocese(e.target.value)}
                  className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="all">All Dioceses</option>
                  <option value="AELC">Andhra Evangelical Lutheran (AELC)</option>
                  <option value="CSI-KG">CSI Krishna-Godavari Diocese</option>
                  <option value="GBA">Guntur Baptist Association</option>
                </select>
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-2 border-t border-outline-variant">
              <p className="font-body text-body-md text-on-surface-variant">
                All non-onboarded listings are clearly marked as demonstration entries.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md">
                <WhatsAppLink
                  variant="subtle"
                  label="Need help finding a church?"
                  message="Hello Devine Blessings, I would like help finding a participating church for a blessing request."
                />
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-label text-label-md text-primary hover:underline cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            </div>
          </section>

          {/* Church Cards Grid */}
          {filtered.length > 0 ? (
            <section
              aria-label="Church listings"
              className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch"
            >
              {filtered.map((church) => (
                <article
                  key={church.id}
                  className={`rounded-lg overflow-hidden flex flex-col justify-between h-full ${
                    church.isPilotTarget
                      ? 'bg-surface-container-low border-2 border-secondary'
                      : 'bg-surface border border-outline-variant'
                  }`}
                >
                  <div>
                    <div className="relative h-56">
                      <SafeImage
                        src={church.image}
                        alt={church.imageAlt}
                        className="w-full h-full object-cover"
                        fallbackIcon="church"
                        fallbackLabel={church.shortName}
                      />
                    </div>
                    <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                      <div className="flex flex-wrap items-center gap-2">
                        {church.isPilotTarget ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                            <span
                              className="material-symbols-outlined text-label-md"
                              aria-hidden="true"
                            >
                              pending
                            </span>
                            <span>{church.statusLabel}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label text-label-sm">
                            {church.statusLabel}
                          </span>
                        )}
                        <span className="px-3 py-1 rounded-full bg-surface-container font-label text-label-sm text-on-surface">
                          {church.denominationLabel}
                        </span>
                      </div>

                      <div>
                        <h2 className="font-headline text-headline-md text-on-surface">
                          {church.name}
                        </h2>
                        <p className="font-body text-body-md text-on-surface-variant flex items-center gap-1 mt-0.5">
                          <span
                            className="material-symbols-outlined text-primary text-title-md"
                            aria-hidden="true"
                          >
                            location_on
                          </span>
                          <span>
                            {church.isPilotTarget
                              ? 'Samba Murthy Road, Vijayawada · AELC'
                              : `${church.locality}, ${church.city} · ${church.dioceseLabel}`}
                          </span>
                        </p>
                      </div>

                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {church.description}
                      </p>

                      <div
                        className={`rounded border border-outline-variant px-3.5 py-2.5 flex items-center justify-between gap-2 font-body text-body-md ${
                          church.isPilotTarget ? 'bg-surface' : 'bg-surface-container-low'
                        }`}
                      >
                        <span className="text-on-surface-variant">
                          {church.isPilotTarget ? 'Sunday Worship' : 'Sunday Service'}
                        </span>
                        <span className="font-mono text-mono-md text-on-surface tabular-nums">
                          {church.sundayTime}
                        </span>
                      </div>
                    </div>
                  </div>

                  <footer className="p-gutter-lg pt-0">
                    <button
                      type="button"
                      onClick={() => navigate('church-profile', { churchId: church.id })}
                      className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded font-label text-label-lg transition-colors duration-state-change cursor-pointer ${
                        church.isPilotTarget
                          ? 'bg-primary text-on-primary hover:bg-on-primary-container'
                          : 'border border-outline-variant bg-surface text-on-surface hover:bg-surface-container'
                      }`}
                    >
                      <span>View Church Details</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </footer>
                </article>
              ))}
            </section>
          ) : (
            <div className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-display-md text-on-surface-variant"
                aria-hidden="true"
              >
                church
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                No matching churches found
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-md">
                Try clearing one or more filters to view all listed churches.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-on-primary-container cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </MainShell>
  );
};
