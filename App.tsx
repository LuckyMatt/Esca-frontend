import React, { useState } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import SplashScreen from './components/splash/SplashScreen';
import Dashboard from './components/dashboard/Dashboard';
import FeaturesPage from './components/layout/FeaturesPage';
import CaseStudiesPage from './components/layout/CaseStudiesPage';
import AboutPage from './components/layout/AboutPage';
import { Routes, Route } from 'react-router-dom';

const App: React.FC = () => {
  const [isStarted, setIsStarted] = useState(false);

  const handleGetStarted = () => {
    setIsStarted(true);
  };

  const handleGoHome = () => {
    setIsStarted(false);
  };

  return (
    <div className="font-sans">
      <div className="bg-white dark:bg-brand-dark text-brand-dark dark:text-gray-200 min-h-screen flex flex-col transition-colors duration-300">
        <Header onGoHome={handleGoHome} />
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={isStarted ? <Dashboard /> : <SplashScreen onGetStarted={handleGetStarted} />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/casestudies" element={<CaseStudiesPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;