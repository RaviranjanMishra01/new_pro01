'use client';

import React, { useState } from 'react';
import { SmoothScroll } from '@/components/SmoothScroll';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { OpportunitySection } from '@/components/OpportunitySection';
import { TriggersSection } from '@/components/TriggersSection';
import { NichesSection } from '@/components/NichesSection';
import { StepsSection } from '@/components/StepsSection';
import { WhySection } from '@/components/WhySection';
import { PerformanceSection } from '@/components/PerformanceSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { GrowsWithYouSection } from '@/components/GrowsWithYouSection';
import { PipelineVisualizer } from '@/components/PipelineVisualizer';
import { WorkflowBuilder } from '@/components/WorkflowBuilder';
import { AnalyticsDashboard } from '@/components/AnalyticsDashboard';
import { Footer } from '@/components/Footer';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'landing' | 'builder' | 'pipeline' | 'analytics'>('landing');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTabChange = (tab: 'landing' | 'builder' | 'pipeline' | 'analytics') => {
    setActiveTab(tab);
    if (tab === 'builder') scrollToSection('builder');
    else if (tab === 'pipeline') scrollToSection('pipeline');
    else if (tab === 'analytics') scrollToSection('analytics');
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <SmoothScroll>
      <main className="min-h-screen bg-creator-dark text-white flex flex-col font-sans selection:bg-creator-lime selection:text-black">
        {/* Sticky Header */}
        <Header activeTab={activeTab} setActiveTab={handleTabChange} />

        {/* Main Landing Sections */}
        <div className="flex-1">
          {/* 1. Hero Section */}
          <HeroSection 
            onStartClick={() => handleTabChange('builder')}
          />

          {/* 2. Opportunity Section */}
          <OpportunitySection />

          {/* 3. Triggers Section */}
          <TriggersSection 
            onSelectTrigger={(triggerType, kw) => {
              handleTabChange('pipeline');
            }}
          />

          {/* 4. Niches Section */}
          <NichesSection />

          {/* 5. Three Steps Section */}
          <StepsSection />

          {/* 6. Why CreatorFlow Comparison Section */}
          <WhySection />

          {/* 7. Real-Time Performance Section */}
          <PerformanceSection />

          {/* 8. Creator Reviews & Testimonials Section */}
          <TestimonialsSection />

          {/* 9. Grows With You Section (Replaced Event Pipeline Visualizer in main flow) */}
          <GrowsWithYouSection />

          {/* 10. Event Pipeline Architecture Visualizer (Accessible when user clicks Architecture tab) */}
          {activeTab === 'pipeline' && <PipelineVisualizer />}

          {/* 11. Automation Rules Workflow Builder */}
          <WorkflowBuilder />

          {/* 12. Real-Time Analytics & Leads Dashboard */}
          <AnalyticsDashboard />
        </div>

        {/* Footer */}
        <Footer />
      </main>
    </SmoothScroll>
  );
}
