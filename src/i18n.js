// أدوات الترجمة المشتركة بين صفحات SchoolOS
function readSettings() {
  try {
    return JSON.parse(localStorage.getItem("schoolos_settings") || "{}");
  } catch {
    return {};
  }
}

export function getLanguage() {
  return readSettings().language === "en" ? "en" : "ar";
}

// العملة المختارة من الإعدادات (الافتراضي: SAR)
export function getCurrency() {
  return readSettings().currency || "SAR";
}

// تنسيق المبالغ حسب لغة الواجهة والعملة المختارة
export function formatCurrency(amount, language, currency) {
  try {
    return new Intl.NumberFormat(language === "ar" ? "ar-SA" : "en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(Number(amount) || 0);
  } catch {
    return `${Number(amount) || 0} ${currency}`;
  }
}

// يرجع نصوص الصفحة باللغة الحالية + اتجاه الصفحة
// الصفحات تُنشأ من جديد عند التنقل، لذلك يكفي قراءة اللغة مرة واحدة
export function useTranslation(dictionary) {
  const language = getLanguage();

  return {
    t: dictionary[language] || dictionary.ar,
    language,
    isArabic: language === "ar",
    dir: language === "ar" ? "rtl" : "ltr",
  };
}
