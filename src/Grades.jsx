import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Award,
  BookOpen,
  Users,
} from "lucide-react";

import { useTranslation } from "./i18n";
import gradesText from "./locales/grades";
import "./Grades.css";

function Grades() {
  const { t, dir } = useTranslation(gradesText);

  // جلب الطلاب من التخزين المحلي
  const [students] = useState(() => {
    const saved = localStorage.getItem("schoolos_students");
    return saved ? JSON.parse(saved) : [];
  });

  // جلب الدرجات المحفوظة
  const [grades, setGrades] = useState(() => {
    const saved = localStorage.getItem("schoolos_grades");
    return saved ? JSON.parse(saved) : [];
  });

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    studentId: "",
    subject: "",
    examName: "",
    score: "",
    maxScore: "100",
  });

  // حفظ الدرجات تلقائيًا
  useEffect(() => {
    localStorage.setItem("schoolos_grades", JSON.stringify(grades));
  }, [grades]);

  // تحديث بيانات النموذج
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // إعادة النموذج لحالته الأصلية
  const resetForm = () => {
    setForm({
      studentId: "",
      subject: "",
      examName: "",
      score: "",
      maxScore: "100",
    });

    setEditingId(null);
    setShowForm(false);
  };

  // إضافة درجة أو تعديلها
  const handleSubmit = (e) => {
    e.preventDefault();

    const score = Number(form.score);
    const maxScore = Number(form.maxScore);

    if (
      !form.studentId ||
      !form.subject.trim() ||
      !form.examName.trim() ||
      form.score === "" ||
      form.maxScore === "" ||
      !Number.isFinite(score) ||
      !Number.isFinite(maxScore) ||
      maxScore <= 0 ||
      score < 0 ||
      score > maxScore
    ) {
      alert(t.invalidData);
      return;
    }

    const student = students.find((item) => item.studentId === form.studentId);

    if (!student) {
      alert(t.studentNotFound);
      return;
    }

    const gradeData = {
      id: editingId || Date.now(),
      studentId: form.studentId,
      studentName: student.name,
      subject: form.subject.trim(),
      examName: form.examName.trim(),
      score,
      maxScore,
      percentage: (score / maxScore) * 100,
    };

    if (editingId) {
      setGrades((previous) =>
        previous.map((item) => (item.id === editingId ? gradeData : item)),
      );
    } else {
      setGrades((previous) => [...previous, gradeData]);
    }

    resetForm();
  };

  // تعديل درجة
  const handleEdit = (grade) => {
    setForm({
      studentId: grade.studentId,
      subject: grade.subject,
      examName: grade.examName,
      score: String(grade.score),
      maxScore: String(grade.maxScore),
    });

    setEditingId(grade.id);
    setShowForm(true);
  };

  // حذف درجة
  const handleDelete = (id) => {
    const confirmed = window.confirm(t.confirmDelete);

    if (confirmed) {
      setGrades((previous) => previous.filter((item) => item.id !== id));
    }
  };

  // حساب التقدير
  const getGrade = (percentage) => {
    if (percentage >= 90) return t.excellent;
    if (percentage >= 80) return t.veryGood;
    if (percentage >= 70) return t.good;
    if (percentage >= 60) return t.acceptable;
    return t.weak;
  };

  // البحث عن الدرجات
  const filteredGrades = grades.filter((grade) =>
    `${grade.studentName} ${grade.studentId} ${grade.subject} ${grade.examName}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  // حساب المتوسط العام
  const average =
    grades.length > 0
      ? grades.reduce((total, grade) => total + grade.percentage, 0) /
        grades.length
      : 0;

  return (
    <div className="grades-page" dir={dir}>
      <div className="grades-header">
        <div>
          <h2>{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>

        <button
          className="add-grade-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={19} />
          {t.addGrade}
        </button>
      </div>

      {/* الإحصائيات */}
      <div className="grades-stats">
        <div className="grade-stat-card">
          <Users size={28} />
          <div>
            <span>{t.studentsCount}</span>
            <strong>{students.length}</strong>
          </div>
        </div>

        <div className="grade-stat-card">
          <BookOpen size={28} />
          <div>
            <span>{t.gradesCount}</span>
            <strong>{grades.length}</strong>
          </div>
        </div>

        <div className="grade-stat-card">
          <Award size={28} />
          <div>
            <span>{t.averageGrades}</span>
            <strong>{average.toFixed(1)}%</strong>
          </div>
        </div>
      </div>

      {/* نموذج إضافة وتعديل الدرجات */}
      {showForm && (
        <div className="grade-form-card">
          <div className="grade-form-heading">
            <h3>{editingId ? t.editGrade : t.newGrade}</h3>

            <button onClick={resetForm}>
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grade-form-grid">
              <div className="grade-input-group">
                <label>{t.student}</label>

                <select
                  name="studentId"
                  value={form.studentId}
                  onChange={handleChange}
                  required
                >
                  <option value="">{t.selectStudent}</option>

                  {students.map((student) => (
                    <option key={student.studentId} value={student.studentId}>
                      {student.name} - {student.studentId}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grade-input-group">
                <label>{t.subject}</label>

                <input
                  type="text"
                  name="subject"
                  placeholder={t.subjectPlaceholder}
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="grade-input-group">
                <label>{t.examName}</label>

                <input
                  type="text"
                  name="examName"
                  placeholder={t.examPlaceholder}
                  value={form.examName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="grade-input-group">
                <label>{t.score}</label>

                <input
                  type="number"
                  name="score"
                  min="0"
                  step="any"
                  placeholder={t.scorePlaceholder}
                  value={form.score}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="grade-input-group">
                <label>{t.maxScore}</label>

                <input
                  type="number"
                  name="maxScore"
                  min="0.01"
                  step="any"
                  value={form.maxScore}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="grade-form-actions">
              <button type="submit" className="save-grade-btn">
                {editingId ? t.saveChanges : t.addGradeSubmit}
              </button>

              <button
                type="button"
                className="cancel-grade-btn"
                onClick={resetForm}
              >
                {t.cancel}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* جدول الدرجات */}
      <div className="grades-content">
        <div className="grades-toolbar">
          <h3>{t.listTitle}</h3>

          <div className="grades-search">
            <Search size={18} />

            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {grades.length === 0 ? (
          <div className="grades-empty">
            <Award size={40} />
            <h3>{t.emptyTitle}</h3>
            <p>{t.emptyText}</p>
          </div>
        ) : filteredGrades.length === 0 ? (
          <div className="grades-empty">
            <Search size={35} />
            <p>{t.noResults}</p>
          </div>
        ) : (
          <div className="grades-table-wrapper">
            <table className="grades-table">
              <thead>
                <tr>
                  <th>{t.colStudent}</th>
                  <th>{t.colSubject}</th>
                  <th>{t.colExam}</th>
                  <th>{t.colScore}</th>
                  <th>{t.colPercentage}</th>
                  <th>{t.colGrade}</th>
                  <th>{t.colActions}</th>
                </tr>
              </thead>

              <tbody>
                {filteredGrades.map((grade) => (
                  <tr key={grade.id}>
                    <td>{grade.studentName}</td>
                    <td>{grade.subject}</td>
                    <td>{grade.examName}</td>

                    <td>
                      {grade.score} / {grade.maxScore}
                    </td>

                    <td>{grade.percentage.toFixed(1)}%</td>

                    <td>
                      <span className="grade-result">
                        {getGrade(grade.percentage)}
                      </span>
                    </td>

                    <td>
                      <div className="grade-actions">
                        <button
                          className="edit-grade-btn"
                          onClick={() => handleEdit(grade)}
                          title={t.edit}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="delete-grade-btn"
                          onClick={() => handleDelete(grade.id)}
                          title={t.delete}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Grades;
