import PropTypes from 'prop-types';
import SectionHeading from '../SectionHeading/SectionHeading';
import { Icon } from '@iconify/react';
import { wowProps } from '../../utils/wowProps';

const Skill = ({ data }) => {
  const { title, text, categories = [] } = data;

  return (
    <section id="skills" className="relative py-20 md:py-28 bg-transparent overflow-hidden z-10">
      <div className="max-w-container-max mx-auto w-full px-6 md:px-8 relative z-10">
        <SectionHeading
          eyebrow="02 / Kỹ năng"
          title={title || 'Kỹ năng chuyên môn'}
          subtitle={text}
          align="left"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              {...wowProps(
                'rounded-3xl p-7 md:p-8 border border-zinc-200/90 bg-white shadow-[0_1px_2px_rgba(9,9,11,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-[0_18px_40px_-20px_rgba(9,9,11,0.12)] relative overflow-hidden group h-full flex flex-col',
                'fadeInUp',
                { delay: 100 + idx * 100 },
              )}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 bg-zinc-100 group-hover:bg-orange-50 rounded-2xl border border-zinc-200/80 group-hover:border-orange-200 flex items-center justify-center transition-colors duration-300">
                  <Icon icon={cat.icon} className={`text-2xl text-zinc-900 group-hover:text-primary transition-colors ${cat.iconColor || ''}`} />
                </div>
                <span className="font-mono-label text-xs text-zinc-400 font-semibold">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="font-headline-md text-xl text-zinc-950 font-bold tracking-tight mb-3">
                {cat.title}
              </h3>

              <p className="font-body-base text-sm md:text-[15px] text-zinc-600 mb-6 leading-relaxed flex-grow">
                {cat.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-5 border-t border-zinc-100 mt-auto">
                {cat.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="bg-zinc-100/80 hover:bg-orange-50 text-zinc-800 hover:text-primary px-3 py-1.5 rounded-lg font-mono-label text-xs border border-zinc-200/70 hover:border-orange-200 transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

Skill.propTypes = {
  data: PropTypes.object,
};

export default Skill;
