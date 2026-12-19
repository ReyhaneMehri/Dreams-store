import { useState } from "react";
import {
  ArrowLeft,
  Mail,
  MessageCircle,
  Send,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import "./Contact.css";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setIsSubmitted(false);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "لطفاً نام خود را وارد کنید.";
    } else if (form.name.trim().length < 3) {
      newErrors.name = "نام باید حداقل ۳ کاراکتر باشد.";
    }

    if (!form.email.trim()) {
      newErrors.email = "لطفاً ایمیل خود را وارد کنید.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "فرمت ایمیل معتبر نیست.";
    }

    if (!form.subject.trim()) {
      newErrors.subject = "لطفاً موضوع پیام را وارد کنید.";
    }

    if (!form.message.trim()) {
      newErrors.message = "لطفاً متن پیام را وارد کنید.";
    } else if (form.message.trim().length < 10) {
      newErrors.message = "پیام باید حداقل ۱۰ کاراکتر داشته باشد.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setIsSubmitted(false);
      return;
    }

    // ارسال نمایشی؛ بدون بک‌اند و ذخیره اطلاعات
    setForm(initialForm);
    setErrors({});
    setIsSubmitted(true);
  };

  return (
    <main className="contact-page" dir="rtl">
      <section className="contact-hero">
        <div className="contact-hero-decoration contact-decoration-one" />
        <div className="contact-hero-decoration contact-decoration-two" />

        <div className="contact-hero-content">
          <span className="contact-eyebrow">
            <Sparkles size={15} />
            ارتباط با Dreams
          </span>

          <p className="contact-english-title">LET'S TALK</p>

          <h1>
            خوشحال می‌شیم
            <br />
            <em>صدات رو بشنویم.</em>
          </h1>

          <p className="contact-hero-description">
            سؤال، پیشنهاد یا نظری داری؟ اینجا می‌تونی پیامت رو برای ما بنویسی.
            هر گفت‌وگویی می‌تونه شروع یک اتفاق خوب باشه.
          </p>
        </div>

        <span className="contact-hero-mark">DREAMS — GET IN TOUCH</span>
      </section>

      <section className="contact-main contact-shell">
        <div className="contact-info">
          <span className="contact-section-label">
            <span className="contact-dot" />
            در ارتباط باشیم
          </span>

          <h2>
            حرفی برای گفتن
            <br />
            <em>داری؟</em>
          </h2>

          <p className="contact-info-description">
            از طریق فرم روبه‌رو پیام خودت رو بنویس. ما از شنیدن نظرات و
            پیشنهادهای تو استقبال می‌کنیم.
          </p>

          <div className="contact-info-card">
            <span className="contact-info-icon">
              <Mail size={21} />
            </span>
            <div>
              <span>راه ارتباطی</span>
              <strong>فرم تماس Dreams</strong>
            </div>
          </div>

          <div className="contact-info-card">
            <span className="contact-info-icon">
              <MessageCircle size={21} />
            </span>
            <div>
              <span>پیشنهاد و انتقاد</span>
              <strong>نظرت برای ما ارزشمنده</strong>
            </div>
          </div>

          <div className="contact-info-note">
            <Sparkles size={17} />
            <p>
              Dreams یک پروژه فروشگاهی نمونه است؛ این فرم برای نمایش تجربه
              کاربری و اعتبارسنجی سمت فرانت‌اند طراحی شده است.
            </p>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <div className="contact-form-heading">
            <span>YOUR MESSAGE</span>
            <h2>پیامت رو بنویس</h2>
            <p>فیلدهای ستاره‌دار الزامی هستند.</p>
          </div>

          {isSubmitted ? (
            <div className="contact-success" role="status">
              <span className="contact-success-icon">
                <CheckCircle2 size={38} />
              </span>

              <h3>پیامت آماده شد!</h3>

              <p>
                فرم با موفقیت اعتبارسنجی شد. این یک ارسال نمایشی است و پیام
                به سرور یا ایمیلی فرستاده نشده است.
              </p>

              <button
                type="button"
                className="contact-submit-button"
                onClick={() => setIsSubmitted(false)}
              >
                نوشتن پیام جدید
                <ArrowLeft size={17} />
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">نام و نام خانوادگی *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="نام خودت رو وارد کن"
                    value={form.name}
                    onChange={handleChange}
                    className={errors.name ? "has-error" : ""}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && (
                    <span className="contact-error">{errors.name}</span>
                  )}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">آدرس ایمیل *</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="example@email.com"
                    dir="ltr"
                    value={form.email}
                    onChange={handleChange}
                    className={errors.email ? "has-error" : ""}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && (
                    <span className="contact-error">{errors.email}</span>
                  )}
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">موضوع پیام *</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="موضوع پیامت چیه؟"
                  value={form.subject}
                  onChange={handleChange}
                  className={errors.subject ? "has-error" : ""}
                  aria-invalid={Boolean(errors.subject)}
                />
                {errors.subject && (
                  <span className="contact-error">{errors.subject}</span>
                )}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">متن پیام *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="6"
                  placeholder="اینجا برامون بنویس..."
                  value={form.message}
                  onChange={handleChange}
                  className={errors.message ? "has-error" : ""}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && (
                  <span className="contact-error">{errors.message}</span>
                )}
              </div>

              <button type="submit" className="contact-submit-button">
                ارسال پیام
                <Send size={17} />
              </button>
            </form>
          )}
        </div>
      </section>

      <section className="contact-bottom">
        <span>HAVE A LOVELY DAY</span>
        <p>با سلیقه خودت، دنیای خودت رو بساز.</p>
        <strong>DREAMS.</strong>
      </section>
    </main>
  );
}

export default Contact;
