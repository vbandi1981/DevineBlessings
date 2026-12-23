/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ToastBanner } from './components/Layout';
import { OfflineIndicator } from './components/PWAControls';
import { WhatsAppFloat } from './components/WhatsApp';
import { AppProvider, useApp } from './context/AppContext';
import { AuthPortal } from './pages/AuthPortal';
import { BelieverDashboard } from './pages/BelieverDashboard';
import { CheckoutPage } from './pages/CheckoutPage';
import { ChurchDirectory } from './pages/ChurchDirectory';
import { ChurchProfile } from './pages/ChurchProfile';
import { ChurchRepDashboard } from './pages/ChurchRepDashboard';
import { CreateAccountPage } from './pages/CreateAccountPage';
import { GiftMarketplace } from './pages/GiftMarketplace';
import { Homepage } from './pages/Homepage';
import { SacredLandingPage } from './pages/SacredLandingPage';
import { ServicesPage } from './pages/ServicesPage';
import { TrackingPage } from './pages/TrackingPage';

const AppRouter: React.FC = () => {
  const { route } = useApp();

  switch (route) {
    case 'landing':
      return <SacredLandingPage />;
    case 'home':
      return <Homepage />;
    case 'churches':
      return <ChurchDirectory />;
    case 'church-profile':
      return <ChurchProfile />;
    case 'services':
      return <ServicesPage />;
    case 'marketplace':
      return <GiftMarketplace />;
    case 'checkout':
      return <CheckoutPage />;
    case 'tracking':
      return <TrackingPage />;
    case 'dashboard':
      return <BelieverDashboard />;
    case 'church-dashboard':
      return <ChurchRepDashboard />;
    case 'auth':
      return <AuthPortal />;
    case 'create-account':
      return <CreateAccountPage />;
    default:
      return <SacredLandingPage />;
  }
};

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
      <WhatsAppFloat />
      <OfflineIndicator />
      <ToastBanner />
    </AppProvider>
  );
}
