import {
  Camera,
  Send,
  Link as LinkIcon,
  ArrowUp,
  Sparkles,
  ChevronLeft,
} from "lucide-react";
import {Link} from "react-router-dom"
import "./Footer.css";

/* Artwork */
function FooterArtwork() {
  return (
    <svg
      className="footer-artwork"
      viewBox="0 0 430 390"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="chrome" x1="30" y1="20" x2="370" y2="330">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".18" stopColor="#8193b2" />
          <stop offset=".34" stopColor="#182c4d" />
          <stop offset=".48" stopColor="#f4e7d3" />
          <stop offset=".62" stopColor="#405575" />
          <stop offset=".78" stopColor="#e9e3db" />
          <stop offset="1" stopColor="#142744" />
        </linearGradient>

        <linearGradient id="bagGradient" x1="240" y1="180" x2="390" y2="360">
          <stop offset="0" stopColor="#334969" />
          <stop offset=".45" stopColor="#07152d" />
          <stop offset="1" stopColor="#263b5b" />
        </linearGradient>

        <linearGradient id="bagSide" x1="225" y1="220" x2="300" y2="350">
          <stop stopColor="#50627d" />
          <stop offset="1" stopColor="#071329" />
        </linearGradient>

        <filter id="artShadow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      {/* Chrome ribbon shadow */}
      <path
        d="M430 5 C380 45 345 20 330 75 C315 130 365 143 337 188 C315 226 250 208 235 260 C222 310 280 326 310 298"
        stroke="#050d1c"
        strokeWidth="48"
        opacity=".5"
        filter="url(#artShadow)"
      />

      {/* Chrome ribbon */}
      <path
        d="M430 -5 C385 45 355 24 338 77 C321 129 370 148 338 193 C308 237 255 205 237 259 C218 313 281 333 313 297"
        stroke="url(#chrome)"
        strokeWidth="36"
        strokeLinecap="round"
      />

      <path
        d="M430 -5 C385 45 355 24 338 77 C321 129 370 148 338 193 C308 237 255 205 237 259 C218 313 281 333 313 297"
        stroke="#ffffff"
        strokeWidth="2"
        opacity=".7"
        strokeLinecap="round"
      />

      {/* Bag handles */}
      <path
        d="M285 226 C282 183 300 169 320 198 C339 166 362 182 359 226"
        stroke="#bca47d"
        strokeWidth="5"
        fill="none"
      />

      <path
        d="M293 224 C294 195 303 188 319 211 C336 188 350 194 352 224"
        stroke="#e0c89d"
        strokeWidth="2"
        fill="none"
      />

      {/* Shopping bag */}
      <path
        d="M267 220 L365 220 L402 344 Q404 353 394 354 L249 354 Q240 353 244 343 Z"
        fill="url(#bagGradient)"
      />

      <path
        d="M267 220 L244 343 Q240 353 249 354 L281 354 L299 220 Z"
        fill="url(#bagSide)"
      />

      <path
        d="M267 220 L365 220 L402 344"
        stroke="#72829b"
        strokeWidth="1.5"
        opacity=".6"
      />

      <path
        d="M281 354 L299 220"
        stroke="#a9b5c5"
        strokeWidth="1"
        opacity=".4"
      />

      {/* Bag logo */}
      <text
        x="327"
        y="310"
        fill="#d6bd91"
        fontSize="48"
        fontFamily="Georgia, serif"
        textAnchor="middle"
      >
        D
      </text>

      <path
        d="M278 231 L291 344"
        stroke="#ffffff"
        strokeWidth="1"
        opacity=".2"
      />
    </svg>
  );
}

