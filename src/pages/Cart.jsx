import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Trash2,
  Plus,
  Heart,
  TicketPercent,
  Wallet,
  ShoppingBag,
  ArrowLeft,
} from "lucide-react";
import "./Cart.css";

export function Cart({ cart,
  onIncrease,
  onDecrease,
  onDelete,
  onClearCart,
  favProduct,
  product,
  toggleFavorite, }) {
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");

  // محاسبه تعداد کل محصولات
  const totalCount = cart.reduce((sum, item) => sum + item.count, 0);

  // محاسبه مجموع قیمت محصولات
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.count, 0);

  // هزینه ارسال
  const shipping = 0;

  // مبلغ تخفیف
  const discountAmount = subtotal * discount;

  // مبلغ نهایی
  const finalPrice = subtotal + shipping - discountAmount;
    const favoriteProducts = product.filter((item)=> favProduct.includes(item.id)); 
  // بررسی کد تخفیف
  function handleCoupon() {
    if (coupon.trim().toUpperCase() === "DREAMS10") {
      setDiscount(0.1);
      setCouponMessage("کد تخفیف با موفقیت اعمال شد.");
    } else {
      setDiscount(0);
      setCouponMessage("کد تخفیف معتبر نیست.");
    }
  }

  function formatPrice(price) {
    return `$${price.toFixed(2)}`;
  }

  return (
    <main className="cart-page">
      {/* بنر بالای سبد خرید */}
      <section className="cart-banner">
        <div>
          <h1>سبد خرید</h1>
          <p>محصولات انتخابی شما</p>
        </div>
      </section>

      <div className="cart-container">
        {/* لیست محصولات */}
        <section className="cart-products">
          <div className="cart-list-header">
            <h2>
              محصولات سبد خرید
              <span>{totalCount} آیتم</span>
            </h2>

            <button className="clear-cart" onClick={onClearCart}>
              <Trash2 size={16} />
              حذف همه
            </button>
          </div>

          {cart.length === 0 ? (
            <div className="empty-cart">
              <ShoppingBag size={55} />
              <h3>سبد خرید شما خالی است</h3>
              <p>هنوز محصولی به سبد خرید اضافه نکرده‌اید.</p>
              <Link to="/allProduct">
                مشاهده محصولات
                <ArrowLeft size={17} />
              </Link>
            </div>
          ) : (
            <div className="cart-items">
              {cart.map((item) => (
                <article className="cart-item" key={item.id}>
                  <div className="cart-product-image">
                    <img src={item.image} alt={item.title} />
                  </div>

                  <div className="cart-product-info">
                    <h3>{item.title}</h3>
                    <p>{item.category}</p>
                    <strong>{formatPrice(item.price)}</strong>
                  </div>

                  <div className="cart-item-actions">
                    <div className="quantity-control-cart">
                {item.count > 1 ? (
                  <button
                    type="button"
                    className="counter"
                    onClick={(e) => {
                      onDecrease(item);
                      e.stopPropagation();
                    }}
                  >
                    -
                  </button>
                ) : (
                  <button
                    className="counter"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(item);
                    }}
                  >
                    <Trash2 size={18} />
                  </button>
                )}

                      <span>{item.count}</span>

                      <button
                        onClick={() => onIncrease(item)}
                        aria-label="افزایش تعداد"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* خلاصه سفارش */}
        <aside className="cart-summary">
          <div className="coupon-box">
            <h3>
              <TicketPercent size={20} />
              کد تخفیف دارید؟
            </h3>

            <div className="coupon-input">
              <input
                type="text"
                placeholder="کد تخفیف را وارد کنید..."
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
              />

              <button onClick={handleCoupon}>اعمال</button>
            </div>

            {couponMessage && (
              <p className={discount ? "coupon-success" : "coupon-error"}>
                {couponMessage}
              </p>
            )}
          </div>

          <div className="summary-details">
            <div className="summary-row">
              <span>جمع کل محصولات</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>

            <div className="summary-row">
              <span>تخفیف</span>
              <strong className="discount-price">
                {discountAmount > 0
                  ? `-${formatPrice(discountAmount)}`
                  : formatPrice(0)}
                `
              </strong>
            </div>

            <div className="summary-row">
              <span>هزینه ارسال</span>
              <strong className="free-shipping">رایگان</strong>
            </div>

            <div className="summary-total">
              <span>
                <Wallet size={21} />
                مبلغ نهایی
              </span>
              <strong>{formatPrice(finalPrice)}</strong>
            </div>
          </div>

          <button
            className="checkout-button"
            disabled={cart.length === 0}
            onClick={() =>
              alert("صفحه پرداخت در مرحله بعدی پروژه ساخته می‌شود.")
            }
          >
            <ShoppingBag size={19} />
            ادامه فرایند خرید
            <ArrowLeft size={18} />
          </button>
        </aside>

<section className="wishlist-section">
  <div className="wishlist-header">
    <h2>علاقه‌مندی‌های من</h2>
    <span>{favoriteProducts.length} محصول</span>
  </div>

  {favoriteProducts.length === 0 ? (
    <p className="empty-wishlist">
      هنوز محصولی به علاقه‌مندی‌های خود اضافه نکرده‌اید.
    </p>
  ) : (
    <div className="wishlist-items">
      {favoriteProducts.map((item) => (
        <article className="wishlist-item" key={item.id}>
          <img src={item.image} alt={item.title} />

          <div className="wishlist-info">
            <h3>{item.title}</h3>
            <strong>{formatPrice(item.price)}</strong>
          </div>

          <button
            className="wishlist-remove"
            onClick={() => toggleFavorite(item)}
            aria-label="حذف از علاقه‌مندی‌ها"
          >
            <Heart color="red" fill="red" size={24}/>
          </button>
        </article>
      ))}
    </div>
  )}
</section>


      </div>
    </main>
  );
}
