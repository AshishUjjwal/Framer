import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LogoCloud from './components/LogoCloud';
import FeaturesGrid from './components/FeaturesGrid';
import FeaturesDetail from './components/FeaturesDetail';
import Marquee from './components/Marquee';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import About from './components/About';
import Comparison from './components/Comparison';
import ProductOverview from './components/ProductOverview';
import UniqueFeatures from './components/UniqueFeatures';
import IndustryInsights from './components/IndustryInsights';
import Contact from './components/Contact';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-inter selection:bg-accent-pink/30 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <LogoCloud />
        <FeaturesGrid />
        <FeaturesDetail />
        <Marquee />
        <Stats />
        <Testimonials />
        <About />
        <Comparison />
        <ProductOverview />
        <UniqueFeatures />
        <IndustryInsights />
        <Contact />
        <FAQ />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
