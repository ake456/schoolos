import { useEffect, useState } from "react";
import { Plus, Search, Pencil, Trash2, X, Users } from "lucide-react";

import { useTranslation } from "./i18n";
import teachersText from "./locales/teachers";
import "./Teachers.css";

function Teachers() {
  const { t, dir } = useTranslation(teachersText);

  const [teachers, setTeachers] = useState(() => {
    const savedTeachers = localStorage.getItem("schoolos_teachers");
    return savedTeachers ? JSON.parse(savedTeachers) : [];
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    employeeId: "",
    subject: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    localStorage.setItem("schoolos_teachers", JSON.stringify(teachers));
  }, [teachers]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  }

  function resetForm() {
    setForm({
      name: "",
      employeeId: "",
      subject: "",
      email: "",
      phone: "",
    });

    setEditingId(null);
    setShowForm(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (editingId !== null) {
      setTeachers((previousTeachers) =>
        previousTeachers.map((teacher) =>
          teacher.id === editingId ? { ...form, id: editingId } : teacher,
        ),
      );
    } else {
      const newTeacher = {
        ...form,
        id: Date.now(),
      };

      setTeachers((previousTeachers) => [...previousTeachers, newTeacher]);
    }

    resetForm();
  }

  function handleEdit(teacher) {
    setForm({
      name: teacher.name,
      employeeId: teacher.employeeId,
      subject: teacher.subject,
      email: teacher.email,
      phone: teacher.phone,
    });

    setEditingId(teacher.id);
    setShowForm(true);
  }

  function handleDelete(id) {
    const confirmed = window.confirm(t.confirmDelete);

    if (confirmed) {
      setTeachers((previousTeachers) =>
        previousTeachers.filter((teacher) => teacher.id !== id),
      );
    }
  }

  const filteredTeachers = teachers.filter((teacher) =>
    `${teacher.name} ${teacher.employeeId} ${teacher.subject}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className="teachers-page" dir={dir}>
      <div className="teachers-header">
        <div>
          <h2>{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>

        <button className="add-teacher-btn" onClick={() => setShowForm(true)}>
          <Plus size={19} />
          {t.addTeacher}
        </button>
      </div>

      <div className="teachers-summary">
        <div className="teachers-summary-icon">
          <Users size={25} />
        </div>

        <div>
          <p>{t.totalTeachers}</p>
          <h3>{teachers.length}</h3>
        </div>
      </div>

      {showForm && (
        <div className="teacher-form-card">
          <div className="teacher-form-heading">
            <h3>
              {editingId !== null ? t.editTeacher : t.newTeacher}
            </h3>

            <button
              type="button"
              className="close-teacher-form"
              onClick={resetForm}
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="teacher-form-grid">
              <div className="teacher-input-group">
                <label>{t.teacherName}</label>
                <input
                  type="text"
                  name="name"
                  placeholder={t.teacherNamePlaceholder}
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="teacher-input-group">
                <label>{t.employeeId}</label>
                <input
                  type="text"
                  name="employeeId"
                  placeholder={t.employeeIdPlaceholder}
                  value={form.employeeId}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="teacher-input-group">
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

              <div className="teacher-input-group">
                <label>{t.email}</label>
                <input
                  type="email"
                  name="email"
                  placeholder="teacher@example.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className="teacher-input-group">
                <label>{t.phone}</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder={t.phonePlaceholder}
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="teacher-form-actions">
              <button type="submit" className="save-teacher-btn">
                {editingId !== null ? t.saveChanges : t.saveTeacher}
              </button>

              <button
                type="button"
                className="cancel-teacher-btn"
                onClick={resetForm}
              >
                {t.cancel}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="teachers-table-card">
        <div className="teachers-search">
          <Search size={19} />

          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="teachers-table-wrapper">
          <table className="teachers-table">
            <thead>
              <tr>
                <th>{t.teacherName}</th>
                <th>{t.employeeId}</th>
                <th>{t.colSubject}</th>
                <th>{t.email}</th>
                <th>{t.phone}</th>
                <th>{t.colActions}</th>
              </tr>
            </thead>

            <tbody>
              {filteredTeachers.map((teacher) => (
                <tr key={teacher.id}>
                  <td className="teacher-name">{teacher.name}</td>
                  <td>{teacher.employeeId}</td>
                  <td>{teacher.subject}</td>
                  <td>{teacher.email || "—"}</td>
                  <td>{teacher.phone || "—"}</td>

                  <td>
                    <div className="teacher-actions">
                      <button
                        className="edit-teacher-btn"
                        onClick={() => handleEdit(teacher)}
                        title={t.edit}
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        className="delete-teacher-btn"
                        onClick={() => handleDelete(teacher.id)}
                        title={t.delete}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredTeachers.length === 0 && (
            <div className="teachers-empty">
              <Users size={35} />
              <h3>
                {search ? t.noResults : t.noTeachers}
              </h3>
              <p>
                {search
                  ? t.tryAnotherName
                  : t.addFirstTeacher}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Teachers;
