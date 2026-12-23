import React, { useEffect, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';

export const SacredLandingPage: React.FC = () => {
  const { navigate } = useApp();
  const [actionsVisible, setActionsVisible] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setActionsVisible(true);
      return;
    }
    setActionsVisible(false);
    const timer = window.setTimeout(() => {
      setActionsVisible(true);
    }, 2350);
    return () => window.clearTimeout(timer);
  }, [animKey]);

  const handleReplay = () => {
    setActionsVisible(false);
    setAnimKey((prev) => prev + 1);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-tertiary text-on-tertiary flex items-center justify-center py-section px-gutter-md lg:px-gutter-xl">
      {/* Ambient Sacred SVG Geometry Backdrop */}
      <div
        className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden opacity-25"
        aria-hidden="true"
      >
        <svg viewBox="0 0 800 800" className="w-full max-w-4xl h-auto anim-spin-slow">
          <circle
            cx="400"
            cy="400"
            r="340"
            fill="none"
            stroke="#C6A15B"
            strokeWidth="1"
            strokeDasharray="6 12"
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
          <circle
            cx="400"
            cy="400"
            r="270"
            fill="none"
            stroke="#FFFDF7"
            strokeWidth="0.75"
            strokeDasharray="2 14"
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
          <path
            d="M400 32 L400 768 M32 400 L768 400"
            stroke="#C6A15B"
            strokeWidth="0.5"
            strokeOpacity="0.35"
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
        </svg>
      </div>

      <div
        key={animKey}
        className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
      >
        {/* Holy Cross Sanctuary Showcase */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <div className="entrance-cross relative w-full max-w-sm flex items-center justify-center">
            {/* Outer Rotating Halo Ring */}
            <svg
              viewBox="0 0 420 420"
              className="absolute inset-0 w-full h-full pointer-events-none anim-spin-reverse opacity-65"
              aria-hidden="true"
            >
              <circle
                cx="210"
                cy="210"
                r="196"
                fill="none"
                stroke="#C6A15B"
                strokeWidth="1.2"
                strokeDasharray="10 8"
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              />
              <circle
                cx="210"
                cy="210"
                r="176"
                fill="none"
                stroke="#FFFDF7"
                strokeWidth="0.8"
                strokeOpacity="0.5"
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              />
            </svg>

            {/* Breathing Golden Aura */}
            <div
              className="absolute inset-6 rounded-full bg-secondary opacity-20 anim-halo-breathe pointer-events-none"
              aria-hidden="true"
            />

            {/* Floating Cross Card */}
            <div className="relative anim-cross-float rounded-xl overflow-hidden border-2 border-secondary bg-tertiary shadow-lg w-full">
              <SafeImage
                src={IMAGES.holyCrossHero}
                alt="Empty golden brass Holy Cross bathed in warm morning light inside a stone sanctuary"
                className="w-full h-auto min-h-[340px] object-cover block"
                fallbackIcon="church"
                fallbackLabel="Holy Cross Sanctuary"
              />

              {/* Shimmer Light Sweep */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                <div className="w-1/2 h-full bg-secondary opacity-25 anim-shimmer" />
              </div>

              {/* Rising Golden Light Motes */}
              <svg
                viewBox="0 0 300 400"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <circle
                  cx="72"
                  cy="290"
                  r="3"
                  fill="#FFFDF7"
                  className="anim-mote-1"
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                />
                <circle
                  cx="220"
                  cy="260"
                  r="2.5"
                  fill="#C6A15B"
                  className="anim-mote-2"
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                />
                <circle
                  cx="145"
                  cy="310"
                  r="2"
                  fill="#FFFDF7"
                  className="anim-mote-3"
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Universal Blessing & Post-Animation Actions */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-gutter-lg">
          <blockquote className="flex flex-col gap-gutter-md">
            <h1 className="entrance-verse font-display text-display-lg-mobile lg:text-display-lg text-on-tertiary text-balance leading-tight">
              “The Lord bless you and keep you; the Lord make His face shine upon you and be
              gracious to you; the Lord lift up His countenance upon you and give you peace.”
            </h1>
            <footer className="entrance-ref flex items-center justify-center lg:justify-start">
              <span className="px-4 py-1.5 rounded-full bg-secondary text-on-secondary font-label text-label-md">
                Numbers 6:24–26
              </span>
            </footer>
          </blockquote>

          {/* Two Buttons: Appear Only After Entrance Animation Completes */}
          <div
            className={`actions-stage flex flex-wrap items-center justify-center lg:justify-start gap-gutter-md pt-2 ${
              actionsVisible
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 translate-y-3 pointer-events-none'
            }`}
          >
            <button
              type="button"
              onClick={() => navigate('auth')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
            >
              <span>ENTER WEBSITE</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded border border-secondary bg-tertiary text-on-tertiary font-label text-label-lg transition-colors duration-state-change hover:bg-surface hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                replay
              </span>
              <span>REPLAY</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
