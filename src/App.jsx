import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ResidentialRoofingPage from './pages/ResidentialRoofingPage';
import StormDamageClaimsPage from './pages/StormDamageClaimsPage';
import CaseStudiesPage from './pages/CaseStudiesPage';
import FreeInspectionPage from './pages/FreeInspectionPage';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-white text-slate-900">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/residential-roofing" element={<ResidentialRoofingPage />} />
            <Route path="/storm-damage-claims" element={<StormDamageClaimsPage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="/free-inspection" element={<FreeInspectionPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
