import { useState } from 'react';
import PropTypes from 'prop-types';
import { Icon } from '@iconify/react';
import SectionHeading from '../SectionHeading/SectionHeading';
import { sendContactMessage } from '../../services/contactService';
import { wowProps } from '../../utils/wowProps';

const Contact = ({ data }) => {
  const { title, text } = data;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    msg: '',
  });

  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({
    show: false,
    message: '',
    type: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert({ show: false, message: '', type: '' });

    try {
      await sendContactMessage(formData);
      setAlert({
        show: true,
        message: 'Cảm ơn! Tin nhắn của bạn đã được gửi thành công.',
        type: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      });
      setFormData({ name: '', email: '', subject: '', msg: '' });
      setTimeout(() => setAlert({ show: false, message: '', type: '' }), 5000);
    } catch (error) {
      setAlert({
        show: true,
        message: error instanceof Error ? error.message : 'Đã xảy ra lỗi khi gửi tin nhắn. Vui lòng thử lại sau.',
        type: 'bg-red-50 text-red-700 border-red-200',
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full bg-[#fafafa] hover:bg-white focus:bg-white text-zinc-950 placeholder:text-zinc-400 rounded-xl px-4 py-3 text-sm md:text-[15px] border border-zinc-200 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/5 focus:outline-none transition-all';

  return (
    <section id="contact" className="relative py-20 md:py-28 bg-white border-t border-zinc-200/80 overflow-hidden z-10">
      <div className="max-w-container-max mx-auto w-full px-6 md:px-8 relative z-10">
        <SectionHeading
          eyebrow="05 / Liên hệ"
          title="Bắt đầu dự án cùng nhau"
          subtitle="Dù là yêu cầu làm website mới, nâng cấp hệ thống, hay hợp tác dài hạn, tôi luôn sẵn sàng trao đổi và đề xuất giải pháp phù hợp."
          align="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Contact Form Card */}
          <div
            {...wowProps(
              'lg:col-span-7 rounded-3xl p-7 md:p-10 border border-zinc-200/90 bg-white shadow-[0_1px_2px_rgba(9,9,11,0.03)]',
              'fadeInUp',
              { delay: 100 },
            )}
          >
            {alert.show && (
              <div className={`mb-6 p-4 rounded-2xl border text-sm font-medium flex items-center gap-2.5 ${alert.type}`}>
                <Icon
                  icon={
                    alert.type.includes('emerald')
                      ? 'material-symbols:check-circle-outline-rounded'
                      : 'material-symbols:error-outline-rounded'
                  }
                  className="text-xl shrink-0"
                />
                {alert.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="block font-mono-label text-xs text-zinc-600 uppercase tracking-wider font-semibold" htmlFor="name">
                    Họ và tên
                  </label>
                  <input
                    className={inputClass}
                    id="name"
                    name="name"
                    placeholder="Nguyễn Văn A"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="block font-mono-label text-xs text-zinc-600 uppercase tracking-wider font-semibold" htmlFor="email">
                    Email
                  </label>
                  <input
                    className={inputClass}
                    id="email"
                    name="email"
                    placeholder="email@domain.com"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block font-mono-label text-xs text-zinc-600 uppercase tracking-wider font-semibold" htmlFor="subject">
                  Chủ đề
                </label>
                <input
                  className={inputClass}
                  id="subject"
                  name="subject"
                  placeholder="Ví dụ: Làm website bán hàng / Tích hợp API..."
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="block font-mono-label text-xs text-zinc-600 uppercase tracking-wider font-semibold" htmlFor="msg">
                  Nội dung yêu cầu
                </label>
                <textarea
                  className={`${inputClass} resize-none`}
                  id="msg"
                  name="msg"
                  placeholder="Mô tả ngắn gọn nhu cầu, ngân sách hoặc timeline dự kiến..."
                  rows={5}
                  value={formData.msg}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                className="w-full md:w-auto px-8 py-3.5 bg-zinc-950 hover:bg-primary rounded-full text-sm font-semibold text-white tracking-wide transition-all duration-200 shadow-sm hover:shadow-[0_10px_24px_-8px_rgba(234,88,12,0.45)] inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                type="submit"
                disabled={loading}
              >
                {loading ? 'Đang gửi...' : 'Gửi tin nhắn'}
                <Icon icon="material-symbols:send-rounded" className="text-base" />
              </button>
            </form>
          </div>

          {/* High-Contrast Obsidian Contact Info Card */}
          <div
            {...wowProps(
              'lg:col-span-5 rounded-3xl p-8 md:p-10 bg-zinc-950 text-white flex flex-col justify-between relative overflow-hidden',
              'fadeInUp',
              { delay: 180 },
            )}
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-orange-500/15 blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.16em] text-orange-400 font-semibold mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                Thông tin kết nối
              </span>
              <h3 className="font-headline-md text-2xl font-bold text-white tracking-tight mb-3">
                {title || 'Liên hệ trực tiếp'}
              </h3>
              <p className="text-sm md:text-[15px] text-zinc-400 leading-relaxed mb-8">
                {text}
              </p>

              <div className="space-y-4">
                <a
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors group"
                  href="mailto:dotrongtan113@gmail.com"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-orange-400 group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                    <Icon icon="material-symbols:mail-outline-rounded" className="text-xl" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono-label text-[10px] text-zinc-400 uppercase tracking-widest">Email</p>
                    <p className="text-sm text-white font-semibold truncate">dotrongtan113@gmail.com</p>
                  </div>
                </a>

                <a
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors group"
                  href="https://github.com/TanKmt113"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-zinc-300 group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                    <Icon icon="mdi:github" className="text-xl" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono-label text-[10px] text-zinc-400 uppercase tracking-widest">GitHub</p>
                    <p className="text-sm text-white font-semibold truncate">@TanKmt113</p>
                  </div>
                </a>

                <a
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors group"
                  href="https://www.linkedin.com/in/tan-do-0a754a3b8/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-zinc-300 group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                    <Icon icon="mdi:linkedin" className="text-xl" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono-label text-[10px] text-zinc-400 uppercase tracking-widest">LinkedIn</p>
                    <p className="text-sm text-white font-semibold truncate">/in/tan-do</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Phản hồi trong 24h
              </span>
              <span className="font-mono-label text-zinc-500">GMT+7 · Hà Nội</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

Contact.propTypes = {
  data: PropTypes.object,
};

export default Contact;
