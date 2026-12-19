import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { Heart } from "lucide-react";
import {
  LayoutGrid,
  Laptop,
  Gem,
  Shirt,
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
} from "lucide-react";
import "./allproduct.css";

function ProductCart({
  product,
  onAdd,
  onRemove,
  cart,
  favProduct,
  toggleFavorite,
}) {
  const count = cart.find((item) => item.id === product.id)?.count || 0;
  const navigate = useNavigate();
  const isFavorite = favProduct.includes(product.id);
  return (
    <>
      <div
        className="product-control"
        onClick={() => navigate(`/product/${product.id}`)}
        style={{ cursor: "pointer" }}
      >
        <div className="product-image">
          <button
            className="likeIcon"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(product);
            }}
          >
            {isFavorite ? (
              <Heart color="red" fill="red" size={24} />
            ) : (
              <Heart color="gray" size={24} />
            )}
          </button>

          <img src={product.image} alt={product.title} />
        </div>

        <div className="product-heading">
          <h2
            className={`product-title ${
              product.title.length > 30 ? "long-title" : "short-title"
            }`}
            title={product.title}
          >
            {product.title}
          </h2>

          <span className="title-line"></span>
        </div>

        <div className="design-control">
          <div className="quantity-control">
            {count === 0 ? (
              <button
                className="btn-product"
                onClick={(e) => {
                  e.stopPropagation();
                  onAdd(product);
                }}
              >
                افزودن
              </button>
            ) : (
              <div className="btn-control-all">
                {count > 1 ? (
                  <button
                    type="button"
                    className="counter"
                    onClick={(e) => {
                      onRemove(product);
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
                      onRemove(product);
                    }}
                  >
                    <FontAwesomeIcon icon={faTrash} className="TrashIcon" />
                  </button>
                )}

                <div className="countButton">{count}</div>

                <button
                  type="button"
                  className="counter"
                  onClick={(e) => {
                    onAdd(product);
                    e.stopPropagation();
                  }}
                >
                  +
                </button>
              </div>
            )}
          </div>
          <div>{product.price}</div>
        </div>
      </div>
    </>
  );
}
function AllProduct({
  product,
  onAdd,
  onRemove,
  cart,
  favProduct,
  toggleFavorite,
  loading = false,
}) {
  const [SearchParams] = useSearchParams();
  const categoryFromUrl = SearchParams.get("category");
  const [selectedCategory, setselectedCategory] = useState(
    categoryFromUrl || "All",
  );
  const [sortedprice, setsortedprice] = useState("");
  const fillterdProduct =
    selectedCategory === "All"
      ? product
      : product.filter((products) => products.category === selectedCategory);
  const SortedPrice =
    sortedprice === "Expensive"
      ? [...fillterdProduct].sort((a, b) => b.price - a.price)
      : sortedprice === "Cheap"
        ? [...fillterdProduct].sort((a, b) => a.price - b.price)
        : fillterdProduct;
  return (
    <>
      <div className="sort-part">
        <div className="sort-text">
          <h2>همه محصولات</h2>
        </div>
        <div className="category-sort">
          <button onClick={() => setselectedCategory("All")}>
            <LayoutGrid size={25} />
            <span>همه</span>
          </button>
          <button onClick={() => setselectedCategory("پوشاک مردانه")}>
            <Shirt size={25} />
            <span>مردانه </span>
          </button>
          <button onClick={() => setselectedCategory("پوشاک زنانه")}>
            <Shirt size={25} />
            <span> زنانه</span>
          </button>
          <button onClick={() => setselectedCategory("زیورآلات")}>
            <Gem size={25} />
            <span>جواهرات</span>
          </button>
          <button onClick={() => setselectedCategory("لوازم الکترونیکی")}>
            <Laptop size={25} />
            <span>الکترونیک</span>
          </button>
        </div>
        <div className="price-sort">
          <button onClick={() => setsortedprice("Expensive")}>
            <ArrowUpNarrowWide size={25} />
            <span>گرانترین</span>
          </button>
          <button onClick={() => setsortedprice("Cheap")}>
            <ArrowDownWideNarrow size={25} />
            <span>ارزانترین</span>
          </button>
        </div>
      </div>

      <div className="products-container">
        {loading
          ? Array.from({ length: 8 }).map((_, index) => (
              <div
                className="product-control all-product-skeleton"
                key={`skeleton-${index}`}
                aria-hidden="true"
              >
                <div className="product-image">
                  <div className="skeleton-shape all-product-skeleton-image" />
                </div>
                <div className="product-heading">
                  <div className="skeleton-shape all-product-skeleton-title" />
                  <span className="title-line" />
                </div>
                <div className="design-control">
                  <div className="skeleton-shape all-product-skeleton-button" />
                  <div className="skeleton-shape all-product-skeleton-price" />
                </div>
              </div>
            ))
          : SortedPrice.map((item) => (
              <ProductCart
                product={item}
                onAdd={onAdd}
                cart={cart}
                onRemove={onRemove}
                key={item.id}
                toggleFavorite={toggleFavorite}
                favProduct={favProduct}
              />
            ))}
      </div>
    </>
  );
}
export default AllProduct;
