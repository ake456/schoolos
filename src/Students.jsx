import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  GraduationCap,
  Pencil,
  Trash2,
  X,
  Users,
} from "lucide-react";
import { useTranslation } from "./i18n";
import studentsText from "./locales/students";
import "./Students.css";

function Students() {
  const { t, dir } = useTranslation(studentsText);

  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("schoolos_students");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    studentId: "",
    grade: "",
    className: "",
    email: "",
  });

  useEffect(() => {
    localStorage.setItem("schoolos_students", JSON.stringify(students));
  }, [students]);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (editingId !== null) {
      setStudents(
        students.map((student) =>
          student.id === editingId ? { ...form, id: editingId } : student,
        ),
      );
    } else {
      const newStudent = {
        ...form,
        id: Date.now(),
      };

      setStudents([...students, newStudent]);

      // إنشاء إشعار تسجيل طالب جديد
      try {
        const notifications = JSON.parse(
          localStorage.getItem("schoolos_notifications") || "[]",
        );

        notifications.unshift({
          id: Date.now(),
          type: "student",
          kind: "studentRegistered",
          params: { name: newStudent.name, grade: newStudent.grade },
          title: t.notificationTitle,
          message: t.notificationMessage(newStudent.name, newStudent.grade),
          date: new Date().toISOString(),
          read: false,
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

    resetForm();
  }

  function resetForm() {
    setForm({
      name: "",
      studentId: "",
      grade: "",
      className: "",
      email: "",
    });

    setEditingId(null);
    setShowForm(false);
  }

  function handleEdit(student) {
    setForm({
      name: student.name,
      studentId: student.studentId,
      grade: student.grade,
      className: student.className,
      email: student.email,
    });

    setEditingId(student.id);
    setShowForm(true);
  }

  function handleDelete(id) {
    const confirmed = window.confirm(t.confirmDelete);

    if (confirmed) {
      setStudents(students.filter((student) => student.id !== id));
    }
  }

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.studentId} ${student.grade}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className="students-page" dir={dir}>
      <div className="students-header">
        <div>
          <h2>{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>

        <button className="add-student-btn" onClick={() => setShowForm(true)}>
          <Plus size={19} />
          {t.addStudent}
        </button>
      </div>

      <div className="students-summary">
        <div className="students-summary-icon">
          <Users size={25} />
        </div>

        <div>
          <p>{t.totalStudents}</p>
          <h2>{students.length}</h2>
        </div>
      </div>

      <div className="students-toolbar">
        <div className="students-search">
          <Search size={19} />
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {showForm && (
        <div className="student-form-card">
          <div className="student-form-header">
            <h3>{editingId !== null ? t.editStudent : t.newStudent}</h3>

            <button onClick={resetForm} className="close-form-btn">
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="student-form-grid">
              <label>
                {t.studentName}
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t.studentNamePlaceholder}
                  required
                />
              </label>

              <label>
                {t.studentId}
                <input
                  name="studentId"
                  value={form.studentId}
                  onChange={handleChange}
                  placeholder={t.studentIdPlaceholder}
                  required
                />
              </label>

              <label>
                {t.grade}
                <input
                  name="grade"
                  value={form.grade}
                  onChange={handleChange}
                  placeholder={t.gradePlaceholder}
                  required
                />
              </label>

              <label>
                {t.class}
                <input
                  name="className"
                  value={form.className}
                  onChange={handleChange}
                  placeholder={t.classPlaceholder}
                  required
                />
              </label>

              <label className="full-width">
                {t.email}
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="student@example.com"
                />
              </label>
            </div>

            <div className="student-form-actions">
              <button type="button" onClick={resetForm} className="cancel-btn">
                {t.cancel}
              </button>

              <button type="submit" className="save-student-btn">
                {editingId !== null ? t.saveChanges : t.addStudentSubmit}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="students-table-card">
        <div className="students-table-heading">
          <div>
            <h3>{t.listTitle}</h3>
            <p>{t.listSubtitle}</p>
          </div>

          <GraduationCap size={25} />
        </div>

        <div className="students-table-wrapper">
          <table className="students-table">
            <thead>
              <tr>
                <th>{t.studentName}</th>
                <th>{t.studentId}</th>
                <th>{t.colGrade}</th>
                <th>{t.class}</th>
                <th>{t.email}</th>
                <th>{t.colActions}</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td className="student-name">{student.name}</td>
                  <td>{student.studentId}</td>
                  <td>{student.grade}</td>
                  <td>{student.className}</td>
                  <td>{student.email || "—"}</td>
                  <td>
                    <div className="student-actions">
                      <button
                        className="edit-student"
                        onClick={() => handleEdit(student)}
                        title={t.edit}
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        className="delete-student"
                        onClick={() => handleDelete(student.id)}
                        title={t.delete}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="6" className="empty-students">
                    {t.empty}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Students;
