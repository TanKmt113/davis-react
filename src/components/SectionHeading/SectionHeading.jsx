import PropTypes from 'prop-types';
import { wowProps } from '../../utils/wowProps';

const SectionHeading = ({
  title,
  subtitle,
  eyebrow,
  align = 'center',
  useWow = true,
  animation = 'fadeInUp',
}) => {
  const alignClass = align === 'left' ? 'text-left' : 'text-center';
  const wow = useWow
    ? wowProps(`mb-12 portfolio-heading-inner ${alignClass}`, animation)
    : { className: `mb-12 portfolio-heading-inner ${alignClass}` };

  return (
    <header {...wow}>
      {eyebrow && (
        <div className={`inline-flex items-center gap-2 mb-3 ${align === 'center' ? 'justify-center' : ''}`}>
          <span className="h-px w-6 bg-primary" />
          <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-primary font-semibold">
            {eyebrow}
          </span>
        </div>
      )}
      <h2 className="font-headline-lg text-3xl sm:text-4xl md:text-[42px] font-bold tracking-[-0.03em] text-text-primary leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`font-body-base text-base md:text-lg text-text-secondary mt-3 leading-relaxed max-w-2xl ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </p>
      )}
    </header>
  );
};

SectionHeading.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  eyebrow: PropTypes.string,
  align: PropTypes.oneOf(['center', 'left']),
  useWow: PropTypes.bool,
  animation: PropTypes.string,
};

export default SectionHeading;
