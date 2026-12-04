import { Icon } from '@iconify/react';
import { Link as ScrollLink } from 'react-scroll';
import SiteLogo from '../SiteLogo/SiteLogo';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-12 bg-white border-t border-zinc-200/90 relative z-10">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <SiteLogo
            textClassName="text-lg font-bold text-zinc-950 tracking-tight"
            imageClassName="h-9 md:h-10 w-auto max-w-[200px] object-contain"
          />
          <p className="text-xs text-zinc-500 mt-2 font-medium">
            © {currentYear} Đỗ Trọng Tấn — Fullstack Developer. Crafted with precision.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-zinc-500">
          {[
            { to: 'about', label: 'Giới thiệu' },
            { to: 'skills', label: 'Kỹ năng' },
            { to: 'services', label: 'Dịch vụ' },
            { to: 'portfolio', label: 'Dự án' },
            { to: 'contact', label: 'Liên hệ' },
          ].map((item) => (
            <ScrollLink
              key={item.to}
              to={item.to}
              smooth
              offset={-80}
              duration={500}
              className="hover:text-zinc-950 transition-colors cursor-pointer"
            >
              {item.label}
            </ScrollLink>
          ))}
        </div>

        <div className="flex gap-2.5">
          <a
            href="https://github.com/TanKmt113"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-full border border-zinc-200 bg-zinc-50 flex items-center justify-center text-zinc-600 hover:text-zinc-950 hover:border-zinc-300 hover:bg-white transition-all"
          >
            <Icon icon="mdi:github" className="text-lg" />
          </a>
          <a
            href="https://www.linkedin.com/in/tan-do-0a754a3b8/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-full border border-zinc-200 bg-zinc-50 flex items-center justify-center text-zinc-600 hover:text-zinc-950 hover:border-zinc-300 hover:bg-white transition-all"
          >
            <Icon icon="mdi:linkedin" className="text-lg" />
          </a>
          <a
            href="mailto:dotrongtan113@gmail.com"
            aria-label="Email"
            className="w-9 h-9 rounded-full border border-zinc-200 bg-zinc-50 flex items-center justify-center text-zinc-600 hover:text-primary hover:border-orange-200 hover:bg-orange-50/50 transition-all"
          >
            <Icon icon="material-symbols:mail-outline" className="text-lg" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
