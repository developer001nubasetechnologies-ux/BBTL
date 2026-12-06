import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { StoreCartProvider } from './context/StoreCartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { GlobalModals } from './components/Modals';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { CateringPage } from './pages/CateringPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const ScrollToTopOnRoute: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);
  return null;
};

export function App() {
  return (
    <BrowserRouter>
      <StoreCartProvider>
        <ScrollToTopOnRoute />
        <div className="min-h-screen flex flex-col bg-[#0A0E11] text-[#171C21]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/deals" element={<MenuPage />} />
              <Route path="/catering" element={<CateringPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>
          <Footer />
          <CartDrawer />
          <GlobalModals />
        </div>
      </StoreCartProvider>
    </BrowserRouter>
  );
}

export default App;
