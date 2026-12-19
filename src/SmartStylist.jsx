import { useEffect, useState } from "react";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Check,
  RotateCcw,
} from "lucide-react";

import "./SmartStylist.css";

import minimalImage from "./assets/img/sport.jpeg";
import classicImage from "./assets/img/sport.jpeg";
import casualImage from "./assets/img/sport.jpeg";
import sportyImage from "./assets/img/sport.jpeg";
import oldMoneyImage from "./assets/img/sport.jpeg";
import streetStyleImage from "./assets/img/sport.jpeg";

const styles = [
  { id: "minimal", title: "مینیمال", image: minimalImage },
  { id: "classic", title: "کلاسیک", image: classicImage },
  { id: "casual", title: "کژوال", image: casualImage },
  { id: "sporty", title: "اسپرت", image: sportyImage },
  { id: "oldMoney", title: "اولد مانی", image: oldMoneyImage },
  { id: "street", title: "استریت استایل", image: streetStyleImage },
];

const occasions = [
  "روزمره",
  "مهمانی",
  "محیط کار",
  "قرار عاشقانه",
  "رسمی",
  "ورزشی",
];

const colors = [
  { name: "سرمه‌ای", value: "#17264D" },
  { name: "آبی روشن", value: "#AFCBF0" },
  { name: "سفید", value: "#FFFFFF" },
  { name: "مشکی", value: "#171717" },
  { name: "بژ", value: "#D8C3A5" },
  { name: "طوسی", value: "#9299A5" },
  { name: "قهوه‌ای", value: "#795548" },
  { name: "صورتی", value: "#E8BFC9" },
];

const MAX_PHOTO_SIZE = 400 * 1024;
const ALLOWED_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

const toPersianNumber = (value) =>
  String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

