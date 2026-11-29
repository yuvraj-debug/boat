import React from 'react';
import { HeroSlider } from '../components/home/HeroSlider';
import { QuickCategories } from '../components/home/QuickCategories';
import { DailyDealsTimer } from '../components/home/DailyDealsTimer';
import { BestsellersTabs } from '../components/home/BestsellersTabs';
import { NirvanaShowcase } from '../components/home/NirvanaShowcase';
import { LifestyleSection } from '../components/home/LifestyleSection';
import { ReelsSection } from '../components/home/ReelsSection';
import { PressAndUSPs } from '../components/home/PressAndUSPs';

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">
      <HeroSlider />
      <QuickCategories />
      <DailyDealsTimer />
      <BestsellersTabs />
      <NirvanaShowcase />
      <LifestyleSection />
      <ReelsSection />
      <PressAndUSPs />
    </div>
  );
};
