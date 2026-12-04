import PropTypes from 'prop-types';
import SectionHeading from '../SectionHeading/SectionHeading';
import { useEffect, useMemo, useState } from 'react';
import { Icon } from '@iconify/react';
import { PROJECT_CATEGORIES, resolveProjectMeta } from '../../constants/projectCategories';
import { syncWow } from '../../hooks/useWow';
import { wowProps } from '../../utils/wowProps';

const FALLBACK_IMAGES = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDQzi7yqOPjO83tXhmVb1EWJ1fSIdUIi-X3Vv8gTXS0zfBU1YQj9ZhzD5LreJqOrV7uY0xirxskzPWu3o2E5LUCRAaqAacQqh6qpsCMU9umHIKzrF52wzAqbc4Mb2r74m_UtB2JzGNp9IyLgzh5f0R5QBEZcdrgaGMJP4gRzMCZK0EPEj9hCQ-LYZo1g3IDjDkMTJTCUe7BSvVr688Es3PmxrRljkQ4FoCYkf_QMGjHRpmhHT6rmAUn-8NASyhlwey1wkTrGg6pUxp0',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA5zd10E_01bsaPEF26VHhPdZzzIjVFfZW7yCNEN_Cnejh9uv-w-wDfdRZmtwrgB_dgKvW6yNpwLjJ8Lt9LzIKGybDIF347QmQld8_VQ2Ux8zdoapLiUipxCuEbz75gIaqOlzu37gc-v3ehnnM1QLbthVd_ggQO4PkTbyAQ3RpaPy3F9QUbRxfhotP7v7hPo0n6CDssn3hplw_1YPM1rzkTUeZHZJo6ihdegGDbgIIZh47Ljy9Q5C30sqtt_eLO28tJ8XdVWWBoOCcS',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuOkJVzwUXJSs838v0_VY-sbzvNRoXD7EI3pdE2bZX96ZVZK5Lq-CIV1wLo9Fv5iV3o5SlGKK5G2bwkk8KhqxL0-EUrym9XPVujkt2KAFpGCOmoI-_4dI4nr_WFnN1B25wzOzVx5c2WPBCbNQyuTkvT9aHoBahKxB90Bep6u-Lib31ebokTXspk0Shc6Xx_LEVcY3TLlH06KDjc7ot5mkt6mKfb3DIrEuzp4bgf5YaB1pUzbszViEctQjS10Iia_Sx76vfmc-cPsZVs',
  'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
];

function CategoryFilter({ active, onChange, counts }) {
  return (
    <nav className="mt-2 w-full portfolio-filters" aria-label="Lọc dự án theo danh mục">
      <div
        {...wowProps(
          'portfolio-filters-inner inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-2xl sm:rounded-full bg-white border border-zinc-200/90 p-1.5 shadow-xs',
          'fadeInUp',
          { delay: 120 },
        )}
      >
        <FilterPill
          active={active === 'all'}
          onClick={() => onChange('all')}
          label="Tất cả"
          count={counts.all}
        />
        {PROJECT_CATEGORIES.map((cat) => (
          <FilterPill
            key={cat.id}
            active={active === cat.id}
            onClick={() => onChange(cat.id)}
            label={cat.label}
            icon={cat.icon}
            count={counts[cat.id] ?? 0}
          />
        ))}
      </div>
    </nav>
  );
}

CategoryFilter.propTypes = {
  active: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  counts: PropTypes.object.isRequired,
};

