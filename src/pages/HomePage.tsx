import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import MigrationRoadmap from '../components/MigrationRoadmap';
import Features from '../components/Features';
import StatsSection from '../components/StatsSection';
import ProcessFlow from '../components/ProcessFlow';
import PerformanceChart from '../components/PerformanceChart';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <MigrationRoadmap />
        <StatsSection />
        <Features />
        <ProcessFlow />
        <PerformanceChart />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
