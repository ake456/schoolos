import { useEffect, useState } from "react";
import { getNotificationText } from "./locales/notifications";
import classesText from "./locales/classes";

import {
  LayoutDashboard,
  GraduationCap,
  CalendarCheck,
  BookOpen,
  Wallet,
  Settings,
  Bell,
  Search,
  Menu,
  Users,
} from "lucide-react";

import Students from "./Students";
import Teachers from "./Teachers";
import Classes from "./Classes";
import Attendance from "./Attendance";
import Grades from "./Grades";
import Finance from "./Finance";
import SettingsPage from "./Settings";
import AttendanceChart from "./AttendanceChart";
import UsersPage from "./Users";
import "./App.css";

// قاموس الترجمة
const translations = {
  ar: {
    dashboard: "لوحة التحكم",
    students: "الطلاب",
    teachers: "المعلمون",
    classes: "الفصول",
    attendance: "الحضور والغياب",
    grades: "الدرجات والنتائج",
    finance: "المصروفات",
    settings: "الإعدادات",
    users: "إدارة المستخدمين",

    mainMenu: "القائمة الرئيسية",
    currentSchool: "المدرسة الحالية",
    schoolName: "مدرسة المستقبل الدولية",
    schoolAdmin: "مدير المدرسة",
    welcome: "مرحباً بك في نظام إدارة مدرستك",

    notifications: "الإشعارات",
    noNotifications: "لا توجد إشعارات في هذا القسم.",
    searchPlaceholder: "ابحث عن طالب أو معلم أو فصل...",
    noSearchResults: "لا توجد نتائج مطابقة.",
    markAll: "قراءة الكل",
    deleteAll: "حذف الكل",
    all: "الكل",
    unread: "غير المقروءة",
    read: "المقروءة",
    delete: "حذف",
    markRead: "تحديد كمقروء",
    noNotifications: "لا توجد إشعارات في هذا القسم.",
    confirmDelete: "هل أنت متأكد من حذف جميع الإشعارات؟",

    dashboardWelcome: "أهلاً بك في SchoolOS 👋",
    dashboardDescription: "إليك ملخص أداء المدرسة اليوم.",
    academicYear: "العام الدراسي",

    totalStudents: "إجمالي الطلاب",
    registeredStudent: "طالب مسجل",
    teachersCount: "المعلمون",
    registeredTeacher: "معلم مسجل",
    classesCount: "الفصول الدراسية",
    registeredClass: "فصل مسجل",
    attendanceRate: "نسبة الحضور",
    todayAttendance: "حضور اليوم",

    totalExpenses: "إجمالي المصروفات",
    totalFees: "إجمالي الرسوم المسجلة",
    paidAmounts: "المبالغ المدفوعة",
    collectedAmounts: "إجمالي ما تم تحصيله",
    remainingAmounts: "المبالغ المتبقية",
    requiredAmounts: "المبالغ المطلوب تحصيلها",
    collectionRate: "نسبة التحصيل",
    collectionDescription: "نسبة المدفوع من إجمالي المصروفات",

    recentStudents: "أحدث الطلاب المسجلين",
    recentTeachers: "أحدث المعلمين المسجلين",
    recentClasses: "أحدث الفصول الدراسية",
    recentPayments: "أحدث المدفوعات",
    viewAllStudents: "عرض كل الطلاب",
    viewAllTeachers: "عرض كل المعلمين",
    viewAllClasses: "عرض كل الفصول",
    viewAllPayments: "عرض كل المدفوعات",

    studentName: "اسم الطالب",
    studentNumber: "رقم الطالب",
    grade: "الصف",
    class: "الفصل",
    teacherName: "اسم المعلم",
    employeeNumber: "الرقم الوظيفي",
    subject: "التخصص",
    email: "البريد الإلكتروني",
    section: "الشعبة",
    capacity: "سعة الفصل",

    noStudents: "لا يوجد طلاب مسجلون حتى الآن.",
    noTeachers: "لا يوجد معلمون مسجلون حتى الآن.",
    noClasses: "لا توجد فصول مسجلة حتى الآن.",
    noPayments: "لا توجد مدفوعات مسجلة حتى الآن.",
    notSpecified: "غير محدد",

    expenseDescription: "وصف المصروف",
    paidAmount: "المبلغ المدفوع",
    remaining: "المتبقي",
    paymentDate: "تاريخ الدفع",
    status: "الحالة",
    paid: "مدفوع",
    partiallyPaid: "مدفوع جزئياً",
    unpaid: "غير مدفوع",

    overview: "نظرة عامة",
    schoolDataSummary: "ملخص بيانات المدرسة",
    today: "اليوم",
    attendanceToday: "نسبة الحضور المسجلة اليوم",
    present: "الحاضرون",
    absent: "الغائبون",

    schoolSummary: "ملخص المدرسة",
    departmentsSummary: "بيانات الأقسام المسجلة",
    studentManagement: "إدارة الطلاب",
    teacherManagement: "إدارة المعلمين",
    classManagement: "إدارة الفصول",
    payments: "المدفوعات",
    totalPaid: "إجمالي المدفوع",

    rights: "جميع الحقوق محفوظة.",
  },

  en: {
    dashboard: "Dashboard",
    students: "Students",
    teachers: "Teachers",
    classes: "Classes",
    attendance: "Attendance",
    grades: "Grades & Results",
    finance: "Finance",
    settings: "Settings",
    users: "User Management",

    mainMenu: "Main Menu",
    currentSchool: "Current School",
    schoolName: "Future International School",
    schoolAdmin: "School Admin",
    welcome: "Welcome to your School Management System",

    notifications: "Notifications",
    noNotifications: "No notifications in this section.",
    searchPlaceholder: "Search for a student, teacher or class...",
    noSearchResults: "No matching results.",
    markAll: "Mark all as read",
    deleteAll: "Delete all",
    all: "All",
    unread: "Unread",
    read: "Read",
    delete: "Delete",
    markRead: "Mark as read",
    noNotifications: "No notifications in this section.",
    confirmDelete: "Are you sure you want to delete all notifications?",

    dashboardWelcome: "Welcome to SchoolOS 👋",
    dashboardDescription: "Here is your school's performance summary today.",
    academicYear: "Academic Year",

    totalStudents: "Total Students",
    registeredStudent: "Registered Student",
    teachersCount: "Teachers",
    registeredTeacher: "Registered Teacher",
    classesCount: "Classes",
    registeredClass: "Registered Class",
    attendanceRate: "Attendance Rate",
    todayAttendance: "Today's Attendance",

    totalExpenses: "Total Expenses",
    totalFees: "Total Registered Fees",
    paidAmounts: "Paid Amounts",
    collectedAmounts: "Total Collected",
    remainingAmounts: "Remaining Amounts",
    requiredAmounts: "Outstanding Amounts",
    collectionRate: "Collection Rate",
    collectionDescription: "Percentage collected from total expenses",

    recentStudents: "Recently Registered Students",
    recentTeachers: "Recently Registered Teachers",
    recentClasses: "Recent Classes",
    recentPayments: "Recent Payments",
    viewAllStudents: "View All Students",
    viewAllTeachers: "View All Teachers",
    viewAllClasses: "View All Classes",
    viewAllPayments: "View All Payments",

    studentName: "Student Name",
    studentNumber: "Student ID",
    grade: "Grade",
    class: "Class",
    teacherName: "Teacher Name",
    employeeNumber: "Employee ID",
    subject: "Subject",
    email: "Email",
    section: "Section",
    capacity: "Class Capacity",

    noStudents: "No students registered yet.",
    noTeachers: "No teachers registered yet.",
    noClasses: "No classes registered yet.",
    noPayments: "No payments registered yet.",
    notSpecified: "Not specified",

    expenseDescription: "Expense Description",
    paidAmount: "Paid Amount",
    remaining: "Remaining",
    paymentDate: "Payment Date",
    status: "Status",
    paid: "Paid",
    partiallyPaid: "Partially Paid",
    unpaid: "Unpaid",

    overview: "Overview",
    schoolDataSummary: "School Data Summary",
    today: "Today",
    attendanceToday: "Today's Recorded Attendance Rate",
    present: "Present",
    absent: "Absent",

    schoolSummary: "School Summary",
    departmentsSummary: "Registered Department Data",
    studentManagement: "Student Management",
    teacherManagement: "Teacher Management",
    classManagement: "Class Management",
    payments: "Payments",
    totalPaid: "Total Paid",

    rights: "All rights reserved.",
  },
};

