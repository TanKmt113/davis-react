import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';
import { Icon } from '@iconify/react';
import { useHeroEntrance } from '../../hooks/useHeroEntrance';

const Hero = ({ data }) => {
  const { title, designation, imgLink, description, tags } = data;
  const [typedText, setTypedText] = useState('');
  const containerRef = useHeroEntrance();

  useEffect(() => {
    const textToType = (designation || 'Fullstack Developer · Hà Nội').normalize('NFC');
    const chars = [...textToType];
    let index = 0;
    setTypedText('');

    const timer = setInterval(() => {
      index += 1;
      setTypedText(chars.slice(0, index).join(''));
      if (index >= chars.length) {
        clearInterval(timer);
      }
    }, 85);

    return () => clearInterval(timer);
  }, [designation]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-[calc(100vh-2rem)] flex items-center overflow-hidden bg-transparent text-text-primary pt-28 md:pt-36 pb-20 md:pb-24 z-10"
    >
      <div className="max-w-[1200px] mx-auto w-full px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Intro */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Availability Status Pill */}
            <div className="hero-reveal inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-zinc-200/90 shadow-xs mb-7">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-mono-label text-xs text-zinc-700 font-medium">
                Sẵn sàng nhận dự án mới · Hà Nội &amp; Remote
              </span>
            </div>

            <h1 className="hero-title hero-reveal font-display-hero text-4xl sm:text-5xl lg:text-[62px] font-bold text-zinc-950 tracking-[-0.04em] leading-[1.06] mb-4">
              {title}
            </h1>

            <h2 className="hero-designation hero-reveal font-mono-label text-base sm:text-lg md:text-xl text-primary font-semibold mb-6 min-h-[30px] flex items-center">
              <span className="text-zinc-400 mr-2 select-none">&gt;_</span>
              <span className="after:content-['|'] after:animate-blink after:ml-0.5 after:text-primary">
                {typedText}
              </span>
            </h2>

            <p className="hero-desc hero-reveal font-body-base text-base sm:text-lg text-zinc-600 max-w-xl leading-[1.75] mb-9">
              {description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10 w-full sm:w-auto">
              <ScrollLink
                to="portfolio"
                smooth
                offset={-70}
                duration={500}
                className="hero-cta hero-reveal inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-primary text-white px-7 py-3.5 rounded-full text-sm font-semibold tracking-tight transition-all duration-200 shadow-[0_8px_24px_-8px_rgba(9,9,11,0.35)] hover:shadow-[0_12px_28px_-8px_rgba(234,88,12,0.45)] cursor-pointer w-full sm:w-auto group"
              >
                Xem dự án đã triển khai
                <Icon
                  icon="material-symbols:arrow-forward-rounded"
                  className="text-lg transition-transform duration-200 group-hover:translate-x-1"
                />
              </ScrollLink>

              <RouterLink
                to="/cv"
                className="hero-cta hero-reveal inline-flex items-center justify-center gap-2 bg-white hover:bg-zinc-50 border border-zinc-200 hover:border-zinc-300 text-zinc-900 px-6 py-3.5 rounded-full text-sm font-semibold transition-all duration-200 shadow-xs w-full sm:w-auto"
              >
                <Icon icon="material-symbols:description-outline-rounded" className="text-lg text-zinc-500" />
                Xem CV
              </RouterLink>

              <ScrollLink
                to="contact"
                smooth
                offset={-60}
                duration={500}
                className="hero-cta hero-reveal inline-flex items-center justify-center gap-1.5 text-zinc-600 hover:text-primary px-4 py-3 text-sm font-semibold transition-colors cursor-pointer w-full sm:w-auto"
              >
                Trao đổi dự án
                <Icon icon="material-symbols:arrow-outward-rounded" className="text-base" />
              </ScrollLink>
            </div>

            {/* Tech Tags */}
            {(tags ?? []).length > 0 && (
              <div className="pt-6 border-t border-zinc-200/80 w-full">
                <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-zinc-400 mb-3">
                  Core Stack &amp; Expertise
                </p>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, i) => (
                    <span
                      key={i}
                      className="hero-tag hero-reveal bg-white border border-zinc-200/90 text-zinc-700 hover:border-orange-300 hover:text-primary px-3.5 py-1.5 rounded-lg font-mono-label text-xs font-medium transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Editorial Portrait Card */}
          <div className="lg:col-span-5">
            <div className="hero-card relative rounded-[28px] bg-white border border-zinc-200/90 p-3 shadow-[0_24px_60px_-24px_rgba(9,9,11,0.14)]">
              <div className="hero-avatar hero-reveal relative aspect-[4/4.6] sm:aspect-[4/3.6] lg:aspect-[4/4.6] rounded-[20px] overflow-hidden bg-zinc-100">
                <img
                  src={imgLink || '/images/section/av2.jpg'}
                  alt={title || 'Đỗ Trọng Tấn'}
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-zinc-950/10 to-transparent" />

                {/* Floating Dark Profile Meta Bar */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-2xl bg-zinc-950/80 backdrop-blur-md border border-white/10 p-4 text-white flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-orange-400 font-semibold">
                      Fullstack Engineer
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      WordPress · Shopify · React · API
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href="https://github.com/TanKmt113"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-primary text-white flex items-center justify-center transition-colors"
                    >
                      <Icon icon="mdi:github" className="text-base" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/tan-do-0a754a3b8/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-primary text-white flex items-center justify-center transition-colors"
                    >
                      <Icon icon="mdi:linkedin" className="text-base" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

Hero.propTypes = {
  data: PropTypes.object,
};

export default Hero;
