import PropTypes from 'prop-types';
import SectionHeading from '../SectionHeading/SectionHeading';
import { wowProps } from '../../utils/wowProps';

const About = ({ data }) => {
  const { imgLink, title, subtitle, text, tags, experienceBadge } = data;

  return (
    <section id="about" className="relative py-20 md:py-28 bg-white border-y border-zinc-200/80 overflow-hidden z-10">
      <div className="max-w-container-max mx-auto w-full px-6 md:px-8 relative z-10">
        <SectionHeading
          eyebrow="01 / Giới thiệu"
          title="Đối tác công nghệ tin cậy"
          subtitle="Làm website · WordPress · Shopify · Landing page · Hà Nội & toàn quốc"
          align="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Bento Card 1: Intro Card (Col span 7) */}
          <div
            {...wowProps(
              'lg:col-span-7 rounded-3xl p-8 md:p-10 border border-zinc-200/90 bg-[#fafafa] relative group overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-zinc-300',
              'fadeInUp',
            )}
          >
            <div>
              <span className="inline-flex items-center gap-2 font-mono-label text-xs text-primary uppercase tracking-[0.14em] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                Giá trị hợp tác
              </span>
              <h3 className="font-headline-lg text-2xl sm:text-3xl md:text-[34px] text-zinc-950 mt-3 mb-2 tracking-[-0.025em] font-bold leading-tight">
                {title}
              </h3>
              <h4 className="font-body-base text-base md:text-lg text-zinc-600 mb-6 font-medium">
                {subtitle}
              </h4>
              <p className="font-body-base text-[15px] md:text-base text-zinc-600 leading-[1.8]">
                {text}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-200/80 flex flex-wrap gap-2">
              {(tags ?? []).map((tag, i) => (
                <span
                  key={i}
                  className="bg-white border border-zinc-200 text-zinc-700 px-3.5 py-1.5 rounded-lg font-mono-label text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Bento Card 2: Photo Card (Col span 5) */}
          <div
            {...wowProps(
              'lg:col-span-5 rounded-3xl overflow-hidden border border-zinc-200/90 bg-[#fafafa] relative group flex items-center justify-center p-3.5',
              'fadeInUp',
              { delay: 120 },
            )}
          >
            <div className="relative w-full h-full min-h-[320px] aspect-square md:aspect-video lg:aspect-auto rounded-2xl overflow-hidden bg-zinc-100">
              <img
                src={imgLink || '/images/section/ava1.jpg'}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-zinc-950/85 backdrop-blur-md border border-white/10 px-4 py-3 rounded-2xl text-white">
                <p className="font-mono-label text-[10px] text-orange-400 uppercase tracking-[0.16em] font-semibold">
                  {experienceBadge?.label ?? 'Kinh nghiệm'}
                </p>
                <p className="font-headline-md text-sm text-white font-bold mt-0.5">
                  {experienceBadge?.value ?? '3+ Năm Thực Chiến'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

About.propTypes = {
  data: PropTypes.object.isRequired,
};

export default About;
