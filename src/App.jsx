import { Header } from "./Header.jsx";
import { Categories } from "./categories.jsx";
import About from "./pages/About.jsx";
import { Contact } from "./pages/Contact.jsx";
import { lazy, Suspense } from "react";
const OfferProduct = lazy(() =>
  import("./offerProduct.jsx").then((module) => ({
    default: module.OfferProduct,
  })),
);
const Carousel = lazy(() =>
  import("./carousel.jsx").then((module) => ({ default: module.Carousel })),
);
const Entrance = lazy(() =>
  import("./pages/entrance.jsx").then((module) => ({
    default: module.Entrance,
  })),
);
const Profile = lazy(() =>
  import("./pages/profile.jsx").then((module) => ({ default: module.Profile })),
);
const Cart = lazy(() =>
  import("./pages/Cart.jsx").then((module) => ({ default: module.Cart })),
);
const SpecialProducts = lazy(() => import("./SpecialProducts.jsx"));
const SmartStylist = lazy(() => import("./SmartStylist.jsx"));
import TrustBar from "./trustBar.jsx";
const AllProduct = lazy(() => import("./pages/allproduct.jsx"));
const ProductDetails = lazy(() => import("./pages/ProductDetails.jsx"));
const CustomerReviews = lazy(() =>
  import("./CustomerReviews.jsx").then((module) => ({
    default: module.CustomerReviews,
  })),
);
import { Footer } from "./Footer.jsx";
import { translateProduct } from "./productTranslations.jsx";
const FAQ = lazy(() =>
  import("./FAQ.jsx").then((module) => ({ default: module.FAQ })),
);
import "./App.css";
import { WifiOff, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
function ProductStatus({ error, onRetry, className = "" }) {
  if (!error) return null;

  return (
    <div className={className}>
      <div className="api-error" role="alert">
        <WifiOff size={36} />
        <p>ارتباط با سرور برقرار نشد؛ لطفاً اتصال اینترنت خود را بررسی کنید.</p>
        <button type="button" onClick={onRetry}>
          تلاش مجدد <RefreshCw size={14} />
        </button>
      </div>
    </div>
  );
}

function App() {
  const [product, setProduct] = useState([]);
  const [loading, setloading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("currentUser")) || null;
    } catch {
      return null;
    }
  });
  const [cart, setCart] = useState(() => {
    if (!currentUser?.phone) return [];

    try {
      return (
        JSON.parse(localStorage.getItem(`cart_${currentUser.phone}`)) || []
      );
    } catch {
      return [];
    }
  });
  const [favProduct, setfavProduct] = useState(() => {
    const key = currentUser?.phone
      ? `favProduct_${currentUser.phone}`
      : "guestFavorites";

    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
      return [];
    }
  });
  const [searchTerm, setsearchTerm] = useState("");
  const searchResults = searchTerm.trim()
    ? product.filter((item) =>
        `${item.title} ${item.category}`
          .toLowerCase()
          .includes(searchTerm.trim().toLowerCase()),
      )
    : [];

  useEffect(() => {
    getProduct();
  }, []);

  async function getProduct() {
    setloading(true);
    setError(null);

    try {
      const response = await fetch("https://fakestoreapi.com/products");

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }
      const data = await response.json();
      const translatedData = data.map(translateProduct);
      setProduct(translatedData);
    } catch (error) {
      console.log("API Error:", error);
      setError(error.message);
    } finally {
      setloading(false);
    }
  }
  useEffect(() => {
    if (!currentUser?.phone) return;
    localStorage.setItem(`cart_${currentUser.phone}`, JSON.stringify(cart));
  }, [cart, currentUser]);

  useEffect(() => {
    const key = currentUser?.phone
      ? `favProduct_${currentUser.phone}`
      : "guestFavorites";

    localStorage.setItem(key, JSON.stringify(favProduct));
  }, [favProduct, currentUser]);

  function toggleFavorite(product) {
    favProduct.includes(product.id)
      ? setfavProduct((prev) => prev.filter((id) => product.id !== id))
      : setfavProduct((prev) => [...prev, product.id]);
  }

  function handleLogin(user) {
    localStorage.setItem("currentUser", JSON.stringify(user));

    // علاقه‌مندی‌های مهمان
    const guestFavorites = JSON.parse(
      localStorage.getItem("guestFavorites") || "[]",
    );

    // علاقه‌مندی‌های قبلی همین حساب
    const savedFavorites = JSON.parse(
      localStorage.getItem(`favProduct_${user.phone}`) || "[]",
    );

    // ادغام دو لیست و حذف موارد تکراری
    const mergedFavorites = [
      ...new Set([...savedFavorites, ...guestFavorites]),
    ];

    setfavProduct(mergedFavorites);

    localStorage.setItem(
      `favProduct_${user.phone}`,
      JSON.stringify(mergedFavorites),
    );

    localStorage.removeItem("guestFavorites");

    // سبد خرید همین حساب
    const savedCart = localStorage.getItem(`cart_${user.phone}`);

    let userCart;
    try {
      userCart = savedCart ? JSON.parse(savedCart) : [];
    } catch {
      userCart = [];
    }

    setCart(userCart);
    setCurrentUser(user);
  }

  function handleLogout() {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    setfavProduct([]);
    setCart([]);
  }

  function handleAddToCart(product) {
    if (!currentUser) {
      const confirmLogin = window.confirm(
        "برای افزودن لطفا وارد حساب کاربری خود شوید",
      );
      if (!confirmLogin) {
        return false;
      }
      navigate("/entrance");
      return false;
    }
    Addtocart(product);
    return true;
  }

  // افزودن محصول به سبد خرید

  function Addtocart(product) {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id);

      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, count: item.count + 1 } : item,
        );
      }

      return [...prevCart, { ...product, count: 1 }];
    });
  }

  // کم کردن تعداد محصول از سبد خرید
  function RemoveFromCart(product) {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id);

      if (!existingProduct) return prevCart;

      if (existingProduct.count > 1) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, count: item.count - 1 } : item,
        );
      }

      return prevCart.filter((item) => item.id !== product.id);
    });
  }

  function DeleteFromCart(product) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== product.id));
  }

  function ClearCart() {
    setCart([]);
  }

  return (
    <Routes>
      <Route
        path="/product/:id"
        element={
          <ProductDetails
            product={product}
            onAdd={handleAddToCart}
            cart={cart}
            onRemove={RemoveFromCart}
          />
        }
      />
      <Route
        path="/"
        element={
          <>
            <Header
              currentUser={currentUser}
              searchTerm={searchTerm}
              onSearchChange={setsearchTerm}
              searchResults={searchResults}
            />

            <Carousel />
            <Categories />

            <ProductStatus
              error={error}
              onRetry={getProduct}
              className="offer-product-status"
            />

            <Suspense fallback={null}>
              <SpecialProducts
                products={product}
                loading={loading}
                error={error}
                toggleFavorite={toggleFavorite}
                favProduct={favProduct}
                discounts={{
                  1: { oldPrice: 150, percent: 20 },
                  2: { oldPrice: 200, percent: 15 },
                  3: { oldPrice: 200, percent: 15 },
                  4: { oldPrice: 150, percent: 20 },
                }}
              />
            </Suspense>

            <TrustBar />

            <Suspense fallback={null}>
              <OfferProduct
                product={product}
                loading={loading}
                error={error}
                toggleFavorite={toggleFavorite}
                favProduct={favProduct}
              />
            </Suspense>

            <SmartStylist />
            <CustomerReviews />
            <FAQ />
            <Footer />
          </>
        }
      />
      <Route
        path="/about"
        element={
          <>
            <Header
              currentUser={currentUser}
              searchTerm={searchTerm}
              onSearchChange={setsearchTerm}
              searchResults={searchResults}
            />
            <About />
            <Footer />
          </>
        }
      />

      <Route path="/contact" element={<Contact />} />

      <Route
        path="/allProduct"
        element={
          <>
            <Header
              currentUser={currentUser}
              searchTerm={searchTerm}
              onSearchChange={setsearchTerm}
              searchResults={searchResults}
            />
            {error && (
              <ProductStatus
                error={error}
                loading={false}
                onRetry={getProduct}
                className="all-product-status p"
              />
            )}

            {!error && (
              <AllProduct
                product={product}
                cart={cart}
                onAdd={handleAddToCart}
                onRemove={RemoveFromCart}
                searchTerm={searchTerm}
                toggleFavorite={toggleFavorite}
                favProduct={favProduct}
                loading={loading}
              />
            )}
          </>
        }
      />

      <Route
        path="/entrance"
        element={<Entrance currentUser={currentUser} onLogin={handleLogin} />}
      />

      <Route
        path="/profile"
        element={
          <>
            <div className="profile-layout">
              <Header
                currentUser={currentUser}
                searchTerm={searchTerm}
                onSearchChange={setsearchTerm}
              />
              <Profile currentUser={currentUser} onLogout={handleLogout} />
            </div>
          </>
        }
      />

      <Route
        path="/cart"
        element={
          <>
            <Header
              currentUser={currentUser}
              searchTerm={searchTerm}
              onSearchChange={setsearchTerm}
              searchResults={searchResults}
            />
            <Cart
              cart={cart}
              onIncrease={Addtocart}
              onDecrease={RemoveFromCart}
              onDelete={DeleteFromCart}
              onClearCart={ClearCart}
              favProduct={favProduct}
              product={product}
              toggleFavorite={toggleFavorite}
            />
          </>
        }
      />
    </Routes>
  );
}

export default App;
