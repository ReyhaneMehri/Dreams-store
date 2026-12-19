import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import "./CustomerReviews.css";

const reviews = [
  {
    id: 1,
    name: "سارا محمدی",
    product: "مانتو کژوال",
    date: "۲ روز پیش",
    rating: 5,
    text: "کیفیت محصول واقعاً عالی بود. بسته‌بندی خیلی شیک و ارسال هم سریع انجام شد. قطعاً دوباره خرید می‌کنم.",
  },
  {
    id: 2,
    name: "نگار احمدی",
    product: "کیف دستی زنانه",
    date: "۵ روز پیش",
    rating: 5,
    text: "از خریدم خیلی راضی هستم. دقیقاً همون چیزی بود که توی سایت دیده بودم. طراحی و کیفیت محصول فوق‌العاده‌ست.",
  },
  {
    id: 3,
    name: "آرزو کریمی",
    product: "ساعت هوشمند",
    date: "یک هفته پیش",
    rating: 4,
    text: "تجربه خرید خوبی داشتم. محصول سالم به دستم رسید و پشتیبانی هم خیلی خوب راهنمایی کرد.",
  },
];

export function CustomerReviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const displayedReviews = reviews.map(
    (_, index) => reviews[(index + activeIndex) % reviews.length],
  );

  return (
    <>
      <section className="customer-reviews" dir="rtl">
        <div className="reviews-heading">
          <div className="reviews-title">
            <span className="reviews-subtitle">تجربه خرید از Dreams</span>

            <h2>مشتریان ما چه می‌گویند؟</h2>

            <p>رضایت شما، زیباترین بخش داستان ماست.</p>
          </div>

          <div className="reviews-navigation">
            <button onClick={prevReview} aria-label="نظر قبلی">
              <ChevronRight />
            </button>

            <button onClick={nextReview} aria-label="نظر بعدی">
              <ChevronLeft />
            </button>
          </div>
        </div>

        <div className="reviews-container">
          {displayedReviews.map((review, index) => (
            <article
              className={`review-card ${index === 1 ? "featured-review" : ""}`}
              key={review.id}
            >
              <div className="review-top">
                <Quote className="review-quote" />

                <div className="review-stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={15}
                      fill={i < review.rating ? "currentColor" : "none"}
                    />
                  ))}
                </div>
              </div>

              <p className="review-text">{review.text}</p>

              <div className="review-divider"></div>

              <div className="review-user">
                <div className="review-avatar">{review.name.charAt(0)}</div>

                <div className="review-user-info">
                  <h4>{review.name}</h4>
                  <span>خرید: {review.product}</span>
                </div>

                <span className="review-date">{review.date}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="reviews-bottom">
          <span>تجربه‌های واقعی، انتخاب‌های مطمئن</span>
          <div className="reviews-dots">
            {reviews.map((review, index) => (
              <button
                key={review.id}
                className={activeIndex === index ? "active-dot" : ""}
                onClick={() => setActiveIndex(index)}
                aria-label={`نمایش مجموعه ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