// قراءة البيانات المحفوظة
function readData(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}

// الحصول على تاريخ اليوم بالتوقيت المحلي
function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// حساب إحصائيات المدرسة
function getDashboardData() {
  const students = readData("schoolos_students");
  const teachers = readData("schoolos_teachers");
  const classes = readData("schoolos_classes");
  const payments = readData("schoolos_payments");

  const totalAmount = payments.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0,
  );

  const totalPaid = payments.reduce(
    (sum, item) => sum + Number(item.paid || 0),
    0,
  );

  const totalRemaining = payments.reduce(
    (sum, item) => sum + Number(item.remaining || 0),
    0,
  );

  const collectionPercentage =
    totalAmount > 0 ? (totalPaid / totalAmount) * 100 : 0;

  const today = getTodayDate();

  let attendance;

  try {
    attendance = JSON.parse(
      localStorage.getItem(`schoolos_attendance_${today}`) || "{}",
    );
  } catch {
    attendance = {};
  }

  const attendanceValues = Object.values(attendance);

  const present = attendanceValues.filter(
    (status) => status === "present",
  ).length;

  const absent = attendanceValues.filter(
    (status) => status === "absent",
  ).length;

  const recordedAttendance = present + absent;

  const attendancePercentage =
    recordedAttendance > 0 ? (present / recordedAttendance) * 100 : 0;

  return {
    students: students.length,
    teachers: teachers.length,
    classes: classes.length,
    attendance: attendancePercentage,
    present,
    absent,
    totalAmount,
    totalPaid,
    totalRemaining,
    collectionPercentage,
  };
}

