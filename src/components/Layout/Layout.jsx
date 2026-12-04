import Header from '../Header/Header';
import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Footer from '../Footer/Footer';
import Preloader from '../Preloader/Preloader';
import FloatingContact from '../FloatingContact/FloatingContact';
import SeoHead from '../Seo/SeoHead';

const Layout = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 250);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <SeoHead />
      {isLoading ? (
        <Preloader />
      ) : (
        <div className="relative min-h-screen bg-bg-deep text-text-primary overflow-x-hidden selection:bg-primary/15 selection:text-primary">
          {/* Subtle Architectural Backdrop */}
          <div className="fixed inset-0 pointer-events-none z-0">
            <div className="absolute inset-0 bg-dot-grid opacity-60 [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,#000_55%,transparent_100%)]" />
            <div className="absolute top-[-180px] left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-gradient-to-b from-orange-500/[0.07] via-amber-500/[0.03] to-transparent blur-3xl" />
          </div>

          <div className="relative z-10 flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
              <Outlet />
            </main>
            <Footer />
            <FloatingContact />
          </div>
        </div>
      )}
    </>
  );
};

export default Layout;
