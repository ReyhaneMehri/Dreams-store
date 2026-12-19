import { Navigate } from "react-router-dom";
import { UserRound, Mail, Phone, LogOut } from "lucide-react";
import "./profile.css";
export function Profile({ currentUser, onLogout }) {
  if (!currentUser) {
    return <Navigate to="/entrance" replace />;
  }

  return (
    <main className="profile-page">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            <UserRound size={42} />
          </div>

          <h2>پروفایل من</h2>

          <p>اطلاعات حساب کاربری شما</p>
        </div>

        <div className="profile-form">
          <div className="profile-field">
            <label>نام و نام خانوادگی</label>

            <div className="profile-input">
              <UserRound size={20} />

              <input type="text" value={currentUser.fullName} readOnly />
            </div>
          </div>

          <div className="profile-field">
            <label>شماره موبایل</label>

            <div className="profile-input">
              <Phone size={20} />

              <input type="tel" value={currentUser.phone} readOnly />
            </div>
          </div>

          <div className="profile-field">
            <label>ایمیل</label>

            <div className="profile-input">
              <Mail size={20} />

              <input type="email" value={currentUser.email} readOnly />
            </div>
          </div>

          <button className="profile-logout" onClick={onLogout}>
            <LogOut size={19} />
            خروج از حساب
          </button>
        </div>
      </div>
    </main>
  );
}