function SmartStylist() {
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState("withoutPhoto");
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [occasion, setOccasion] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("");
  const [selectedColors, setSelectedColors] = useState([]);
  const [finished, setFinished] = useState(false);

  // هر بار پیش‌نمایش عوض شود، آدرس قبلی آزاد می‌شود؛ هنگام خروج هم پاک می‌شود.
  useEffect(() => {
    return () => {
      if (photoPreview) URL.revokeObjectURL(photoPreview);
    };
  }, [photoPreview]);

  const handlePhoto = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setPhotoError("");

    if (!ALLOWED_PHOTO_TYPES.includes(file.type)) {
      setPhotoError("فرمت عکس باید JPG، PNG یا WEBP باشد.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_PHOTO_SIZE) {
      setPhotoError("حجم عکس نباید بیشتر از ۴۰۰ کیلوبایت باشد.");
      event.target.value = "";
      return;
    }

    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const toggleColor = (color) => {
    setSelectedColors((previousColors) =>
      previousColors.includes(color)
        ? previousColors.filter((item) => item !== color)
        : [...previousColors, color],
    );
  };

  const nextStep = () => {
    if (!canContinue) return;

    if (step < 3) {
      setStep((currentStep) => currentStep + 1);
    } else {
      setFinished(true);
    }
  };

  const previousStep = () => {
    if (finished) {
      setFinished(false);
      return;
    }

    if (step > 0) setStep((currentStep) => currentStep - 1);
  };

  const resetForm = () => {
    setStep(0);
    setMode("withoutPhoto");
    setPhotoFile(null);
    setPhotoPreview("");
    setPhotoError("");
    setOccasion("");
    setSelectedStyle("");
    setSelectedColors([]);
    setFinished(false);
  };

  const canContinue =
    step === 0
      ? mode === "withoutPhoto" || Boolean(photoFile)
      : step === 1
        ? Boolean(occasion)
        : step === 2
          ? Boolean(selectedStyle)
          : selectedColors.length > 0;

  const selectedStyleTitle =
    styles.find((item) => item.id === selectedStyle)?.title ?? "";
  return (
    <section className="smart-stylist" dir="rtl">
      {/* معرفی استایلیست */}
      <div className="stylist-intro">
        <div className="stylist-intro-content">
          <span className="stylist-eyebrow">
            <Sparkles size={15} />
            DREMAZ SMART STYLIST
          </span>

          <h2>
            استایل بعدی تو،
            <br />
            همین‌جا ساخته می‌شه.
          </h2>

          <p>
            سلیقه‌ات رو بهمون بگو تا برای موقعیت‌های مختلف، استایلی متناسب با
            شخصیتت پیدا کنیم.
          </p>

          <div className="stylist-intro-features">
            <span>انتخاب سلیقه شخصی</span>
            <span>ترکیب رنگ دلخواه</span>
            <span>پیشنهاد استایل</span>
          </div>
        </div>

        <div className="stylist-intro-decoration">
          <div className="intro-circle">
            <Sparkles size={42} strokeWidth={1.2} />
          </div>
          <span>YOUR STYLE, YOUR STORY</span>
        </div>
      </div>

      <div className="stylist-form">
        <div className="stylist-form-heading">
          <div>
            <span className="stylist-small-label">PERSONAL STYLE FINDER</span>
            <h3>استایل خودت رو پیدا کن</h3>
          </div>

          <span className="stylist-step-number">
            {finished ? "✓" : `${toPersianNumber(step + 1)} / ۰۴`}
          </span>
        </div>

        {!finished && (
          <>
            <div className="stylist-progress">
              <span
                style={{
                  width: `${((step + 1) / 4) * 100}%`,
                }}
              />
            </div>

            {step === 0 && (
              <div className="stylist-step">
                <div className="section-heading">
                  <h4>از کجا شروع کنیم؟</h4>
                  <p>می‌تونی عکست رو اضافه کنی یا بدون عکس ادامه بدی.</p>
                </div>

                <div className="stylist-mode">
                  <button
                    type="button"
                    className={`mode-card ${
                      mode === "withPhoto" ? "selected" : ""
                    }`}
                    onClick={() => setMode("withPhoto")}
                  >
                    <Camera size={24} />
                    <strong>با عکس خودم</strong>
                    <span>برای انتخاب استایل با تصویر</span>
                    {mode === "withPhoto" && <Check size={18} />}
                  </button>

                  <button
                    type="button"
                    className={`mode-card ${
                      mode === "withoutPhoto" ? "selected" : ""
                    }`}
                    onClick={() => setMode("withoutPhoto")}
                  >
                    <Sparkles size={24} />
                    <strong>بدون عکس</strong>
                    <span>فقط بر اساس سلیقه من</span>
                    {mode === "withoutPhoto" && <Check size={18} />}
                  </button>
                </div>

                {mode === "withPhoto" && (
                  <div className="photo-upload-wrapper">
                    <label className="photo-upload">
                      {photoPreview ? (
                        <img
                          src={photoPreview}
                          alt="پیش‌نمایش تصویر انتخاب‌شده"
                        />
                      ) : (
                        <>
                          <Camera size={28} />
                          <strong>انتخاب تصویر</strong>
                          <span>یک عکس از دستگاهت انتخاب کن</span>
                        </>
                      )}

                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handlePhoto}
                      />
                    </label>
                    {photoError && (
                      <p className="photo-error" role="alert">
                        {photoError}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* مرحله دوم */}
            {step === 1 && (
              <div className="stylist-step">
                <div className="section-heading">
                  <h4>برای چه موقعیتی استایل می‌خوای؟</h4>
                  <p>موقعیتی که می‌خوای براش لباس انتخاب کنی مشخص کن.</p>
                </div>

                <div className="choice-grid">
                  {occasions.map((item) => (
                    <button
                      type="button"
                      key={item}
                      className={`choice-card ${
                        occasion === item ? "selected" : ""
                      }`}
                      onClick={() => setOccasion(item)}
                    >
                      {item}
                      {occasion === item && <Check size={17} />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* مرحله سوم */}
            {step === 2 && (
              <div className="stylist-step">
                <div className="section-heading">
                  <h4>کدوم سبک بیشتر شبیه توئه؟</h4>
                  <p>سبکی رو انتخاب کن که بیشتر با شخصیتت هماهنگه.</p>
                </div>

                <div className="style-grid">
                  {styles.map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      className={`style-card ${
                        selectedStyle === item.id ? "selected" : ""
                      }`}
                      onClick={() => setSelectedStyle(item.id)}
                    >
                      <img src={item.image} alt={item.title} />

                      <span className="style-card-title">{item.title}</span>

                      {selectedStyle === item.id && (
                        <span className="style-check">
                          <Check size={16} />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* مرحله چهارم */}
            {step === 3 && (
              <div className="stylist-step">
                <div className="section-heading">
                  <h4>چه رنگ‌هایی رو دوست داری؟</h4>
                  <p>می‌تونی چند رنگ رو هم‌زمان انتخاب کنی.</p>
                </div>

                <div className="color-options">
                  {colors.map((color) => {
                    const isSelected = selectedColors.includes(color.name);

                    return (
                      <button
                        type="button"
                        key={color.name}
                        className={`color-option ${
                          isSelected ? "selected" : ""
                        }`}
                        onClick={() => toggleColor(color.name)}
                        aria-pressed={isSelected}
                      >
                        <span
                          className="color-circle"
                          style={{ backgroundColor: color.value }}
                        >
                          {isSelected && (
                            <Check
                              size={15}
                              color={color.name === "سفید" ? "#17264D" : "#fff"}
                            />
                          )}
                        </span>
                        <span>{color.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            <div className="stylist-actions">
              <button
                type="button"
                className="stylist-back"
                onClick={previousStep}
                disabled={step === 0}
              >
                <ChevronRight size={18} />
                مرحله قبل
              </button>

              <button
                type="button"
                className="stylist-next"
                onClick={nextStep}
                disabled={!canContinue}
              >
                {step === 3 ? "ثبت انتخاب‌ها" : "مرحله بعد"}
                <ChevronLeft size={18} />
              </button>
            </div>
          </>
        )}

        {finished && (
          <div className="stylist-result">
            <div className="result-icon">
              <Check size={30} />
            </div>

            <h4>انتخاب‌هات آماده‌ست!</h4>
            <p>
              سبک {selectedStyleTitle} برای موقعیت {occasion} با رنگ‌های{" "}
              {selectedColors.join("، ")} انتخاب شد.
            </p>

            <span className="result-note">
              این مرحله فعلاً انتخاب‌های تو رو ثبت می‌کنه؛ برای ساخت پیشنهاد
              واقعی استایل، باید سرویس هوشمند به سایت متصل بشه.
            </span>

            <button type="button" className="stylist-next" onClick={resetForm}>
              <RotateCcw size={17} />
              شروع دوباره
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default SmartStylist;
