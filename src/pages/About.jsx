import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpLeft,
  Gem,
  Heart,
  Layers3,
  Sparkles,
  MoveUpRight,
  ShoppingBag,
} from "lucide-react";
import "./About.css";
import accesory from "../assets/img/accesory.jpeg";
import style from "../assets/img/styyle.jpeg";
import style2 from "../assets/img/styles.jpeg";

const values = [
  {
    number: "01",
    icon: <Gem size={22} strokeWidth={1.6} />,
    title: "انتخاب با سلیقه",
    description:
      "در Dreams تنوع محصول فقط به تعداد محدود نمی‌شود؛ کنار هم قرار گرفتن انتخاب‌های متفاوت، بخشی از تجربه کشف کردن است.",
  },
  {
    number: "02",
    icon: <Heart size={22} strokeWidth={1.6} />,
    title: "توجه به تجربه خرید",
    description:
      "از دیدن جزئیات محصول تا پیدا کردن چیزی که دنبالش هستی، مسیر خرید باید ساده، روشن و خوشایند باشد.",
  },
  {
    number: "03",
    icon: <Layers3 size={22} strokeWidth={1.6} />,
    title: "ترکیب دنیای متفاوت",
    description:
      "پوشاک، اکسسوری و محصولات کاربردی می‌توانند در یک فضای منسجم کنار هم قرار بگیرند؛ درست مثل سلیقه‌های متفاوت آدم‌ها.",
  },
];
const collections = [
  {
    number: "01",
    title: "استایل روزمره",
    subtitle: "انتخاب‌هایی برای هر روز",
    image: style,
    className: "about-collection-tall",
  },
  {
    number: "02",
    title: "جزئیات کوچک",
    subtitle: "اکسسوری‌هایی با شخصیت",
    image: accesory,
    className: "",
  },
  {
    number: "03",
    title: "انتخاب‌های کاربردی",
    subtitle: "همراه لحظه‌های روزمره",
    image: style2,
    className: "",
  },
];

export function About(){
  return (
    <>
    <div className="about-page" dir="rtl">
      <main>
        <section className="about-hero">
          <div className="about-hero-image" aria-hidden="true" />
          <div className="about-hero-shade" aria-hidden="true" />

          <div className="about-hero-content">
            <span className="about-eyebrow about-eyebrow-light">
              <Sparkles size={14} /> دنیای Dreams
            </span>

            <p className="about-hero-kicker">
              A LITTLE MORE ABOUT US
            </p>

            <h1>
              انتخاب‌هایی برای
              <br />
              <span>لحظه‌های تو.</span>
            </h1>

            <p className="about-hero-description">
              Dreams فضایی برای کشف انتخاب‌های متنوع است؛ جایی که استایل،
              جزئیات و چیزهای کاربردی در کنار هم قرار می‌گیرند.
            </p>

            <Link to="/allProduct" className="about-light-button">
              کشف محصولات <ArrowLeft size={17} />
            </Link>
          </div>

          <div className="about-hero-side-note">
            DREAMS — YOUR EVERYDAY EDIT
          </div>

          <div className="about-hero-index">
            <span>01</span> / 04
          </div>
        </section>

        <section className="about-intro about-shell">
          <div className="about-intro-label">
            <span className="about-dot" />
            <span>داستان ما</span>
            <span className="about-label-line" />
          </div>

          <div className="about-intro-main">
            <p className="about-overline">MORE THAN A STORE</p>

            <h2>
              یک دنیا انتخاب،
              <br />
              <em>با یک نگاه متفاوت.</em>
            </h2>

            <div className="about-intro-bottom">
              <p>
                Dreams یک پروژه فروشگاهی با نگاهی ساده و امروزی به تجربه خرید
                آنلاین است. ایده ما ساخت فضایی است که پیدا کردن محصولات، دیدن
                جزئیات و گشت‌وگذار میان انتخاب‌ها، حس منظم و دلنشینی داشته باشد.
              </p><div
                className="about-stamp"
                aria-label="Dreams, discover your style"
              >
                <span>DISCOVER</span>
                <strong>D.</strong>
                <span>YOUR STYLE</span>
              </div>
            </div>
          </div>
        </section>

        <section className="about-world">
          <div className="about-shell">
            <div className="about-section-heading">
              <div>
                <p className="about-overline">A WORLD OF CHOICES</p>

                <h2>
                  از هر گوشه،
                  <br />
                  <em>چیزی برای کشف.</em>
                </h2>
              </div>

              <p>
                گاهی یک جزئیات کوچک، حال‌وهوای یک روز را عوض می‌کند. اینجا
                نگاهی به دنیای متنوع انتخاب‌هایی داریم که Dreams را شکل می‌دهند.
              </p>
            </div>

            <div className="about-collections">
              {collections.map((item) => (
                <article
                  className={`about-collection ${item.className}`}
                  key={item.number}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />

                  <div className="about-collection-overlay" />

                  <span className="about-collection-number">
                    {item.number}
                  </span>

                  <div className="about-collection-copy">
                    <span>{item.subtitle}</span>
                    <h3>{item.title}</h3>
                  </div>

                  <span className="about-collection-arrow">
                    <ArrowUpLeft size={19} />
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-values about-shell">
          <div className="about-values-heading">
            <span className="about-eyebrow">
              <Sparkles size={14} /> نگاه Dreams
            </span>

            <h2>
              چیزهایی که برایمان
              <br />
              <em>اهمیت دارند.</em>
            </h2>

            <p>
              پشت یک تجربه خوب، توجه به جزئیاتی قرار دارد که شاید در نگاه اول
              کوچک به نظر برسند.
            </p>
          </div>

          <div className="about-value-list">
            {values.map((value) => (
              <article className="about-value-card" key={value.number}>
                <span className="about-value-number">
                  {value.number}
                </span>

                <span className="about-value-icon">
                  {value.icon}
                </span>

                <div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>

                <MoveUpRight
                  className="about-value-arrow"
                  size={19}
                />
              </article>
            ))}
          </div>
        </section>

        <section className="about-manifesto">
          <div className="about-manifesto-orbit about-orbit-one" />
          <div className="about-manifesto-orbit about-orbit-two" />

          <div className="about-manifesto-inner">
            <span className="about-eyebrow about-eyebrow-light">
              <ShoppingBag size={14} /> THE DREAMS EXPERIENCE
            </span>

            <p>برای انتخاب‌های کوچک و بزرگ روزمره</p>

            <h2>
              دنیای خودت را
              <br />
              <em>با سلیقه خودت بساز.</em>
            </h2>

            <Link to="/allProduct" className="about-gold-button">
              رفتن به فروشگاه <ArrowLeft size={17} />
            </Link>
          </div>

          <span className="about-manifesto-mark">
            DREAMS<span>®</span>
          </span>
        </section>
      </main>

  
    </div>
    </>
  );
}

export default About;