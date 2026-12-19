import logo from "./assets/img/logo.png";
import { Link } from "react-router-dom";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartShopping,
  faBars,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { CircleUserRound } from "lucide-react";

export function Header({
  currentUser,
  onSearchChange,
  searchTerm,
  searchResults,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="main-header">
      <div className="header-wrapper container">
        {/* ردیف بالای هدر */}
        <div className="header-top">
          <button
            className="menu-button"
            onClick={() => setIsOpen(true)}
            aria-label="باز کردن منو"
          >
            <FontAwesomeIcon icon={faBars} />
          </button>

          <Link to="/" className="header-logo">
            <img src={logo} alt="Dremaz" />
          </Link>

          <div className="header-action">
            <Link to="/cart" className="cart-link">
              <FontAwesomeIcon className="shoppingIcon" icon={faCartShopping} />
            </Link>

            {currentUser ? (
              <Link to="/profile" className="sign-btn profile-link">
                <span>{currentUser.fullName}</span>
              </Link>
            ) : (
              <Link to="/entrance" className="sign-btn">
                <CircleUserRound className="user-Icon" />
              </Link>
            )}
          </div>
        </div>

        {/* قسمت جستجو */}
        <div className="header-search">
          <input
            type="search"
            placeholder="جستجوی محصولات..."
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
          />

          {searchTerm.trim() && (
            <div className="search-results">
              {searchResults.length > 0 ? (
                searchResults.map((item) => (
                  <Link
                    to={`/product/${item.id}`}
                    key={item.id}
                    className="search-result-item"
                    onClick={() => onSearchChange("")}
                  >
                    <img src={item.image} alt={item.title} />
                    <span>{item.title}</span>
                    <span>${item.price}</span>
                  </Link>
                ))
              ) : (
                <p>محصولی پیدا نشد!</p>
              )}
            </div>
          )}
        </div>

        {/* منوی دسکتاپ */}
        <nav className="desktop-nav">
          <Link to="/">خانه</Link>
          <Link to="/allProduct">محصولات</Link>
          <Link to="/about">درباره ما</Link>
          <Link to="/contact">تماس با ما</Link>
        </nav>

        {/* لایه تاریک پشت منو */}
        {isOpen && <div className="menu-overlay" onClick={closeMenu} />}

        <nav className={`mobile-nav ${isOpen ? "nav-open" : ""}`}>
          <div className="mobile-nav-header">
            <span>DREAMS</span>

            <button
              className="close-btn"
              onClick={closeMenu}
              aria-label="بستن منو"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>

          <div className="mobile-nav-links">
            <Link to="/" onClick={closeMenu}>
              خانه
            </Link>
            <Link to="/allProduct" onClick={closeMenu}>
              محصولات
            </Link>
            <Link to="/about" onClick={closeMenu}>
              درباره ما
            </Link>
            <Link to="/contact" onClick={closeMenu}>
              تماس با ما
            </Link>
          </div>

          <div className="mobile-nav-footer">
            <span>به دنیای دریمز خوش آمدید</span>
          </div>
        </nav>
      </div>
    </header>
  );
}
