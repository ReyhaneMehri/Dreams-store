import { useNavigate } from "react-router-dom";
import { Heart, ArrowLeft, Sparkles } from "lucide-react";
import "./offerProduct.css";

function OfferCart({ product, favProduct = [], toggleFavorite }) {
  const navigate = useNavigate();

  const isFavorite = favProduct.includes(product.id);

  const price = Number(product.price).toLocaleString("fa-IR", {
    maximumFractionDigits: 2,
  });

  return (
    <article
      className="featured-card"
      onClick={() => navigate(`/product/${product.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          navigate(`/product/${product.id}`);
        }
      }}
    >
      <div className="featured-image">
        <span className="featured-label">منتخب DREAMS</span>

        <button
          type="button"
          className={`featured-favorite ${isFavorite ? "is-favorite" : ""}`}
          aria-label="افزودن به علاقه‌مندی‌ها"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product);
          }}
        >
          <Heart size={19} fill={isFavorite ? "currentColor" : "none"} />
        </button>

        <img src={product.image} alt={product.title} loading="lazy" />
      </div>

      <div className="featured-info">
        <span className="featured-category">{product.category}</span>

        <h3>{product.title}</h3>

        <div className="featured-card-bottom">
          <div className="featured-price">
            <span>قیمت</span>
            <strong>{price} تومان</strong>
          </div>

          <button
            type="button"
            className="featured-view"
            aria-label="مشاهده محصول"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/product/${product.id}`);
            }}
          >
            <ArrowLeft size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}

export function OfferProduct({
  product = [],
  favProduct = [],
  toggleFavorite,
  loading = false,
}) {
  const selectedProducts = [...product]
    .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
    .slice(0, 4);

  return (
    <section className="featured-section">
      <div className="featured-container">
        <div className="featured-heading">
          <div className="featured-heading-text">
            <span className="featured-eyebrow">
              <Sparkles size={15} />
              DREAMS SELECTION
            </span>

            <h2>انتخاب‌های ویژه</h2>

            <p>محصولاتی که ارزش یک نگاه دوباره را دارند.</p>
          </div>

          <span className="featured-count">
            {selectedProducts.length.toLocaleString("fa-IR")} محصول
          </span>
        </div>

        {loading ? (
          <div
            className="featured-grid featured-skeleton-grid"
            aria-label="در حال بارگذاری انتخاب‌های ویژه"
          >
            {Array.from({ length: 4 }).map((_, index) => (
              <div className="featured-skeleton-card" key={index}>
                <div className="featured-skeleton-image" />
                <div className="featured-skeleton-info">
                  <div className="featured-skeleton-line category" />
                  <div className="featured-skeleton-line title" />
                  <div className="featured-skeleton-bottom">
                    <div className="featured-skeleton-line price" />
                    <div className="featured-skeleton-button" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="featured-grid">
            {selectedProducts.map((item) => (
              <OfferCart
                key={item.id}
                product={item}
                favProduct={favProduct}
                toggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}

        <div className="featured-footer">
          <span>انتخاب‌های خاص، برای سلیقه‌های خاص.</span>

          <span className="featured-footer-mark">DREAMS</span>
        </div>
      </div>
    </section>
  );
}
