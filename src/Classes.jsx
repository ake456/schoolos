import { useEffect, useState } from "react";

import { Plus, Search, Pencil, Trash2, X, BookOpen, Users } from "lucide-react";

import { useTranslation } from "./i18n";
import classesText from "./locales/classes";
import "./Classes.css";

function Classes() {
  const { t, dir } = useTranslation(classesText);

  const [classes, setClasses] = useState(() => {
    const savedClasses = localStorage.getItem("schoolos_classes");
    return savedClasses ? JSON.parse(savedClasses) : [];
  });

  const [teachers] = useState(() => {
    const savedTeachers = localStorage.getItem("schoolos_teachers");
    return savedTeachers ? JSON.parse(savedTeachers) : [];
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    grade: "",
    section: "",
    capacity: "",
    teacherId: "",
  });

  useEffect(() => {
    localStorage.setItem("schoolos_classes", JSON.stringify(classes));
  }, [classes]);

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
      grade: "",
      section: "",
      capacity: "",
      teacherId: "",
    });

    setEditingId(null);
    setShowForm(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const selectedTeacher = teachers.find(
      (teacher) => String(teacher.id) === form.teacherId,
    );

    const classData = {
      ...form,
      capacity: Number(form.capacity),
      teacherName: selectedTeacher ? selectedTeacher.name : "",
    };

    if (editingId !== null) {
      setClasses((previousClasses) =>
        previousClasses.map((item) =>
          item.id === editingId ? { ...classData, id: editingId } : item,
        ),
      );
    } else {
      setClasses((previousClasses) => [
        ...previousClasses,
        {
          ...classData,
          id: Date.now(),
        },
      ]);
    }

    resetForm();
  }

  function handleEdit(item) {
    setForm({
      name: item.name,
      grade: item.grade,
      section: item.section,
      capacity: String(item.capacity),
      teacherId: item.teacherId || "",
    });

    setEditingId(item.id);
    setShowForm(true);
  }

  function handleDelete(id) {
    const confirmed = window.confirm(t.confirmDelete);

    if (confirmed) {
      setClasses((previousClasses) =>
        previousClasses.filter((item) => item.id !== id),
      );
    }
  }

  const filteredClasses = classes.filter((item) =>
    `${item.name} ${item.grade} ${item.section} ${item.teacherName}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const totalStudentsCapacity = classes.reduce(
    (total, item) => total + Number(item.capacity),
    0,
  );

  return (
    <div className="classes-page" dir={dir}>
      <div className="classes-header">
        <div>
          <h2>{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>

        <button className="add-class-btn" onClick={() => setShowForm(true)}>
          <Plus size={19} />
          {t.addClass}
        </button>
      </div>

      <div className="classes-stats">
        <div className="class-stat-card">
          <div className="class-stat-icon">
            <BookOpen size={23} />
          </div>
          <div>
            <p>{t.totalClasses}</p>
            <h3>{classes.length}</h3>
          </div>
        </div>

        <div className="class-stat-card">
          <div className="class-stat-icon">
            <Users size={23} />
          </div>
          <div>
            <p>{t.totalCapacity}</p>
            <h3>{totalStudentsCapacity}</h3>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="class-form-card">
          <div className="class-form-heading">
            <h3>{editingId !== null ? t.editClass : t.newClass}</h3>

            <button
              type="button"
              className="close-class-form"
              onClick={resetForm}
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="class-form-grid">
              <div className="class-input-group">
                <label>{t.className}</label>
                <input
                  type="text"
                  name="name"
                  placeholder={t.classNamePlaceholder}
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="class-input-group">
                <label>{t.grade}</label>
                <select
                  name="grade"
                  value={form.grade}
                  onChange={handleChange}
                  required
                >
                  <option value="">{t.selectGrade}</option>
                  {Object.entries(t.gradeLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="class-input-group">
                <label>{t.section}</label>
                <select
                  name="section"
                  value={form.section}
                  onChange={handleChange}
                  required
                >
                  <option value="">{t.selectSection}</option>
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                  <option value="D">D</option>
                </select>
              </div>

              <div className="class-input-group">
                <label>{t.capacityLabel}</label>
                <input
                  type="number"
                  name="capacity"
                  placeholder={t.capacityPlaceholder}
                  min="1"
                  value={form.capacity}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="class-input-group">
                <label>{t.responsibleTeacher}</label>
                <select
                  name="teacherId"
                  value={form.teacherId}
                  onChange={handleChange}
                >
                  <option value="">{t.noTeacherSelected}</option>

                  {teachers.map((teacher) => (
                    <option key={teacher.id} value={String(teacher.id)}>
                      {teacher.name}
                    </option>
                  ))}
                </select>

                {teachers.length === 0 && (
                  <small>{t.addTeachersFirst}</small>
                )}
              </div>
            </div>

            <div className="class-form-actions">
              <button type="submit" className="save-class-btn">
                {editingId !== null ? t.saveChanges : t.saveClass}
              </button>

              <button
                type="button"
                className="cancel-class-btn"
                onClick={resetForm}
              >
                {t.cancel}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="classes-table-card">
        <div className="classes-search">
          <Search size={19} />

          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="classes-table-wrapper">
          <table className="classes-table">
            <thead>
              <tr>
                <th>{t.className}</th>
                <th>{t.grade}</th>
                <th>{t.section}</th>
                <th>{t.colCapacity}</th>
                <th>{t.responsibleTeacher}</th>
                <th>{t.colActions}</th>
              </tr>
            </thead>

            <tbody>
              {filteredClasses.map((item) => (
                <tr key={item.id}>
                  <td className="class-name">{item.name}</td>
                  <td>{t.gradeLabels[item.grade] || item.grade}</td>
                  <td>{item.section}</td>
                  <td>
                    {item.capacity} {t.studentsUnit}
                  </td>
                  <td>
                    {item.teacherName && item.teacherName !== "غير محدد"
                      ? item.teacherName
                      : t.notSpecified}
                  </td>

                  <td>
                    <div className="class-actions">
                      <button
                        className="edit-class-btn"
                        onClick={() => handleEdit(item)}
                        title={t.edit}
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        className="delete-class-btn"
                        onClick={() => handleDelete(item.id)}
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

          {filteredClasses.length === 0 && (
            <div className="classes-empty">
              <BookOpen size={35} />
              <h3>
                {search ? t.noResults : t.noClasses}
              </h3>
              <p>
                {search ? t.tryAnotherWord : t.addFirstClass}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Classes;
