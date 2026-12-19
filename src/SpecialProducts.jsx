import { useNavigate } from "react-router-dom";
import { Heart, Star, Tag, ShoppingBag, Sparkles, Flame } from "lucide-react";
import "./SpecialProducts.css";

function ProductCard({
  product,
  toggleFavorite,
  favProduct = [],
  discount,
  variant = "default",
}) {
  const navigate = useNavigate();
  const isFavorite = favProduct.includes(product.id);
  const rating = Number(product.rating?.rate);
  const count = Number(product.rating?.count || 0);

  return (
    <>
      <article
        className={`showcase-card ${variant}`}
        onClick={() => navigate(`/product/${product.id}`)}
      >
        <div className="showcase-image">
          <img src={product.image} alt={product.title} loading="lazy" />

          {discount && (
            <span className="showcase-discount">
              <Tag size={12} />
              {discount.percent}٪ تخفیف
            </span>
          )}

          <button
            type="button"
            className={`showcase-heart ${isFavorite ? "active" : ""}`}
            aria-label="افزودن به علاقه‌مندی‌ها"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(product);
            }}
          >
            <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
          </button>

          <span className="image-shine" />
        </div>

        <div className="showcase-info">
          <h3>{product.title}</h3>

          <div className="showcase-rating">
            {Number.isFinite(rating) && rating > 0 ? (
              <>
                <Star size={15} fill="currentColor" />
                <strong>{rating.toFixed(1)}</strong>
                <span>{count.toLocaleString("fa-IR")} نظر</span>
              </>
            ) : (
              <span>هنوز امتیازی ثبت نشده</span>
            )}
          </div>

          <div className="showcase-price">
            {discount?.oldPrice && (
              <del>{Number(discount.oldPrice).toLocaleString("fa-IR")}</del>
            )}
            <strong>
              {Number(product.price).toLocaleString("fa-IR")} تومان
            </strong>
          </div>
        </div>
      </article>
    </>
  );
}

export default function SpecialProducts({
  products = [],
  toggleFavorite,
  favProduct = [],
  discounts = {},
  loading = false,
}) {
  const discountedProducts = products.filter((item) => discounts[item.id]);

  const popularProducts = [...products]
    .filter((item) => Number(item.rating?.rate) > 0)
    .sort((a, b) => Number(b.rating.rate) - Number(a.rating.rate))
    .slice(0, 4);

  const bannerProducts = discountedProducts.slice(0, 2);

  return (
    <section className="dremaz-showcase container">
      <div className="showcase-intro">
        <div className="showcase-intro-title">
          <span className="intro-kicker">
            <Sparkles size={15} />
            تجربه خرید متفاوت
          </span>
          <h2>پیشنهادهای ویژه Dreams</h2>
          <p>انتخاب‌هایی خاص، با فرصت‌هایی که نباید از دست بدهی.</p>
        </div>

        <div className="intro-decoration">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="sale-hero">
        <div className="sale-hero-glow" />
        <div className="sale-hero-content">
          <span className="sale-label">
            <Flame size={15} />
            پیشنهادهای محدود
          </span>

          <h2>
            خریدی هوشمندانه،
            <br />
            با قیمتی <em>جذاب‌تر</em>
          </h2>

          <p>محصولات منتخب Dreams را با قیمت‌های ویژه کشف کن.</p>

          <div className="sale-hero-bottom">
            <span className="sale-live-dot" />
            <span>فرصت‌های ویژه خرید</span>
          </div>
        </div>

        <div className="sale-hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="floating-spark spark-one">
            <Sparkles size={19} />
          </div>
          <div className="floating-spark spark-two">
            <Star size={16} fill="currentColor" />
          </div>

          <div className="sale-bag">
            <ShoppingBag size={57} strokeWidth={1.2} />
            <span>DREAMS</span>
          </div>

          {bannerProducts[0] && (
            <div className="floating-product floating-product-one">
              <img
                src={bannerProducts[0].image}
                alt={bannerProducts[0].title}
              />
            </div>
          )}

          {bannerProducts[1] && (
            <div className="floating-product floating-product-two">
              <img
                src={bannerProducts[1].image}
                alt={bannerProducts[1].title}
              />
            </div>
          )}
        </div>

        <div className="hero-bottom-line" />
      </div>

      {loading ? (
        <div
          className="showcase-grid showcase-skeleton-grid"
          aria-label="در حال بارگذاری محصولات"
        >
          {Array.from({ length: 4 }).map((_, index) => (
            <div className="showcase-skeleton-card" key={index}>
              <div className="showcase-skeleton-image" />
              <div className="showcase-skeleton-info">
                <div className="showcase-skeleton-line title" />
                <div className="showcase-skeleton-line rating" />
                <div className="showcase-skeleton-line price" />
              </div>
            </div>
          ))}
        </div>
      ) : discountedProducts.length > 0 ? (
        <div className="showcase-grid">
          {discountedProducts.slice(0, 4).map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              discount={discounts[item.id]}
              toggleFavorite={toggleFavorite}
              favProduct={favProduct}
              variant="sale-card"
            />
          ))}
        </div>
      ) : (
        <p className="showcase-empty">
          در حال حاضر پیشنهاد تخفیف‌داری ثبت نشده است.
        </p>
      )}

      {/* محبوب‌ترین محصولات */}

      <div className="popular-showcase">
        <div className="popular-heading">
          <div className="popular-icon">
            <Star size={25} fill="currentColor" />
          </div>

          <div>
            <span>انتخاب کاربران</span>
            <h2>محبوب‌ترین محصولات</h2>
            <p>محصولاتی که بیشترین امتیاز را از کاربران گرفته‌اند.</p>
          </div>

          <div className="popular-decoration">
            <Star size={18} />
            <Star size={12} />
            <Star size={15} />
          </div>
        </div>

        {loading ? (
          <div
            className="showcase-grid popular-grid showcase-skeleton-grid"
            aria-label="در حال بارگذاری محبوب‌ترین محصولات"
          >
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                className="showcase-skeleton-card popular-skeleton-card"
                key={index}
              >
                <div className="showcase-skeleton-image" />
                <div className="showcase-skeleton-info">
                  <div className="showcase-skeleton-line title" />
                  <div className="showcase-skeleton-line rating" />
                  <div className="showcase-skeleton-line price" />
                </div>
              </div>
            ))}
          </div>
        ) : popularProducts.length > 0 ? (
          <div className="showcase-grid popular-grid">
            {popularProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                toggleFavorite={toggleFavorite}
                favProduct={favProduct}
                variant="popular-card"
              />
            ))}
          </div>
        ) : (
          <p className="showcase-empty">
            هنوز امتیازی برای محصولات ثبت نشده است.
          </p>
        )}
      </div>
    </section>
  );
}
