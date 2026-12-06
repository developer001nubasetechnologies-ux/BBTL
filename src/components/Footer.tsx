import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, Instagram, Facebook, Download } from 'lucide-react';
import { useStoreCart } from '../context/StoreCartContext';

export const Footer: React.FC = () => {
  const { setLegalModal, setIsAppModalOpen } = useStoreCart();
  const location = useLocation();
  const navigate = useNavigate();

  const handleDownloadClick = () => {
    const appSection = document.getElementById('app-rewards');
    if (location.pathname === '/' && appSection) {
      appSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsAppModalOpen(true);
    }
  };

  return (
    <>
      <footer className="bg-[#05090C] text-white pt-16 pb-10 border-t border-white/[0.06] relative">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
            {/* Column 1: Logo & Brand Bio */}
            <div className="lg:col-span-4 space-y-4">
              <Link
                to="/"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-block"
              >
                <img
                  src="/images/logo.png"
                  alt="The Pizza Maker Gourmet Pizza Bar"
                  className="h-[74px] w-auto object-contain"
                />
              </Link>
              <p className="text-[13px] leading-[1.7] text-[#9BA3AE] max-w-[290px]">
                The Pizza Maker is dedicated to serving hand-crafted gourmet pizzas, authentic pastas, sides and desserts. Made fresh daily.
              </p>
              <a
                href="mailto:info@thepizzamaker.com.au"
                className="inline-flex items-center gap-2 text-[13px] font-medium text-[#EA1D38] hover:text-[#FF3D57] transition-colors pt-1"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>info@thepizzamaker.com.au</span>
              </a>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-[15px] font-bold text-white tracking-wide">Quick Links</h3>
              <ul className="space-y-2.5 text-[13px] text-[#9BA3AE]">
                <li>
                  <Link
                    to="/"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="hover:text-white transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/catering" className="hover:text-white transition-colors">
                    Catering
                  </Link>
                </li>
                <li>
                  <Link to="/menu" className="hover:text-white transition-colors">
                    Menu &amp; Deals
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('privacy')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Our Locations */}
            <div className="lg:col-span-3 space-y-5">
              <h3 className="text-[15px] font-bold text-white tracking-wide">Our Locations</h3>

              <div className="space-y-1 text-[12.5px]">
                <button
                  type="button"
                  onClick={() => {
                    if (location.pathname !== '/') navigate('/');
                    setTimeout(
                      () => document.getElementById('locations')?.scrollIntoView({ behavior: 'smooth' }),
                      80
                    );
                  }}
                  className="font-bold text-white hover:text-[#F5B81C] transition-colors cursor-pointer"
                >
                  Petersham (NSW)
                </button>
                <p className="text-[#9BA3AE]">Shop 1/121-123 New Canterbury Rd</p>
                <p>
                  <a
                    href="tel:0295684414"
                    className="text-[#EA1D38] font-semibold hover:underline"
                  >
                    02 9568 4414
                  </a>
                </p>
                <p className="pt-0.5">
                  <a
                    href="https://www.instagram.com/thepizzamakerpetersham"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#EA1D38] hover:text-[#FF4760] transition-colors text-[12px]"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>@thepizzamakerpetersham</span>
                  </a>
                </p>
              </div>

              <div className="space-y-1 text-[12.5px]">
                <button
                  type="button"
                  onClick={() => {
                    if (location.pathname !== '/') navigate('/');
                    setTimeout(
                      () => document.getElementById('locations')?.scrollIntoView({ behavior: 'smooth' }),
                      80
                    );
                  }}
                  className="font-bold text-white hover:text-[#F5B81C] transition-colors cursor-pointer"
                >
                  Werribee (VIC)
                </button>
                <p className="text-[#9BA3AE]">2/54 Synnot Street</p>
                <p>
                  <a
                    href="tel:0380017555"
                    className="text-[#EA1D38] font-semibold hover:underline"
                  >
                    03 8001 7555
                  </a>
                </p>
                <p className="pt-0.5">
                  <a
                    href="https://www.instagram.com/thepizzamakerwerribee"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#EA1D38] hover:text-[#FF4760] transition-colors text-[12px]"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>@thepizzamakerwerribee</span>
                  </a>
                </p>
                <p>
                  <a
                    href="https://www.facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#3B82F6] hover:text-[#60A5FA] transition-colors text-[12px]"
                  >
                    <Facebook className="w-3.5 h-3.5" />
                    <span>The Pizza Maker Werribee</span>
                  </a>
                </p>
              </div>
            </div>

            {/* Column 4: Opening Hours */}
            <div className="lg:col-span-3 space-y-5">
              <h3 className="text-[15px] font-bold text-white tracking-wide">Opening Hours</h3>

              <div className="space-y-1 text-[12.5px]">
                <div className="font-bold text-white">Petersham (NSW)</div>
                <p className="text-[#9BA3AE]">Mon - Thu: 5:00 PM - 10:00 PM</p>
                <p className="text-[#9BA3AE]">Fri - Sun: 12:00 PM - 10:00 PM</p>
              </div>

              <div className="space-y-1 text-[12.5px]">
                <div className="font-bold text-white">Werribee (VIC)</div>
                <p className="text-[#9BA3AE]">Mon - Sun: 03:00PM - 10:00PM</p>
              </div>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-7 text-center text-[12px] text-[#6E7681]">
            © 2026 The Pizza Maker. All Rights Reserved.
          </div>
        </div>
      </footer>

      {/* Signature Floating Bottom-Left Glowing DOWNLOAD APP Pill from PDF */}
      <button
        type="button"
        onClick={handleDownloadClick}
        className="btn-download-pill fixed bottom-3.5 left-3.5 sm:bottom-4 sm:left-4 z-30 inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 rounded-full text-white text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-wider cursor-pointer transition-transform hover:scale-105"
      >
        <Download className="w-3.5 h-3.5 stroke-[2.5]" />
        <span>DOWNLOAD APP</span>
      </button>
    </>
  );
};
