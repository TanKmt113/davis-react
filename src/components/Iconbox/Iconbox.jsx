import PropTypes from 'prop-types';
import { Link as ScrollLink } from 'react-scroll';
import SectionHeading from '../SectionHeading/SectionHeading';
import { Icon } from '@iconify/react';
import { wowProps } from '../../utils/wowProps';

const Iconbox = ({ data }) => {
  const { services } = data;

  const serviceIcons = [
    'material-symbols:shopping-cart-outline',
    'material-symbols:apartment-outline',
    'material-symbols:rocket-launch-outline',
    'material-symbols:hub-outline',
    'material-symbols:wordpress',
    'material-symbols:build-outline',
  ];

  return (
    <section id="services" className="relative py-20 md:py-28 bg-white border-y border-zinc-200/80 overflow-hidden z-10">
      <div className="max-w-container-max mx-auto w-full px-6 md:px-8 relative z-10">
        <SectionHeading
          eyebrow="03 / Dịch vụ"
          title="Dịch Vụ & Giải Pháp"
          subtitle="Nhận triển khai theo dự án, theo đầu việc hoặc hợp tác dài hạn với chủ shop, doanh nghiệp, designer và agency cần đối tác kỹ thuật đáng tin cậy."
          align="left"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((element, index) => (
            <div
              key={index}
              {...wowProps(
                'rounded-3xl p-7 md:p-8 border border-zinc-200/90 bg-[#fafafa] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:border-zinc-300 hover:shadow-[0_18px_40px_-20px_rgba(9,9,11,0.12)] relative overflow-hidden group flex flex-col justify-between',
                'fadeInUp',
                { delay: Number(element.delay) || 100 + index * 80 },
              )}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-zinc-200/90 group-hover:border-orange-200 group-hover:bg-orange-50 flex items-center justify-center text-zinc-900 group-hover:text-primary transition-all duration-300">
                    <Icon icon={serviceIcons[index % serviceIcons.length]} className="text-2xl" />
                  </div>
                  <span className="font-mono-label text-xs font-semibold text-zinc-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="font-headline-md text-xl md:text-2xl font-bold text-zinc-950 mb-3 tracking-tight group-hover:text-primary transition-colors duration-200">
                  {element.title}
                </h3>

                <p className="font-body-base text-sm md:text-[15px] text-zinc-600 leading-[1.75] mb-6">
                  {element.text}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-200/70">
                <ScrollLink
                  to="contact"
                  smooth
                  offset={-60}
                  duration={500}
                  className="inline-flex items-center gap-1.5 font-mono-label text-xs font-semibold text-zinc-800 group-hover:text-primary uppercase tracking-wider cursor-pointer transition-colors"
                >
                  Trao đổi dịch vụ
                  <Icon
                    icon="material-symbols:arrow-right-alt-rounded"
                    className="text-lg transition-transform duration-200 group-hover:translate-x-1"
                  />
                </ScrollLink>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

Iconbox.propTypes = {
  data: PropTypes.object,
};

export default Iconbox;
