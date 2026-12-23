import React from 'react';
import { useApp } from '../context/AppContext';
import { CHURCHES } from '../data/seed';
import type { RouteKey } from '../types';

const DEFAULT_WHATSAPP_NUMBER = '917993830711';

export const WHATSAPP_DISPLAY_NUMBER = '+91 79938 30711';

export function getWhatsAppNumber(): string {
  const fromEnv = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) || '';
  const digits = fromEnv.replace(/\D/g, '');
  return digits || DEFAULT_WHATSAPP_NUMBER;
}

export function buildWhatsAppUrl(message?: string, phone?: string): string {
  const digits = phone ? phone.replace(/\D/g, '') : getWhatsAppNumber();
  const base = `https://wa.me/${digits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function getContextWhatsAppMessage(
  route: RouteKey,
  churchId: string,
  activeTrackingOrderId: string
): string {
  switch (route) {
    case 'marketplace':
      return 'Hello Devine Blessings, I would like help choosing a Christian gift from your marketplace.';
    case 'checkout':
      return 'Hello Devine Blessings, I have a question about my gift order and blessing request at checkout.';
    case 'tracking':
      return `Hello Devine Blessings, I would like assistance with my order ${activeTrackingOrderId}.`;
    case 'churches':
      return 'Hello Devine Blessings, I would like information about participating churches and blessing requests.';
    case 'church-profile': {
      const church = CHURCHES.find((c) => c.id === churchId);
      return church
        ? `Hello, I am inquiring about ${church.name} on Devine Blessings.`
        : 'Hello Devine Blessings, I would like information about this church and blessing requests.';
    }
    case 'services':
      return 'Hello Devine Blessings, I would like to inquire about gift delivery, church blessings, or venue bookings.';
    case 'dashboard':
      return 'Hello Devine Blessings, I need help with my account and order history.';
    case 'church-dashboard':
      return 'Hello Devine Blessings, I am reaching out from the Church Representative Portal for assistance.';
    case 'auth':
    case 'create-account':
      return 'Hello Devine Blessings, I need help signing in or creating my account.';
    default:
      return 'Hello Devine Blessings, I would like to connect with you regarding Christian gifts and church blessings.';
  }
}

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.2-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.83 2.02.9 2.17.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.37 1.47.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.15.48.22.55.34.08.13.08.72-.16 1.4z" />
  </svg>
);

interface WhatsAppButtonProps {
  message?: string;
  phone?: string;
  label?: string;
  variant?: 'primary' | 'outline' | 'subtle' | 'footer';
  className?: string;
}

export const WhatsAppLink: React.FC<WhatsAppButtonProps> = ({
  message,
  phone,
  label = 'Chat on WhatsApp',
  variant = 'primary',
  className = '',
}) => {
  const href = buildWhatsAppUrl(message, phone);

  let variantCls = '';
  if (variant === 'primary') {
    variantCls =
      'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-[#128C7E] text-white font-label text-label-md hover:bg-[#0E7468] transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary';
  } else if (variant === 'outline') {
    variantCls =
      'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-label text-label-md hover:bg-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary';
  } else if (variant === 'footer') {
    variantCls =
      'inline-flex items-center gap-2 font-label text-label-md text-[#6FE7A4] hover:text-white transition-colors duration-state-change w-fit';
  } else {
    variantCls =
      'inline-flex items-center gap-1.5 font-label text-label-md text-[#128C7E] hover:underline';
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${variantCls} ${className}`}
    >
      <WhatsAppIcon className={variant === 'subtle' ? 'w-4 h-4' : 'w-5 h-5'} />
      <span>{label}</span>
    </a>
  );
};

export const WhatsAppFloat: React.FC = () => {
  const { route, churchId, activeTrackingOrderId } = useApp();
  const message = getContextWhatsAppMessage(route, churchId, activeTrackingOrderId);
  const href = buildWhatsAppUrl(message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Connect with Devine Blessings on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group inline-flex items-center gap-2.5 rounded-full bg-[#128C7E] hover:bg-[#0E7468] text-white shadow-lg border border-white/20 px-4 py-3 sm:px-5 sm:py-3.5 transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
    >
      <WhatsAppIcon className="w-6 h-6" />
      <span className="font-label text-label-md whitespace-nowrap hidden sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
};
