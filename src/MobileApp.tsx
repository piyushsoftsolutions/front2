import React, { useState } from 'react';
import { MobileLayout } from './components/mobile/MobileLayout';
import { MobileDashboard } from './components/mobile/MobileDashboard';
import { MobileSales } from './components/mobile/MobileSales';
import { MobilePurchases } from './components/mobile/MobilePurchases';
import { MobileVouchers } from './components/mobile/MobileVouchers';
import { MobileReports } from './components/mobile/MobileReports';
import { MobileMasters } from './components/mobile/MobileMasters';
import { MobileProfile } from './components/mobile/MobileProfile';
import { MobilePettyCash } from './components/mobile/MobilePettyCash';
import { MobileLogin } from './components/mobile/MobileLogin';
import { MobileCompanySelection } from './components/mobile/MobileCompanySelection';
import { MobileDivisionSelection } from './components/mobile/MobileDivisionSelection';
import { useAppSelector } from './app/hooks';

export type MobileView = 'dashboard' | 'sales' | 'purchases' | 'vouchers' | 'pettycash' | 'reports' | 'masters' | 'profile';
export type MobileAuthStep = 'login' | 'company' | 'division' | 'app';

export default function MobileApp() {
  const [currentView, setCurrentView] = useState<MobileView>('dashboard');
  const [authStep, setAuthStep] = useState<MobileAuthStep>('login');
  
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const hasCompany = useAppSelector((state) => !!state.auth.company);
  const hasDivision = useAppSelector((state) => !!state.auth.division);

  // Debug logging
  console.log('MobileApp State:', {
    authStep,
    isAuthenticated,
    hasCompany,
    hasDivision,
    willShowLogin: !isAuthenticated || authStep === 'login',
    willShowCompany: !hasCompany || authStep === 'company',
    willShowDivision: !hasDivision || authStep === 'division',
  });

  // Handle authentication flow
  const handleLoginSuccess = () => {
    console.log('handleLoginSuccess called, setting authStep to company');
    setAuthStep('company');
  };

  const handleCompanySelected = () => {
    console.log('handleCompanySelected called, setting authStep to division');
    setAuthStep('division');
  };

  const handleDivisionSelected = () => {
    console.log('handleDivisionSelected called, setting authStep to app');
    setAuthStep('app');
  };

  // Render authentication screens
  if (authStep === 'login') {
    return <MobileLogin onLoginSuccess={handleLoginSuccess} />;
  }

  if (authStep === 'company') {
    return <MobileCompanySelection onCompanySelected={handleCompanySelected} />;
  }

  if (authStep === 'division') {
    return <MobileDivisionSelection onDivisionSelected={handleDivisionSelected} />;
  }

  // Render main app views
  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <MobileDashboard onNavigate={setCurrentView} />;
      case 'sales':
        return <MobileSales />;
      case 'purchases':
        return <MobilePurchases />;
      case 'vouchers':
        return <MobileVouchers />;
      case 'pettycash':
        return <MobilePettyCash />;
      case 'reports':
        return <MobileReports />;
      case 'masters':
        return <MobileMasters />;
      case 'profile':
        return <MobileProfile />;
      default:
        return <MobileDashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <MobileLayout currentView={currentView} onNavigate={setCurrentView}>
      {renderView()}
    </MobileLayout>
  );
}