function FilterPill({ label, icon, count, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`portfolio-filter-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
        active
          ? 'bg-zinc-950 text-white shadow-sm'
          : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
      }`}
    >
      {icon && <Icon icon={icon} className="text-sm" />}
      <span>{label}</span>
      {count > 0 && (
        <span
          className={`ml-0.5 px-1.5 py-0.5 rounded-full font-mono-label text-[10px] ${
            active ? 'bg-white/15 text-white' : 'bg-zinc-100 text-zinc-600'
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
}

FilterPill.propTypes = {
  label: PropTypes.string.isRequired,
  icon: PropTypes.string,
  count: PropTypes.number,
  active: PropTypes.bool,
  onClick: PropTypes.func.isRequired,
};

function ProjectDetailModal({ item, onClose }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center bg-zinc-950/70 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-xl rounded-t-3xl sm:rounded-3xl border border-zinc-200 bg-white p-6 md:p-7 max-h-[88vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${item.categoryMeta.badgeClass}`}
            >
              <Icon icon={item.categoryMeta.icon} className="text-sm" />
              {item.categoryMeta.label}
            </span>
            <h3 id="project-detail-title" className="font-headline-md text-xl md:text-2xl text-zinc-950 font-bold mt-3 tracking-tight">
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 w-9 h-9 rounded-full border border-zinc-200 bg-zinc-50 flex items-center justify-center text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 transition-colors"
            aria-label="Đóng"
          >
            <Icon icon="material-symbols:close-rounded" className="text-xl" />
          </button>
        </div>

        {item.imgLink ? (
          <img
            src={item.imgLink}
            alt={item.title}
            className="w-full h-52 object-cover rounded-2xl mb-5 border border-zinc-100"
          />
        ) : null}

        <div className="flex flex-wrap gap-1.5 mb-5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg bg-zinc-100 text-zinc-700 font-mono-label text-[11px] border border-zinc-200/80"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="text-sm md:text-[15px] text-zinc-600 leading-[1.75] whitespace-pre-line mb-6">
          {item.description}
        </p>

        <div className="flex flex-wrap gap-2.5 pt-4 border-t border-zinc-100">
          {item.productLink && item.productLink !== '#' ? (
            <a
              href={item.productLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-5 py-2.5 rounded-full bg-zinc-950 hover:bg-primary text-white text-xs font-semibold tracking-wide transition-colors"
            >
              <Icon icon="material-symbols:open-in-new-rounded" className="mr-1.5 text-base" />
              Xem demo
            </a>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center px-5 py-2.5 rounded-full border border-zinc-200 text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50 text-xs font-semibold tracking-wide transition-colors"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}

ProjectDetailModal.propTypes = {
  item: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired,
};

function isMobileViewport() {
  return window.matchMedia('(max-width: 767px)').matches;
}

function ProjectCard({ item, index, featured = false }) {
  const [showDetail, setShowDetail] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const openDetail = (event) => {
    event?.stopPropagation();
    setShowDetail(true);
  };

  const handleCardClick = () => {
    if (isMobileViewport()) {
      setShowDetail(true);
    }
  };

  return (
    <>
      <article
        onClick={handleCardClick}
        {...wowProps(
          `portfolio-card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200/90 bg-white shadow-[0_1px_2px_rgba(9,9,11,0.03)] transition-all duration-300 hover:-translate-y-1.5 hover:border-zinc-300 hover:shadow-[0_24px_48px_-20px_rgba(9,9,11,0.14)] max-md:cursor-pointer active:max-md:scale-[0.99] ${featured ? 'lg:col-span-2' : ''}`,
          'fadeInUp',
          { delay: 80 + (index % 6) * 70 },
        )}
      >
        <div className={`relative overflow-hidden bg-zinc-100 ${featured ? 'aspect-[21/9] sm:aspect-[2.2/1]' : 'aspect-[16/10]'}`}>
          {!imgLoaded && (
            <div className="absolute inset-0 animate-pulse bg-zinc-100" />
          )}
          <img
            alt={item.title}
            src={item.imgLink}
            className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/50 via-zinc-950/5 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-85" />
          <span
            className={`absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold backdrop-blur-md bg-white/95 ${item.categoryMeta.badgeClass}`}
          >
            <Icon icon={item.categoryMeta.icon} className="text-sm" />
            {item.categoryMeta.label}
          </span>
          <span className="absolute right-3.5 top-3.5 rounded-full bg-zinc-950/75 backdrop-blur-md px-2.5 py-1 font-mono text-[10px] font-semibold text-white">
            {String(index + 1).padStart(2, '0')}
          </span>
          {featured && (
            <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-zinc-950/90 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
              Dự án nổi bật
            </span>
          )}
        </div>

        <div className="relative flex flex-1 flex-col p-6">
          <h3 className={`font-bold text-zinc-950 tracking-tight line-clamp-2 group-hover:text-primary transition-colors ${featured ? 'text-xl md:text-2xl' : 'text-lg'}`}>
            {item.title}
          </h3>

          <p className={`mt-2 flex-1 text-zinc-600 leading-relaxed ${featured ? 'line-clamp-3 text-sm md:text-[15px]' : 'line-clamp-2 text-sm'}`}>
            {item.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {item.tags.slice(0, featured ? 5 : 3).map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono-label text-[11px] text-zinc-700"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-zinc-100 pt-4">
            {item.productLink && item.productLink !== '#' ? (
              <a
                href={item.productLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center rounded-full bg-zinc-950 hover:bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors"
              >
                <Icon icon="material-symbols:open-in-new-rounded" className="mr-1.5 text-sm" />
                Xem demo
              </a>
            ) : null}
            <button
              type="button"
              onClick={openDetail}
              className="inline-flex items-center rounded-full border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 px-4 py-2 text-xs font-semibold text-zinc-700 hover:text-zinc-950 transition-colors cursor-pointer"
            >
              <Icon icon="material-symbols:arrow-outward-rounded" className="mr-1.5 text-sm" />
              Chi tiết
            </button>
          </div>

          <p className="mt-3 text-center text-[10px] font-semibold uppercase tracking-wider text-zinc-400 md:hidden">
            Chạm để xem chi tiết
          </p>
        </div>
      </article>

      {showDetail ? <ProjectDetailModal item={item} onClose={() => setShowDetail(false)} /> : null}
    </>
  );
}

ProjectCard.propTypes = {
  index: PropTypes.number.isRequired,
  featured: PropTypes.bool,
  item: PropTypes.shape({
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    imgLink: PropTypes.string,
    productLink: PropTypes.string,
    tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    categoryMeta: PropTypes.object.isRequired,
  }).isRequired,
};

const PortfolioSection = ({ portfolioItems, isLoading = false, fetchError = null }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const processedItems = useMemo(
    () =>
      portfolioItems.map((item, idx) => {
        const { category, tags, categoryMeta } = resolveProjectMeta(item);
        return {
          ...item,
          category,
          tags,
          categoryMeta,
          imgLink: item.imgLink || FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length],
        };
      }),
    [portfolioItems],
  );

  const categoryCounts = useMemo(() => {
    const counts = { all: processedItems.length };
    PROJECT_CATEGORIES.forEach((cat) => {
      counts[cat.id] = processedItems.filter((p) => p.category === cat.id).length;
    });
    return counts;
  }, [processedItems]);

  const filteredItems = useMemo(
    () =>
      activeCategory === 'all'
        ? processedItems
        : processedItems.filter((item) => item.category === activeCategory),
    [processedItems, activeCategory],
  );

  useEffect(() => {
    if (!isLoading && filteredItems.length > 0) {
      syncWow();
    }
  }, [filteredItems, isLoading]);

  return (
    <section id="portfolio" className="relative py-20 md:py-28 w-full z-10 overflow-hidden bg-transparent">
      <div className="max-w-container-max mx-auto w-full px-6 md:px-8 relative z-10">
        <div className="portfolio-heading">
          <SectionHeading
            eyebrow="04 / Dự án"
            title="Dự Án Đã Thực Hiện"
            subtitle="Một số dự án website, e-commerce và tích hợp hệ thống đã triển khai cho khách hàng doanh nghiệp."
            align="left"
          />
        </div>
        <CategoryFilter
          active={activeCategory}
          onChange={setActiveCategory}
          counts={categoryCounts}
        />

        <div className="mt-10">
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="w-10 h-10 border-2 border-zinc-300 border-t-zinc-950 rounded-full animate-spin" />
            </div>
          ) : filteredItems.length > 0 ? (
            <div className="portfolio-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
              {filteredItems.map((item, index) => (
                <ProjectCard
                  key={`${item.title}-${item.category}`}
                  item={item}
                  index={index}
                  featured={index === 0 && filteredItems.length > 2}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 rounded-3xl border border-zinc-200 bg-white">
              <Icon icon="material-symbols:search-off-rounded" className="text-5xl text-zinc-300 mx-auto mb-4" />
              <p className="font-body-base text-base text-zinc-600">
                {fetchError
                  ? 'Không thể tải dự án từ Supabase. Vui lòng kiểm tra cấu hình.'
                  : 'Không có dự án nào trong lĩnh vực này.'}
              </p>
              {activeCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className="mt-4 px-5 py-2 rounded-full bg-zinc-950 text-white text-xs font-semibold hover:bg-primary transition-colors"
                >
                  Xem tất cả dự án
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

PortfolioSection.propTypes = {
  portfolioItems: PropTypes.array.isRequired,
  isLoading: PropTypes.bool,
  fetchError: PropTypes.string,
};

export default PortfolioSection;
