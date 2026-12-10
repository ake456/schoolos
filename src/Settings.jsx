import { useEffect, useState } from "react";
import {
  School,
  Phone,
  Mail,
  MapPin,
  Globe,
  CalendarDays,
  Save,
  Image,
  RotateCcw,
} from "lucide-react";
import settingsText from "./locales/settings";
import "./Settings.css";

const defaultSettings = {
  schoolName: "مدرستي",
  email: "",
  phone: "",
  address: "",
  country: "السعودية",
  currency: "SAR",
  language: "ar",
  academicYear: "2026-2027",
  logo: "",
};
function Settings({ onSettingsChange }) {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("schoolos_settings");

      return saved
        ? { ...defaultSettings, ...JSON.parse(saved) }
        : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [message, setMessage] = useState("");

  // اللغة تتغير فورًا عند اختيارها من القائمة
  const language = settings.language === "en" ? "en" : "ar";
  const t = settingsText[language];
  const dir = language === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    localStorage.setItem("schoolos_settings", JSON.stringify(settings));
  }, [settings]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSettings((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
  };

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage(t.chooseImage);
      return;
    }

    if (file.size > 1024 * 1024) {
      setMessage(t.logoTooLarge);
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setSettings((previous) => ({
        ...previous,
        logo: reader.result,
      }));

      setMessage("");
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    try {
      localStorage.setItem("schoolos_settings", JSON.stringify(settings));

      if (onSettingsChange) {
        onSettingsChange(settings);
      }

      setMessage(t.saved);
    } catch {
      setMessage(t.saveFailed);
    }
  };

  const handleReset = () => {
    if (window.confirm(t.confirmReset)) {
      setSettings(defaultSettings);
      setMessage(t.resetDone);
    }
  };

  return (
    <div className="settings-page" dir={dir}>
      <div className="settings-header">
        <div>
          <h2>{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="settings-card">
          <div className="settings-card-heading">
            <School size={22} />
            <div>
              <h3>{t.basicTitle}</h3>
              <p>{t.basicSubtitle}</p>
            </div>
          </div>

          <div className="settings-logo-section">
            <div className="settings-logo-preview">
              {settings.logo ? (
                <img src={settings.logo} alt={t.logoAlt} />
              ) : (
                <School size={34} />
              )}
            </div>

            <div className="settings-logo-info">
              <strong>{t.logoTitle}</strong>
              <p>{t.logoHint}</p>

              <label className="settings-upload-btn">
                <Image size={17} />
                {t.uploadLogo}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                  hidden
                />
              </label>
            </div>
          </div>

          <div className="settings-grid">
            <div className="settings-field">
              <label>{t.schoolName}</label>
              <input
                name="schoolName"
                value={settings.schoolName}
                onChange={handleChange}
                placeholder={t.schoolNamePlaceholder}
                required
              />
            </div>

            <div className="settings-field">
              <label>{t.email}</label>
              <div className="settings-input-icon">
                <Mail size={18} />
                <input
                  type="email"
                  name="email"
                  value={settings.email}
                  onChange={handleChange}
                  placeholder="school@example.com"
                />
              </div>
            </div>

            <div className="settings-field">
              <label>{t.phone}</label>
              <div className="settings-input-icon">
                <Phone size={18} />
                <input
                  type="tel"
                  name="phone"
                  value={settings.phone}
                  onChange={handleChange}
                  placeholder={t.phonePlaceholder}
                />
              </div>
            </div>

            <div className="settings-field">
              <label>{t.address}</label>
              <div className="settings-input-icon">
                <MapPin size={18} />
                <input
                  name="address"
                  value={settings.address}
                  onChange={handleChange}
                  placeholder={t.addressPlaceholder}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="settings-card">
          <div className="settings-card-heading">
            <Globe size={22} />
            <div>
              <h3>{t.regionalTitle}</h3>
              <p>{t.regionalSubtitle}</p>
            </div>
          </div>

          <div className="settings-grid">
            <div className="settings-field">
              <label>{t.country}</label>
              <select
                name="country"
                value={settings.country}
                onChange={handleChange}
              >
                {Object.entries(t.countries).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="settings-field">
              <label>{t.currency}</label>
              <select
                name="currency"
                value={settings.currency}
                onChange={handleChange}
              >
                {Object.entries(t.currencies).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="settings-field">
              <label>{t.language}</label>
              <select
                name="language"
                value={settings.language}
                onChange={handleChange}
              >
                <option value="ar">العربية</option>
                <option value="en">English</option>
              </select>
            </div>
          </div>
        </div>

        <div className="settings-card">
          <div className="settings-card-heading">
            <CalendarDays size={22} />
            <div>
              <h3>{t.yearTitle}</h3>
              <p>{t.yearSubtitle}</p>
            </div>
          </div>

          <div className="settings-grid">
            <div className="settings-field">
              <label>{t.academicYear}</label>
              <select
                name="academicYear"
                value={settings.academicYear}
                onChange={handleChange}
              >
                <option value="2025-2026">2025 - 2026</option>
                <option value="2026-2027">2026 - 2027</option>
                <option value="2027-2028">2027 - 2028</option>
              </select>
            </div>
          </div>
        </div>

        <div className="settings-footer">
          {message && <p className="settings-success">{message}</p>}

          <button
            type="button"
            className="settings-reset-btn"
            onClick={handleReset}
          >
            <RotateCcw size={18} />
            {t.reset}
          </button>

          <button type="submit" className="save-settings-btn">
            <Save size={18} />
            {t.save}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Settings;
