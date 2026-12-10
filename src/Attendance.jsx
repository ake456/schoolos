import { useState } from "react";
import {
  CalendarCheck,
  Search,
  CheckCircle,
  XCircle,
  Clock,
  Save,
  Users,
} from "lucide-react";
import { useTranslation } from "./i18n";
import attendanceText from "./locales/attendance";
import "./Attendance.css";

function loadAttendance(date) {
  try {
    return JSON.parse(
      localStorage.getItem(`schoolos_attendance_${date}`) || "{}",
    );
  } catch {
    return {};
  }
}

function Attendance() {
  const { t, dir } = useTranslation(attendanceText);

  const [students] = useState(() => {
    const saved = localStorage.getItem("schoolos_students");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [attendance, setAttendance] = useState(() =>
    loadAttendance(new Date().toISOString().split("T")[0]),
  );
  const [message, setMessage] = useState("");

  const handleDateChange = (date) => {
    setSelectedDate(date);
    setAttendance(loadAttendance(date));
  };

  const changeStatus = (studentId, status) => {
    setAttendance((previous) => ({
      ...previous,
      [studentId]: status,
    }));
    setMessage("");
  };

  const saveAttendance = () => {
    // قراءة سجل الحضور السابق
    let previousAttendance = {};

    try {
      previousAttendance = JSON.parse(
        localStorage.getItem(`schoolos_attendance_${selectedDate}`) || "{}",
      );
    } catch {
      previousAttendance = {};
    }

    // الطلاب الذين تم تسجيل غيابهم حديثًا
    const newlyAbsentStudents = students.filter(
      (student) =>
        attendance[student.studentId] === "absent" &&
        previousAttendance[student.studentId] !== "absent",
    );

    // حفظ سجل الحضور
    localStorage.setItem(
      `schoolos_attendance_${selectedDate}`,
      JSON.stringify(attendance),
    );

    // إنشاء إشعارات الغياب
    if (newlyAbsentStudents.length > 0) {
      try {
        const notifications = JSON.parse(
          localStorage.getItem("schoolos_notifications") || "[]",
        );

        newlyAbsentStudents.forEach((student, index) => {
          notifications.unshift({
            id: Date.now() + index,
            type: "attendance",
            kind: "absence",
            params: { name: student.name, date: selectedDate },
            title: t.notificationTitle,
            message: t.notificationMessage(student.name, selectedDate),
            date: new Date().toISOString(),
            read: false,
          });
        });

        localStorage.setItem(
          "schoolos_notifications",
          JSON.stringify(notifications),
        );

        window.dispatchEvent(new Event("schoolos-notifications-updated"));
      } catch (error) {
        console.error("Notification error:", error);
      }
    }

    setMessage(t.saved);
  };

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.studentId}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const presentCount = students.filter(
    (student) => attendance[student.studentId] === "present",
  ).length;

  const absentCount = students.filter(
    (student) => attendance[student.studentId] === "absent",
  ).length;

  const pendingCount = students.length - presentCount - absentCount;

  return (
    <div className="attendance-page" dir={dir}>
      <div className="attendance-header">
        <div>
          <h2>{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>

        <div className="attendance-date">
          <CalendarCheck size={20} />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => handleDateChange(e.target.value)}
          />
        </div>
      </div>

      <div className="attendance-stats">
        <div className="attendance-stat">
          <CheckCircle />
          <div>
            <span>{t.present}</span>
            <strong>{presentCount}</strong>
          </div>
        </div>

        <div className="attendance-stat">
          <XCircle />
          <div>
            <span>{t.absent}</span>
            <strong>{absentCount}</strong>
          </div>
        </div>

        <div className="attendance-stat">
          <Clock />
          <div>
            <span>{t.pending}</span>
            <strong>{pendingCount}</strong>
          </div>
        </div>
      </div>

      <div className="attendance-content">
        <div className="attendance-toolbar">
          <h3>{t.listTitle}</h3>

          <div className="attendance-search">
            <Search size={18} />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {students.length === 0 ? (
          <div className="attendance-empty">
            <Users size={35} />
            <h3>{t.noStudentsTitle}</h3>
            <p>{t.noStudentsText}</p>
          </div>
        ) : (
          <>
            <div className="attendance-table-wrapper">
              <table className="attendance-table">
                <thead>
                  <tr>
                    <th>{t.colName}</th>
                    <th>{t.colId}</th>
                    <th>{t.colStatus}</th>
                    <th>{t.colMark}</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.studentId}>
                      <td>{student.name}</td>
                      <td>{student.studentId}</td>

                      <td>
                        {attendance[student.studentId] === "present" ? (
                          <span className="status-present">
                            {t.statusPresent}
                          </span>
                        ) : attendance[student.studentId] === "absent" ? (
                          <span className="status-absent">
                            {t.statusAbsent}
                          </span>
                        ) : (
                          <span className="status-pending">
                            {t.statusPending}
                          </span>
                        )}
                      </td>

                      <td>
                        <div className="attendance-actions">
                          <button
                            className="mark-present"
                            onClick={() =>
                              changeStatus(student.studentId, "present")
                            }
                          >
                            <CheckCircle size={16} />
                            {t.markPresent}
                          </button>

                          <button
                            className="mark-absent"
                            onClick={() =>
                              changeStatus(student.studentId, "absent")
                            }
                          >
                            <XCircle size={16} />
                            {t.markAbsent}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredStudents.length === 0 && (
              <p className="attendance-no-results">{t.noResults}</p>
            )}
          </>
        )}

        <div className="attendance-footer">
          {message && <span className="attendance-message">{message}</span>}

          <button
            className="save-attendance-btn"
            onClick={saveAttendance}
            disabled={students.length === 0}
          >
            <Save size={18} />
            {t.save}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Attendance;
