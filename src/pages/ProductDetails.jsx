import { useParams, Link } from "react-router-dom";
import {
  ShoppingBag,
  Truck,
  Minus,
  Trash2,
  Plus,
  ShieldCheck,
  RotateCcw,
  Star,
  ArrowLeft,
} from "lucide-react";
import "./ProductDetails.css";

function ProductDetails({ product, onAdd, cart, onRemove }) {
  const { id } = useParams();

  const selectedProduct = product.find((item) => item.id === Number(id));
  const count = cart.find((item) => item.id === Number(id))?.count || 0;

  if (!product.length) {
    return <div className="pd-message">در حال بارگذاری محصول...</div>;
  }

  if (!selectedProduct) {
    return (
      <div className="pd-message">
        <h2>محصول موردنظر پیدا نشد!</h2>
        <Link to="/allProduct">بازگشت به محصولات</Link>
      </div>
    );
  }

  const { title, price, image, category, description, rating } =
    selectedProduct;

  return (
    <main className="product-details container">
      <div className="pd-breadcrumb">
        <Link to="/">خانه</Link>
        <ArrowLeft size={15} />
        <Link to="/allProduct">محصولات</Link>
        <ArrowLeft size={15} />
        <span>جزئیات محصول</span>
      </div>

      <section className="pd-main">
        <div className="pd-image-section">
          <div className="pd-image-box">
            <span className="pd-image-label">PRODUCT</span>
            <img src={image} alt={title} />
          </div>
        </div>

        <div className="pd-info">
          <span className="pd-category">{category}</span>

          <h1 className="pd-title">{title}</h1>

          {rating && (
            <div className="pd-rating">
              <div className="pd-stars">
                <Star size={17} fill="currentColor" />
                <span>{rating.rate}</span>
              </div>
              <span className="pd-reviews">({rating.count} reviews)</span>
            </div>
          )}

          <div className="pd-divider"></div>

          <div className="pd-price-section">
            <span className="pd-price-label">قیمت محصول</span>
            <div className="pd-price">
              <span>${price}</span>
              <small>USD</small>
            </div>
          </div>

          <div className="pd-divider"></div>

          <div className="pd-description">
            <h3>توضیحات محصول</h3>
            <p>{description}</p>
          </div>

          <div className="pd-quantity-control">
            {count === 0 ? (
              <button
                className="pd-add-button"
                onClick={() => onAdd(selectedProduct)}
              >
                <ShoppingBag size={20} />
                افزودن به سبد خرید
              </button>
            ) : (
              <div className="pd-counter">
                <button
                  type="button"
                  className="pd-counter-btn"
                  onClick={() => onRemove(selectedProduct)}
                >
                  {count === 1 ? <Trash2 size={18} /> : <Minus size={18} />}
                </button>

                <span className="pd-count">{count}</span>

                <button
                  type="button"
                  className="pd-counter-btn"
                  onClick={() => onAdd(selectedProduct)}
                >
                  <Plus size={18} />
                </button>
              </div>
            )}
          </div>

          <div className="pd-features">
            <div className="pd-feature">
              <Truck size={21} />
              <div>
                <strong>ارسال سریع</strong>
                <span>تحویل سفارش در سریع‌ترین زمان</span>
              </div>
            </div>

            <div className="pd-feature">
              <ShieldCheck size={21} />
              <div>
                <strong>خرید مطمئن</strong>
                <span>تجربه خرید امن و آسان</span>
              </div>
            </div>

            <div className="pd-feature">
              <RotateCcw size={21} />
              <div>
                <strong>ضمانت بازگشت</strong>
                <span>امکان بازگشت طبق شرایط فروشگاه</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