/* Footer background */
function FooterBackground() {
  return (
    <svg
      className="footer-wave"
      viewBox="0 0 1440 520"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="footerNavy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#101f3c" />
          <stop offset=".48" stopColor="#07152d" />
          <stop offset="1" stopColor="#142644" />
        </linearGradient>
        <linearGradient id="footerGold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9b805b" />
          <stop offset=".5" stopColor="#f0d7a9" />
          <stop offset="1" stopColor="#9b805b" />
        </linearGradient>
      </defs>

      {/* Desktop background */}
      <path
        className="footer-desktop-shape"
        d="
          M0 105
          C150 5 270 42 430 85
          C610 135 750 90 910 105
          C1100 130 1230 5 1440 55
          L1440 435
          C1300 495 1170 420 1010 435
          C820 465 690 405 500 438
          C300 475 140 390 0 445
          Z
        "
        fill="url(#footerNavy)"
      />

      {/* Tablet and mobile background */}
      <path
        className="footer-mobile-shape"
        d="
          M0 105
          C150 5 270 42 430 85
          C610 135 750 90 910 105
          C1100 130 1230 5 1440 55
          L1440 520
          L0 520
          Z
        "
        fill="url(#footerNavy)"
      />

      {/* Top gold border */}
      <path
        d="
          M0 105
          C150 5 270 42 430 85
          C610 135 750 90 910 105
          C1100 130 1230 5 1440 55
        "
        stroke="url(#footerGold)"
        strokeWidth="1.5"
        fill="none"
        opacity=".85"
      />

      {/* Desktop bottom gold border */}
      <path
        className="footer-desktop-shape"
        d="
          M0 445
          C140 390 300 475 500 438
          C690 405 820 465 1010 435
          C1170 420 1300 495 1440 435
        "
        stroke="url(#footerGold)"
        strokeWidth="1.3"
        fill="none"
        opacity=".65"
      />

      {/* Decorative line */}
      <path
        d="M0 260 C80 185 125 205 155 280"
        stroke="#c6a36a"
        strokeWidth="1"
        opacity=".45"
        fill="none"
        className="footer-desktop-shape"
      />
    </svg>
  );
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="dremaz-footer">
      <FooterBackground />

      {/* Decorative stars */}
      <span className="footer-star star-one">✧</span>
      <span className="footer-star star-two">✦</span>

      <div className="footer-main">
        {/* Brand */}
        <div className="footer-brand">
          <h2>
            Dreams<span>.</span>
          </h2>

          <div className="footer-brand-line">
            <span></span>
            STYLE BEYOND TIME
            <span></span>
          </div>

          <p>استایل تو، امضای توست.</p>

          <div className="footer-socials">
            <a href="#" aria-label="Instagram">
              <Camera size={19} />
            </a>

            <a href="#" aria-label="Telegram">
              <Send size={19} />
            </a>

            <a href="#" aria-label="Website">
              <LinkIcon size={18} />
            </a>
          </div>
        </div>
        <div className="footer-column">
          <h3>
            دسترسی سریع
            <Sparkles size={14} />
          </h3>

          <Link to="/">
            صفحه اصلی <ChevronLeft size={13} />
          </Link>

          <Link to="/allProduct">
            همه محصولات <ChevronLeft size={13} />
          </Link>

          <Link to="/allProduct">
            دسته‌بندی‌ها <ChevronLeft size={13} />
          </Link>

          <Link to="/about">
            درباره ما <ChevronLeft size={13} />
          </Link>
        </div>

        <div className="footer-column">
          <h3>
            راهنمای مشتریان
            <Sparkles size={14} />
          </h3>

          <Link to="#faq">
            سوالات متداول <ChevronLeft size={13} />
          </Link>

          <Link to="/contact">
            تماس با ما <ChevronLeft size={13} />
          </Link>

          <Link>
            پیگیری سفارش <ChevronLeft size={13} />
          </Link>

          <Link>
            شرایط بازگشت <ChevronLeft size={13} />
          </Link>
        </div>
        {/* Artwork */}
        <div className="footer-art-container">
          <FooterArtwork />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <p>© 2026 Dreams. تمامی حقوق محفوظ است.</p>

        <div className="footer-bottom-center">
          <span></span>

          <button
            onClick={scrollToTop}
            aria-label="بازگشت به بالا"
            type="button"
          >
            <ArrowUp size={23} />
          </button>

          <span></span>
        </div>

        <div className="footer-signature">
          DESIGNED WITH STYLE <span>✦</span>
        </div>
      </div>
    </footer>
  );
}
