import { useState, useEffect } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { Link as RouterLink } from 'react-router-dom';
import { Icon } from '@iconify/react';
import SiteLogo from '../SiteLogo/SiteLogo';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY >= 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const navLinks = [
    { to: 'home', label: 'Trang chủ' },
    { to: 'about', label: 'Giới thiệu' },
    { to: 'skills', label: 'Kỹ năng' },
    { to: 'services', label: 'Dịch vụ' },
    { to: 'portfolio', label: 'Dự án' },
    { to: 'contact', label: 'Liên hệ' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/85 backdrop-blur-xl border-b border-zinc-200/80 py-3 shadow-[0_1px_12px_rgba(9,9,11,0.04)]'
            : 'bg-transparent border-b border-transparent py-4 md:py-5'
        } ${mobileMenuOpen ? '!bg-white border-b border-zinc-200' : ''}`}
      >
        <div className="flex justify-between items-center px-6 md:px-8 max-w-[1200px] mx-auto w-full">
          <ScrollLink
            to="home"
            spy
            smooth
            offset={-80}
            duration={500}
            onClick={closeMobileMenu}
            className="hover:opacity-85 transition-opacity duration-200 cursor-pointer"
          >
            <SiteLogo imageClassName="h-10 md:h-11 w-auto max-w-[220px] object-contain" />
          </ScrollLink>

          <div className="hidden md:flex items-center gap-1 rounded-full bg-white/80 backdrop-blur-md border border-zinc-200/80 px-2 py-1.5 shadow-[0_1px_3px_rgba(9,9,11,0.04)]">
            {navLinks.map((link) => (
              <ScrollLink
                key={link.to}
                to={link.to}
                spy
                smooth
                offset={-80}
                duration={500}
                activeClass="!text-zinc-950 !bg-zinc-100 font-semibold"
                className="px-3.5 py-1.5 rounded-full text-sm font-medium text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/70 transition-all duration-200 cursor-pointer"
              >
                {link.label}
              </ScrollLink>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <RouterLink
              to="/cv"
              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono-label font-medium text-zinc-700 hover:text-zinc-950 border border-zinc-200 bg-white hover:border-zinc-300 transition-colors"
            >
              CV
              <Icon icon="material-symbols:arrow-outward-rounded" className="text-sm" />
            </RouterLink>

            <ScrollLink
              to="contact"
              smooth
              offset={-60}
              duration={500}
              className="hidden sm:inline-flex items-center gap-1.5 bg-zinc-950 hover:bg-primary text-white px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 shadow-sm hover:shadow-[0_6px_20px_rgba(234,88,12,0.28)] cursor-pointer"
            >
              Hợp tác
              <Icon icon="material-symbols:arrow-forward-rounded" className="text-sm" />
            </ScrollLink>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="md:hidden w-10 h-10 rounded-full border border-zinc-200 bg-white flex items-center justify-center text-zinc-900 hover:border-zinc-300 transition-colors"
              aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={mobileMenuOpen}
            >
              <Icon
                icon={mobileMenuOpen ? 'material-symbols:close-rounded' : 'material-symbols:menu-rounded'}
                className="text-xl"
              />
            </button>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-[45] bg-white">
          <div className="flex flex-col h-full pt-[84px] pb-8 px-6 overflow-y-auto">
            <nav className="flex flex-col gap-1.5" aria-label="Menu chính">
              {navLinks.map((link) => (
                <ScrollLink
                  key={link.to}
                  to={link.to}
                  spy
                  smooth
                  offset={-80}
                  duration={500}
                  onClick={closeMobileMenu}
                  activeClass="!text-primary font-semibold bg-orange-50/70 border-orange-200/80"
                  className="text-base font-medium text-zinc-700 hover:text-zinc-950 transition-colors cursor-pointer rounded-xl px-4 py-3.5 border border-transparent hover:bg-zinc-50"
                >
                  {link.label}
                </ScrollLink>
              ))}
            </nav>

            <div className="mt-6 pt-6 border-t border-zinc-200 flex flex-col gap-3">
              <RouterLink
                to="/cv"
                onClick={closeMobileMenu}
                className="w-full inline-flex items-center justify-center gap-2 border border-zinc-200 text-zinc-900 px-6 py-3 rounded-full text-sm font-semibold hover:bg-zinc-50"
              >
                Xem CV
                <Icon icon="material-symbols:arrow-outward-rounded" className="text-base" />
              </RouterLink>
              <ScrollLink
                to="contact"
                smooth
                duration={500}
                onClick={closeMobileMenu}
                className="w-full inline-flex items-center justify-center gap-2 bg-zinc-950 text-white px-6 py-3 rounded-full text-sm font-semibold"
              >
                Hợp tác ngay
                <Icon icon="material-symbols:arrow-forward-rounded" className="text-base" />
              </ScrollLink>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
