import { useState } from "react";
import { Plus, Minus, MessageCircle } from "lucide-react";
import "./FAQ.css";

const questions = [
  {
    question: "چطور می‌تونم از Dreams خرید کنم؟",
    answer:
      "کافیه محصول موردنظرت رو انتخاب کنی، وارد صفحه جزئیات محصول بشی و مراحل ثبت سفارش رو دنبال کنی."
  },
  {
    question: "چقدر طول می‌کشه سفارش به دستم برسه؟",
    answer:
      "زمان تحویل سفارش به شهر مقصد و روش ارسال بستگی داره. جزئیات زمان ارسال هنگام ثبت سفارش نمایش داده می‌شه."
  },
  {
    question: "چطور می‌تونم سفارشم رو پیگیری کنم؟",
    answer:
      "بعد از ثبت سفارش می‌تونی از طریق حساب کاربری خودت وضعیت سفارش رو بررسی کنی."
  },
  {
    question: "آیا امکان لغو یا بازگشت سفارش وجود داره؟",
    answer:
      "شرایط لغو و بازگشت سفارش مطابق قوانین فروشگاه و وضعیت سفارش مشخص می‌شه."
  },
  {
    question: "چطور با پشتیبانی Dreams ارتباط بگیرم؟",
    answer:
      "از طریق راه‌های ارتباطی درج‌شده در سایت می‌تونی با تیم پشتیبانی در تماس باشی."
  }
];

export function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleQuestion = (index) => {
    setActiveIndex((prev) => prev === index ? null : index);
  };

  return (
    <section className="faq-section" dir="rtl">

      <div className="faq-heading">
        <span className="faq-subtitle">راهنمای خرید از Dreams</span>

        <h2>پاسخ سوالات شما</h2>

        <p>
          هر چیزی که قبل از خرید نیاز داری بدونی، اینجاست.
        </p>
      </div>

      <div className="faq-content">

        <div className="faq-list">
          {questions.map((item, index) => (
            <div
              className={`faq-item ${
                activeIndex === index ? "faq-active" : ""
              }`}
              key={index}
            >
              <button
                className="faq-question"
                onClick={() => toggleQuestion(index)}
                aria-expanded={activeIndex === index}
              >
                <span>{item.question}</span>

                <span className="faq-icon">
                  {activeIndex === index ? (
                    <Minus size={17} />
                  ) : (
                    <Plus size={17} />
                  )}
                </span>
              </button>

              {activeIndex === index && (
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="faq-contact">
          <div className="faq-contact-icon">
            <MessageCircle size={27} />
          </div>

          <span className="faq-contact-label">
            هنوز سوالی داری؟
          </span>

          <h3>ما اینجاییم تا کمکت کنیم.</h3>

          <p>
            اگر جواب سوالت رو پیدا نکردی،
            با تیم پشتیبانی ما در ارتباط باش.
          </p>

          <button
            className="faq-contact-btn"
            onClick={() => window.location.href = "/contact"}
          >
            ارتباط با ما
          </button>
        </div>

      </div>
    </section>
  );
}