// لوحة التحكم
function DashboardContent({
  dashboardData,
  setActivePage,
  statistics,
  schoolSettings,
  t,
  language,
}) {
  const recentStudents = readData("schoolos_students").slice(-5).reverse();

  const recentTeachers = readData("schoolos_teachers").slice(-5).reverse();

  const recentClasses = readData("schoolos_classes").slice(-5).reverse();

  const recentPayments = readData("schoolos_payments")
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  const currency = schoolSettings?.currency || "SAR";

  const formatCurrency = (amount) => {
    try {
      return new Intl.NumberFormat(language === "ar" ? "ar-SA" : "en-US", {
        style: "currency",
        currency,
        maximumFractionDigits: 2,
      }).format(Number(amount) || 0);
    } catch {
      return `${Number(amount) || 0} ${currency}`;
    }
  };

  return (
    <>
      <section className="welcome-section">
        <div>
          <h2>{t.dashboardWelcome}</h2>
          <p>{t.dashboardDescription}</p>
        </div>

        <span className="date-label">{t.academicYear} 2026 - 2027</span>
      </section>

      {/* إحصائيات المدرسة */}
      <section className="stats-grid">
        {statistics.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className="stat-top">
                <div className="stat-icon">
                  <Icon size={22} />
                </div>

                <span className="stat-change">{stat.change}</span>
              </div>

              <p>{stat.title}</p>
              <h2>{stat.value}</h2>
            </div>
          );
        })}
      </section>

      {/* الملخص المالي */}
      <section className="finance-summary">
        <div className="finance-card">
          <span>{t.totalExpenses}</span>
          <h2>{formatCurrency(dashboardData.totalAmount)}</h2>
          <p>{t.totalFees}</p>
        </div>

        <div className="finance-card">
          <span>{t.paidAmounts}</span>
          <h2>{formatCurrency(dashboardData.totalPaid)}</h2>
          <p>{t.collectedAmounts}</p>
        </div>

        <div className="finance-card">
          <span>{t.remainingAmounts}</span>
          <h2>{formatCurrency(dashboardData.totalRemaining)}</h2>
          <p>{t.requiredAmounts}</p>
        </div>

        <div className="finance-card">
          <span>{t.collectionRate}</span>
          <h2>{dashboardData.collectionPercentage.toFixed(1)}%</h2>
          <p>{t.collectionDescription}</p>
        </div>
      </section>

      {/* أحدث الطلاب */}
      <section className="panel recent-students">
        <div className="panel-header">
          <h3>{t.recentStudents}</h3>

          <button
            className="view-all-button"
            onClick={() => setActivePage("الطلاب")}
          >
            {t.viewAllStudents}
          </button>
        </div>

        {recentStudents.length > 0 ? (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>{t.studentName}</th>
                  <th>{t.studentNumber}</th>
                  <th>{t.grade}</th>
                  <th>{t.class}</th>
                </tr>
              </thead>

              <tbody>
                {recentStudents.map((student, index) => (
                  <tr key={`${student.studentId}-${index}`}>
                    <td>{student.name}</td>
                    <td>{student.studentId}</td>
                    <td>{student.grade}</td>
                    <td>{student.className}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>{t.noStudents}</p>
        )}
      </section>

      {/* أحدث المعلمين */}
      <section className="panel recent-students">
        <div className="panel-header">
          <h3>{t.recentTeachers}</h3>

          <button
            className="view-all-button"
            onClick={() => setActivePage("المعلمون")}
          >
            {t.viewAllTeachers}
          </button>
        </div>

        {recentTeachers.length > 0 ? (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>{t.teacherName}</th>
                  <th>{t.employeeNumber}</th>
                  <th>{t.subject}</th>
                  <th>{t.email}</th>
                </tr>
              </thead>

              <tbody>
                {recentTeachers.map((teacher, index) => (
                  <tr key={`${teacher.employeeId}-${index}`}>
                    <td>{teacher.name}</td>
                    <td>{teacher.employeeId}</td>
                    <td>{teacher.subject}</td>
                    <td>{teacher.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>{t.noTeachers}</p>
        )}
      </section>

      {/* أحدث الفصول */}
      <section className="panel recent-students">
        <div className="panel-header">
          <h3>{t.recentClasses}</h3>

          <button
            className="view-all-button"
            onClick={() => setActivePage("الفصول")}
          >
            {t.viewAllClasses}
          </button>
        </div>

        {recentClasses.length > 0 ? (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>{t.class}</th>
                  <th>{t.grade}</th>
                  <th>{t.section}</th>
                  <th>{t.capacity}</th>
                  <th>{t.teacherName}</th>
                </tr>
              </thead>

              <tbody>
                {recentClasses.map((classItem, index) => (
                  <tr key={`${classItem.name}-${index}`}>
                    <td>{classItem.name}</td>
                    <td>
                      {classesText[language]?.gradeLabels[classItem.grade] ||
                        classItem.grade}
                    </td>
                    <td>{classItem.section}</td>
                    <td>{classItem.capacity}</td>
                    <td>{classItem.teacherName || t.notSpecified}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>{t.noClasses}</p>
        )}
      </section>

      {/* أحدث المدفوعات */}
      <section className="panel recent-students">
        <div className="panel-header">
          <h3>{t.recentPayments}</h3>

          <button
            className="view-all-button"
            onClick={() => setActivePage("المصروفات")}
          >
            {t.viewAllPayments}
          </button>
        </div>

        {recentPayments.length > 0 ? (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>{t.studentName}</th>
                  <th>{t.expenseDescription}</th>
                  <th>{t.paidAmount}</th>
                  <th>{t.remaining}</th>
                  <th>{t.paymentDate}</th>
                  <th>{t.status}</th>
                </tr>
              </thead>

              <tbody>
                {recentPayments.map((payment) => (
                  <tr key={payment.id}>
                    <td>{payment.studentName}</td>
                    <td>{payment.description}</td>
                    <td>{formatCurrency(payment.paid)}</td>
                    <td>{formatCurrency(payment.remaining || 0)}</td>
                    <td>{payment.date}</td>
                    <td>
                      {Number(payment.remaining) === 0
                        ? t.paid
                        : Number(payment.paid) > 0
                          ? t.partiallyPaid
                          : t.unpaid}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>{t.noPayments}</p>
        )}
      </section>

      {/* رسم بياني للحضور */}
      <AttendanceChart />

      {/* محتوى لوحة التحكم */}
      <section className="content-grid">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>{t.overview}</h3>
              <p>{t.schoolDataSummary}</p>
            </div>

            <span className="panel-badge">{t.today}</span>
          </div>

          <div className="overview-placeholder">
            <div className="overview-number">
              {dashboardData.attendance.toFixed(1)}%
            </div>

            <p>{t.attendanceToday}</p>

            <div className="progress-track">
              <div
                className="progress-value"
                style={{
                  width: `${dashboardData.attendance}%`,
                }}
              ></div>
            </div>

            <p>
              {t.present}: {dashboardData.present}
              {" | "}
              {t.absent}: {dashboardData.absent}
            </p>
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>{t.schoolSummary}</h3>
              <p>{t.departmentsSummary}</p>
            </div>
          </div>

          <div className="activity-item">
            <span className="activity-dot blue"></span>
            <div>
              <strong>{t.studentManagement}</strong>
              <p>
                {t.totalStudents}: {dashboardData.students}
              </p>
            </div>
          </div>

          <div className="activity-item">
            <span className="activity-dot green"></span>
            <div>
              <strong>{t.teacherManagement}</strong>
              <p>
                {t.teachersCount}: {dashboardData.teachers}
              </p>
            </div>
          </div>

          <div className="activity-item">
            <span className="activity-dot orange"></span>
            <div>
              <strong>{t.classManagement}</strong>
              <p>
                {t.classesCount}: {dashboardData.classes}
              </p>
            </div>
          </div>

          <div className="activity-item">
            <span className="activity-dot blue"></span>
            <div>
              <strong>{t.payments}</strong>
              <p>
                {t.totalPaid}: {formatCurrency(dashboardData.totalPaid)}
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">© 2026 SchoolOS. {t.rights}</footer>
    </>
  );
}

// التطبيق الرئيسي
function App() {
  const [activePage, setActivePage] = useState("لوحة التحكم");

  const [dashboardData, setDashboardData] = useState(getDashboardData);

  const [notifications, setNotifications] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("schoolos_notifications") || "[]");
    } catch {
      return [];
    }
  });

  const [schoolSettings, setSchoolSettings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("schoolos_settings") || "{}");
    } catch {
      return {};
    }
  });

  const language = schoolSettings?.language || "ar";
  const isArabic = language === "ar";
  const t = translations[language] || translations.ar;

  const [showNotifications, setShowNotifications] = useState(false);
  const [notificationFilter, setNotificationFilter] = useState("all");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  // تغيير اتجاه الصفحة واللغة
  useEffect(() => {
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [isArabic, language]);

  // تغيير الصفحة مع تحديث الإحصائيات والإعدادات
  function changePage(page) {
    setActivePage(page);
    setSidebarOpen(false);
    setSearchOpen(false);
    setSearchQuery("");
    setDashboardData(getDashboardData());
    setDashboardData(getDashboardData());

    try {
      setSchoolSettings(
        JSON.parse(localStorage.getItem("schoolos_settings") || "{}"),
      );
    } catch {
      setSchoolSettings({});
    }
  }

  // الاستماع إلى الإشعارات الجديدة
  useEffect(() => {
    function updateNotifications() {
      try {
        const saved = JSON.parse(
          localStorage.getItem("schoolos_notifications") || "[]",
        );

        setNotifications(saved);
      } catch {
        setNotifications([]);
      }
    }

    window.addEventListener(
      "schoolos-notifications-updated",
      updateNotifications,
    );

    return () => {
      window.removeEventListener(
        "schoolos-notifications-updated",
        updateNotifications,
      );
    };
  }, []);

  // عدد الإشعارات غير المقروءة
  const unreadCount = notifications.filter((item) => !item.read).length;

  // فلترة الإشعارات
  const filteredNotifications = notifications.filter((item) => {
    if (notificationFilter === "unread") return !item.read;
    if (notificationFilter === "read") return item.read;
    return true;
  });

  // قراءة إشعار واحد
  function markNotificationRead(id) {
    const updated = notifications.map((item) =>
      item.id === id ? { ...item, read: true } : item,
    );

    setNotifications(updated);
    localStorage.setItem("schoolos_notifications", JSON.stringify(updated));
  }

  // قراءة جميع الإشعارات
  function markAllNotificationsRead() {
    const updated = notifications.map((item) => ({
      ...item,
      read: true,
    }));

    setNotifications(updated);
    localStorage.setItem("schoolos_notifications", JSON.stringify(updated));
  }

  // حذف إشعار واحد
  function deleteNotification(id) {
    const updated = notifications.filter((item) => item.id !== id);

    setNotifications(updated);
    localStorage.setItem("schoolos_notifications", JSON.stringify(updated));
  }

  // حذف جميع الإشعارات
  function deleteAllNotifications() {
    if (window.confirm(t.confirmDelete)) {
      setNotifications([]);

      localStorage.setItem("schoolos_notifications", JSON.stringify([]));
    }
  }
  // نتائج البحث العام (طلاب، معلمون، فصول)
  const searchTerm = searchQuery.trim().toLowerCase();

  const searchResults = searchTerm
    ? [
        ...readData("schoolos_students").map((item) => ({
          id: `student-${item.id}`,
          label: item.name,
          detail: item.studentId,
          group: t.students,
          page: "students",
        })),
        ...readData("schoolos_teachers").map((item) => ({
          id: `teacher-${item.id}`,
          label: item.name,
          detail: item.subject,
          group: t.teachers,
          page: "teachers",
        })),
        ...readData("schoolos_classes").map((item) => ({
          id: `class-${item.id}`,
          label: item.name,
          detail: item.section,
          group: t.classes,
          page: "classes",
        })),
      ]
        .filter((item) =>
          `${item.label} ${item.detail}`.toLowerCase().includes(searchTerm),
        )
        .slice(0, 8)
    : [];
  // عناصر القائمة الجانبية
  const menuItems = [
    {
      name: t.dashboard,
      page: "لوحة التحكم",
      icon: LayoutDashboard,
    },
    {
      name: t.students,
      page: "الطلاب",
      icon: GraduationCap,
    },
    {
      name: t.teachers,
      page: "المعلمون",
      icon: Users,
    },
    {
      name: t.classes,
      page: "الفصول",
      icon: BookOpen,
    },
    {
      name: t.attendance,
      page: "الحضور والغياب",
      icon: CalendarCheck,
    },
    {
      name: t.grades,
      page: "الدرجات والنتائج",
      icon: BookOpen,
    },
    {
      name: t.finance,
      page: "المصروفات",
      icon: Wallet,
    },
    {
      name: t.settings,
      page: "الإعدادات",
      icon: Settings,
    },
    {
      name: t.users,
      page: "إدارة المستخدمين",
      icon: Users,
    },
  ];

  // إحصائيات لوحة التحكم
  const statistics = [
    {
      title: t.totalStudents,
      value: dashboardData.students.toLocaleString(
        language === "ar" ? "ar-SA" : "en-US",
      ),
      change: t.registeredStudent,
      icon: GraduationCap,
    },
    {
      title: t.teachersCount,
      value: dashboardData.teachers.toLocaleString(
        language === "ar" ? "ar-SA" : "en-US",
      ),
      change: t.registeredTeacher,
      icon: Users,
    },
    {
      title: t.classesCount,
      value: dashboardData.classes.toLocaleString(
        language === "ar" ? "ar-SA" : "en-US",
      ),
      change: t.registeredClass,
      icon: BookOpen,
    },
    {
      title: t.attendanceRate,
      value: `${dashboardData.attendance.toFixed(1)}%`,
      change: t.todayAttendance,
      icon: CalendarCheck,
    },
  ];

  return (
    <div className="dashboard" dir={isArabic ? "rtl" : "ltr"}>
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="logo">
          <div className="logo-icon">S</div>
          <h2>SchoolOS</h2>
        </div>

        <div className="school-name">
          <span>{t.currentSchool}</span>
          <strong>{t.schoolName}</strong>
        </div>

        <nav className="navigation">
          <p className="nav-title">{t.mainMenu}</p>

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.page}
                type="button"
                onClick={() => changePage(item.page)}
                className={`nav-item ${
                  activePage === item.page ? "active" : ""
                }`}
                style={{
                  width: "100%",
                  border: "none",
                  background:
                    activePage === item.page ? "#eff4ff" : "transparent",
                  textAlign: isArabic ? "right" : "left",
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="avatar">A</div>
          <div>
            <strong>{t.schoolAdmin}</strong>
            <span>{schoolSettings?.email || ""}</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="page-heading">
            <button
              className="mobile-menu"
              type="button"
              onClick={() => setSidebarOpen((previous) => !previous)}
            >
              {" "}
              <Menu size={22} />
            </button>

            <div>
              <h1>
                {menuItems.find((item) => item.page === activePage)?.name ||
                  activePage}
              </h1>

              <p>{t.welcome}</p>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="search-container">
              <button
                className="search-button"
                type="button"
                onClick={() => {
                  setSearchOpen((previous) => !previous);
                  setShowNotifications(false);
                }}
              >
                <Search size={19} />
              </button>

              {searchOpen && (
                <div className="search-dropdown">
                  <input
                    type="text"
                    autoFocus
                    dir="auto"
                    placeholder={t.searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />

                  {searchTerm && searchResults.length === 0 && (
                    <p className="search-empty">{t.noSearchResults}</p>
                  )}

                  {searchResults.map((result) => (
                    <button
                      key={result.id}
                      type="button"
                      className="search-result"
                      onClick={() => changePage(result.page)}
                    >
                      <strong dir="auto">{result.label}</strong>
                      <span dir="auto">
                        {result.group} · {result.detail}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* مركز الإشعارات */}
            <div className="notification-container">
              <button
                className="notification-button"
                type="button"
                onClick={() => setShowNotifications((previous) => !previous)}
              >
                <Bell size={19} />

                {unreadCount > 0 && (
                  <span className="notification-count">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="notification-dropdown">
                  <div className="notification-heading">
                    <h3>{t.notifications}</h3>

                    {unreadCount > 0 && (
                      <button type="button" onClick={markAllNotificationsRead}>
                        {t.markAll}
                      </button>
                    )}

                    {notifications.length > 0 && (
                      <button
                        type="button"
                        onClick={deleteAllNotifications}
                        className="delete-all-notifications"
                      >
                        {t.deleteAll}
                      </button>
                    )}
                  </div>

                  <div className="notification-filters">
                    <button
                      type="button"
                      className={notificationFilter === "all" ? "active" : ""}
                      onClick={() => setNotificationFilter("all")}
                    >
                      {t.all}
                    </button>

                    <button
                      type="button"
                      className={
                        notificationFilter === "unread" ? "active" : ""
                      }
                      onClick={() => setNotificationFilter("unread")}
                    >
                      {t.unread}
                    </button>

                    <button
                      type="button"
                      className={notificationFilter === "read" ? "active" : ""}
                      onClick={() => setNotificationFilter("read")}
                    >
                      {t.read}
                    </button>
                  </div>

                  {filteredNotifications.length > 0 ? (
                    <div className="notification-list">
                      {filteredNotifications.slice(0, 30).map((item) => (
                        <div
                          key={item.id}
                          className={`notification-item ${
                            item.read ? "read" : "unread"
                          }`}
                        >
                          <div className="notification-item-header">
                            <strong dir="auto">
                              {getNotificationText(item, language).title}
                            </strong>

                            <button
                              type="button"
                              className="delete-notification-btn"
                              onClick={() => deleteNotification(item.id)}
                            >
                              {t.delete}
                            </button>
                          </div>

                          <p dir="auto">
                            {getNotificationText(item, language).message}
                          </p>

                          <small>
                            {new Date(item.date).toLocaleString(
                              language === "ar" ? "ar-SA" : "en-US",
                            )}
                          </small>

                          {!item.read && (
                            <button
                              type="button"
                              className="mark-read-btn"
                              onClick={() => markNotificationRead(item.id)}
                            >
                              {t.markRead}
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="no-notifications">{t.noNotifications}</p>
                  )}
                </div>
              )}
            </div>

            <div className="topbar-avatar">A</div>
          </div>
        </header>

        {activePage === "لوحة التحكم" && (
          <DashboardContent
            schoolSettings={schoolSettings}
            dashboardData={dashboardData}
            setActivePage={changePage}
            statistics={statistics}
            t={t}
            language={language}
          />
        )}

        {activePage === "الطلاب" && <Students />}

        {activePage === "المعلمون" && <Teachers />}

        {activePage === "الفصول" && <Classes />}

        {activePage === "الحضور والغياب" && <Attendance />}

        {activePage === "الدرجات والنتائج" && <Grades />}

        {activePage === "المصروفات" && <Finance />}

        {activePage === "الإعدادات" && (
          <SettingsPage
            onSettingsChange={(newSettings) => {
              setSchoolSettings(newSettings);
            }}
          />
        )}

        {activePage === "إدارة المستخدمين" && <UsersPage />}
      </main>
    </div>
  );
}

export default App;
