import React, { useState } from 'react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'footer' | 'drawer';
  className?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'header',
  className = '',
}) => {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
  const [guideOpen, setGuideOpen] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setGuideOpen(true);
    }
  };

  let btnCls = '';
  let label = isInstallable ? 'Install App' : isIOS ? 'Install on iOS' : 'Android App';

  if (variant === 'header') {
    btnCls =
      'inline-flex items-center gap-1.5 px-3 py-2 rounded border border-secondary bg-surface text-on-surface font-label text-label-md hover:bg-surface-container transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer';
  } else if (variant === 'footer') {
    btnCls =
      'inline-flex items-center gap-2 font-label text-label-md text-secondary hover:text-on-tertiary transition-colors duration-state-change w-fit cursor-pointer';
    label = isInstallable
      ? 'Install Android / Mobile App'
      : 'Install App on Android / Mobile';
  } else {
    btnCls =
      'inline-flex items-center gap-2 text-left px-3 py-2.5 rounded font-label text-label-lg text-primary hover:bg-surface-container cursor-pointer';
    label = isInstallable ? 'Install Android / Mobile App' : 'Get Android / Mobile App';
  }

  return (
    <>
      <button type="button" onClick={handleClick} className={`${btnCls} ${className}`}>
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          install_mobile
        </span>
        <span>{label}</span>
      </button>

      {guideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
        >
          <div className="w-full max-w-md rounded-xl bg-surface border border-outline-variant p-6 shadow-2xl flex flex-col gap-4 text-on-surface">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-lg bg-primary text-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    install_mobile
                  </span>
                </div>
                <div>
                  <h3 id="pwa-guide-title" className="font-headline text-headline-md text-on-surface">
                    Install Devine Blessings
                  </h3>
                  <p className="font-body text-xs text-on-surface-variant">
                    Works like a native mobile app — full screen &amp; offline ready
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                aria-label="Close install guide"
                className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            {isIOS ? (
              <ol className="flex flex-col gap-2.5 font-body text-body-md text-on-surface-variant list-decimal list-inside bg-surface-container-low border border-outline-variant rounded-lg p-4">
                <li>
                  Tap the <strong className="text-on-surface">Share</strong> icon in the Safari
                  toolbar.
                </li>
                <li>
                  Scroll down and select{' '}
                  <strong className="text-on-surface">Add to Home Screen</strong>.
                </li>
                <li>
                  Tap <strong className="text-on-surface">Add</strong> to launch Devine Blessings
                  full screen.
                </li>
              </ol>
            ) : (
              <ol className="flex flex-col gap-2.5 font-body text-body-md text-on-surface-variant list-decimal list-inside bg-surface-container-low border border-outline-variant rounded-lg p-4">
                <li>
                  Open this page in <strong className="text-on-surface">Google Chrome</strong> on
                  your {isAndroid ? 'Android phone' : 'Android device or desktop'}.
                </li>
                <li>
                  Tap the <strong className="text-on-surface">⋮ Menu</strong> icon in the top-right
                  corner of Chrome.
                </li>
                <li>
                  Choose <strong className="text-on-surface">Install app</strong> or{' '}
                  <strong className="text-on-surface">Add to Home screen</strong>.
                </li>
              </ol>
            )}

            <p className="font-body text-xs text-on-surface-variant">
              Once installed, Devine Blessings opens from your home screen with its own app icon,
              no browser bars, and cached offline access to your order history and gifts.
            </p>

            <button
              type="button"
              onClick={() => setGuideOpen(false)}
              className="w-full py-2.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-on-primary-container transition-colors duration-state-change cursor-pointer"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-full bg-warning-container text-on-warning-container border border-warning/30 px-4 py-2 text-xs font-label shadow-lg"
    >
      <span className="h-2 w-2 rounded-full bg-warning animate-pulse" aria-hidden="true" />
      <span>Offline Mode — Showing cached content</span>
    </div>
  );
};
