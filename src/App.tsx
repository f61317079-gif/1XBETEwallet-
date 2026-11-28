/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { NewYearRaceSection } from './components/NewYearRaceSection';
import { CommissionTrackingDashboard } from './components/CommissionTrackingDashboard';
import { AgentSimulatorGame } from './components/AgentSimulatorGame';
import { HowItWorksSection } from './components/HowItWorksSection';
import { CommissionCalculator } from './components/CommissionCalculator';
import { AnalyticsPreview } from './components/AnalyticsPreview';
import { OfficialContactsSection } from './components/OfficialContactsSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { AgentApplicationModal } from './components/AgentApplicationModal';

export default function App() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [initialContact, setInitialContact] = useState('');

  const handleOpenApplyModal = (contact?: string) => {
    if (contact) {
      setInitialContact(contact);
    }
    setIsApplyModalOpen(true);
  };

  const handleCloseApplyModal = () => {
    setIsApplyModalOpen(false);
    setInitialContact('');
  };

  return (
    <div className="min-h-screen bg-[#070c18] text-slate-100 flex flex-col font-sans selection:bg-[#0084ff] selection:text-white">
      {/* 3-Zone Top Navigation Bar */}
      <Header onOpenApplyModal={() => handleOpenApplyModal()} />

      {/* Main Experience Flow */}
      <main className="flex-1">
        {/* Hero with Value Proposition & Fast-Track Registration */}
        <HeroSection onOpenApplyModal={handleOpenApplyModal} />

        {/* Real-time Commission Tracking Dashboard (Daily, Weekly, Monthly & Confirmed Transactions) */}
        <CommissionTrackingDashboard onOpenApplyModal={() => handleOpenApplyModal()} />

        {/* 1XBET New Year's Race $1,000 Tournament Showcase (from user image) */}
        <NewYearRaceSection onOpenApplyModal={() => handleOpenApplyModal()} />

        {/* Interactive 1XBET Wallet Agent Cashier Terminal & Blitz Game */}
        <AgentSimulatorGame />

        {/* How It Works 4-Step Architecture */}
        <HowItWorksSection onOpenApplyModal={() => handleOpenApplyModal()} />

        {/* Real-time Profit & Commission Calculator */}
        <CommissionCalculator onOpenApplyModal={() => handleOpenApplyModal()} />

        {/* Real-Time Affiliate & Payment Analytics */}
        <AnalyticsPreview />

        {/* Official Contacts Verification Hub (Telegram, Phone, Gmail) */}
        <OfficialContactsSection />

        {/* FAQ Section */}
        <FAQSection />
      </main>

      {/* Clean Footer */}
      <Footer onOpenApplyModal={() => handleOpenApplyModal()} />

      {/* Application / Registration Modal */}
      <AgentApplicationModal
        isOpen={isApplyModalOpen}
        onClose={handleCloseApplyModal}
        initialContact={initialContact}
      />
    </div>
  );
}
