import "./entrance.css";
import { useState } from "react";
import {Navigate , useNavigate} from "react-router-dom";

// کد ثابت صرفاً برای تست پروژه است
const DEMO_CODE = "1234";

// خواندن امن اطلاعات کاربران از Local Storage
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem("storeUsers")) || [];
  } catch {
    return [];
  }
}

// // خواندن کاربر فعلی از Local Storage
// function getCurrentUser() {
//   try {
//     return JSON.parse(localStorage.getItem("currentUser")) || null;
//   } catch {
//     return null;
//   }
// }

export function Entrance({currentUser,onLogin}) {
  const [isLogin, setIsLogin] = useState(true);
  const [step, setStep] = useState("form");
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [pendingUser, setPendingUser] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // تغییر بین ورود و ثبت‌نام
  function changeMode(loginMode) {
    setIsLogin(loginMode);
    setStep("form");
    setFullName("");
    setPhone("");
    setEmail("");
    setCode("");
    setPendingUser(null);
    setError("");
    setMessage("");
  }

  // بررسی اطلاعات و رفتن به مرحله دریافت کد
  function handleSendCode(e) {
    e.preventDefault();

    setError("");
    setMessage("");

    // اعتبارسنجی شماره موبایل
    const phoneRegex = /^09\d{9}$/;

    if (!phoneRegex.test(phone)) {
      setError("شماره موبایل باید ۱۱ رقم و با 09 شروع شود.");
      return;
    }

    const users = getUsers();

    if (isLogin) {
      // ورود: شماره باید قبلاً ثبت شده باشد
      const existingUser = users.find(
        (user) => user.phone === phone
      );

      if (!existingUser) {
        setError("این شماره ثبت‌نام نشده است. ابتدا حساب بساز.");
        return;
      }

      setPendingUser(existingUser);
    } else {
      // ثبت‌نام: نام و نام خانوادگی اجباری
      if (fullName.trim().length < 3) {
        setError("لطفاً نام و نام خانوادگی خود را وارد کن.");
        return;
      }

      // اعتبارسنجی ایمیل
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email.trim())) {
        setError("لطفاً یک ایمیل معتبر وارد کن.");
        return;
      }

      // جلوگیری از ثبت‌نام مجدد با شماره تکراری
      const phoneExists = users.some(
        (user) => user.phone === phone
      );

      if (phoneExists) {
        setError("این شماره قبلاً ثبت‌نام کرده است. وارد حساب شو.");
        return;
      }

      // اطلاعات فعلاً ذخیره نمی‌شوند؛ منتظر تأیید کد می‌مانیم
      setPendingUser({
        fullName: fullName.trim(),
        phone,
        email: email.trim(),
      });
    }

    setCode("");
    setStep("verify");
    setMessage("کد تأیید آزمایشی برای شماره شما ارسال شد.");
  }

  // بررسی کد OTP و تکمیل ورود یا ثبت‌نام
  function handleVerifyCode(e) {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!/^\d{4}$/.test(code)) {
      setError("کد تأیید باید دقیقاً ۴ رقم باشد.");
      return;

    }

    if (code !== DEMO_CODE) {
      setError("کد واردشده صحیح نیست.");
      return;
    }

    if (!pendingUser) {
      setError("اطلاعات کاربر پیدا نشد. دوباره تلاش کن.");
      return;
    }

    let userToLogin = pendingUser;

    if (!isLogin) {
      // ساخت حساب جدید پس از تأیید کد
      const users = getUsers();

      // بررسی دوباره شماره برای جلوگیری از ثبت تکراری
      const phoneExists = users.some(
        (user) => user.phone === pendingUser.phone
      );

      if (phoneExists) {
        setError("این شماره قبلاً ثبت شده است. وارد حساب شو.");
        setStep("form");
        return;
      }

      userToLogin = {
        id: Date.now(),
        fullName: pendingUser.fullName,
        phone: pendingUser.phone,
        email: pendingUser.email,
        createdAt: new Date().toISOString(),
      };

      // ذخیره کاربر جدید در آرایه کاربران
      localStorage.setItem(
        "storeUsers",
        JSON.stringify([...users, userToLogin])
      );
    }// ذخیره کاربر واردشده
   onLogin(userToLogin);
   navigate("/");
  }

  // برگشت از صفحه کد به فرم اطلاعات
  function goBack() {
    setStep("form");
    setCode("");
    setPendingUser(null);
    setError("");
    setMessage("");
  }



 
  if(currentUser) {
    return <Navigate to="/" replace />;
  }

  return (
    <section id="enter">
      <div className="auth-visual">
        <div className="auth-text">
          <span>WELCOME TO OUR STORE</span>
          <h1>به دنیای خرید خوش اومدی!</h1>
          <p>
            تجربه‌ای متفاوت از خرید آنلاین، با انتخاب‌هایی که دوستشون داری.
          </p>
        </div>
      </div>

      <div className="form-signin">
        <div className="wrapper">

          {step === "form" && (
            <>
              <div className="logsign-btn">
                <div
                  className={isLogin ? "login active" : "login"}
                  onClick={() => changeMode(true)}
                >
                  <h3>ورود</h3>
                </div>

                <div
                  className={!isLogin ? "signup active" : "signup"}
                  onClick={() => changeMode(false)}
                >
                  <h3>ثبت نام</h3>
                </div>
              </div>

              <h2 className="wellcome">
                {isLogin ? "خوش اومدی" : "ایجاد حساب"}
              </h2>

              <div className="form-wrapper">
                <form className="form-control" onSubmit={handleSendCode}>
                  <div className="form-input">

                    {!isLogin && (
                      <input
                        type="text"
                        placeholder="نام و نام خانوادگی"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        autoComplete="name"
                      />
                    )}

                    <input
                      type="tel"
                      placeholder="شماره موبایل"
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value.replace(/\D/g, "").slice(0, 11))
                      }
                      inputMode="numeric"
                      autoComplete="tel"
                    />

                    {!isLogin && (
                      <input
                        type="email"
                        placeholder="ایمیل"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                      />
                    )}

                  </div>{error && <p className="auth-error">{error}</p>}
                  {message && <p className="auth-message">{message}</p>}

                  <div className="button-submit">
                    <button type="submit">
                      دریافت کد تأیید
                    </button>
                  </div>
                </form>
              </div>
            </>
          )}

          {step === "verify" && (
            <>
              <h2 className="wellcome">تأیید شماره موبایل</h2>

              <p className="verify-description">
                کد چهاررقمی را برای شماره {pendingUser?.phone} وارد کن.
              </p>

              <form className="form-control" onSubmit={handleVerifyCode}>
                <div className="form-input">
                  <input
                    type="text"
                    placeholder="کد تأیید چهاررقمی"
                    value={code}
                    onChange={(e) =>
                      setCode(e.target.value.replace(/\D/g, "").slice(0, 4))
                    }
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={4}
                  />
                </div>

                <p className="demo-code">
                  کد آزمایشی: {DEMO_CODE}
                </p>

                {error && <p className="auth-error">{error}</p>}

                <div className="button-submit">
                  <button type="submit">
                    تأیید و ورود
                  </button>
                </div>

                <button
                  type="button"
                  className="back-button"
                  onClick={goBack}
                >
                  بازگشت
                </button>
              </form>
            </>
          )}

        </div>
      </div>
    </section>
  );
}