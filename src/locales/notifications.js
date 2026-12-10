import { formatCurrency } from "../i18n";

// عزل النص (اسم طالب مثلًا) حتى لا يتلخبط ترتيب الكلمات عند اختلاف الاتجاه
const iso = (text) => `\u2068${text}\u2069`;

const templates = {
  ar: {
    studentRegistered: {
      title: () => "تسجيل طالب جديد",
      message: (p) => `تم تسجيل الطالب ${iso(p.name)} في ${iso(p.grade)}`,
    },
    absence: {
      title: () => "تسجيل غياب",
      message: (p) => `تم تسجيل غياب الطالب ${iso(p.name)} بتاريخ ${p.date}`,
    },
    feeAdded: {
      title: () => "مصروف جديد",
      message: (p, money) =>
        `تم تسجيل مصروف للطالب ${iso(p.name)} بقيمة ${money(p.amount)}`,
    },
    feeDue: {
      title: () => "مبلغ مستحق",
      message: (p, money) =>
        `يتبقى على الطالب ${iso(p.name)} مبلغ ${money(p.amount)}`,
    },
  },
  en: {
    studentRegistered: {
      title: () => "New Student Registered",
      message: (p) =>
        `Student ${iso(p.name)} has been registered in ${iso(p.grade)}`,
    },
    absence: {
      title: () => "Absence Recorded",
      message: (p) => `Student ${iso(p.name)} was marked absent on ${p.date}`,
    },
    feeAdded: {
      title: () => "New Fee",
      message: (p, money) =>
        `A fee of ${money(p.amount)} was recorded for student ${iso(p.name)}`,
    },
    feeDue: {
      title: () => "Amount Due",
      message: (p, money) =>
        `Student ${iso(p.name)} has ${money(p.amount)} remaining`,
    },
  },
};

// يبني نص الإشعار باللغة الحالية؛ الإشعارات القديمة (بدون kind) تعرض نصها المخزّن
export function getNotificationText(item, language) {
  const template = templates[language]?.[item.kind];

  if (!template || !item.params) {
    return { title: item.title, message: item.message };
  }

  const money = (amount) =>
    formatCurrency(amount, language, item.params.currency || "SAR");

  return {
    title: template.title(item.params),
    message: template.message(item.params, money),
  };
}
