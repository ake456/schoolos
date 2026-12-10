import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Users as UsersIcon,
  X,
  ShieldCheck,
} from "lucide-react";
import { useTranslation } from "./i18n";
import usersText from "./locales/users";
import "./Users.css";

function Users() {
  const { t, dir } = useTranslation(usersText);
  const roles = t.roles;

  const [users, setUsers] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("schoolos_users") || "[]");
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "teacher",
  });

  useEffect(() => {
    localStorage.setItem("schoolos_users", JSON.stringify(users));
  }, [users]);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function resetForm() {
    setForm({
      name: "",
      email: "",
      role: "teacher",
    });

    setEditingId(null);
    setShowForm(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (editingId !== null) {
      setUsers((previous) =>
        previous.map((user) =>
          user.id === editingId ? { ...form, id: editingId } : user,
        ),
      );
    } else {
      const newUser = {
        ...form,
        id: Date.now(),
      };

      setUsers((previous) => [...previous, newUser]);
    }

    resetForm();
  }

  function handleEdit(user) {
    setForm({
      name: user.name,
      email: user.email,
      role: user.role,
    });

    setEditingId(user.id);
    setShowForm(true);
  }

  function handleDelete(id) {
    if (window.confirm(t.confirmDelete)) {
      setUsers((previous) => previous.filter((user) => user.id !== id));
    }
  }

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email} ${roles[user.role]}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className="users-page" dir={dir}>
      <div className="users-header">
        <div>
          <h2>{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>

        <button
          className="add-user-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={19} />
          {t.addUser}
        </button>
      </div>

      <div className="users-summary">
        <UsersIcon size={28} />
        <div>
          <span>{t.totalUsers}</span>
          <h2>{users.length}</h2>
        </div>
      </div>

      {showForm && (
        <div className="user-form-card">
          <div className="user-form-header">
            <h3>
              {editingId !== null ? t.editUser : t.newUser}
            </h3>

            <button onClick={resetForm} type="button">
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="user-form-grid">
              <label>
                {t.fullName}
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t.namePlaceholder}
                  required
                />
              </label>

              <label>
                {t.email}
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="user@example.com"
                  required
                />
              </label>

              <label>
                {t.role}
                <select name="role" value={form.role} onChange={handleChange}>
                  {Object.entries(roles).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="user-form-actions">
              <button type="button" onClick={resetForm}>
                {t.cancel}
              </button>

              <button type="submit">
                {editingId !== null ? t.saveChanges : t.addUserSubmit}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="users-content">
        <div className="users-toolbar">
          <h3>{t.listTitle}</h3>

          <div className="users-search">
            <Search size={18} />
            <input
              placeholder={t.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {filteredUsers.length > 0 ? (
          <div className="users-table-wrapper">
            <table className="users-table">
              <thead>
                <tr>
                  <th>{t.colName}</th>
                  <th>{t.email}</th>
                  <th>{t.colRole}</th>
                  <th>{t.colActions}</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className="user-role">
                        <ShieldCheck size={15} />
                        {roles[user.role]}
                      </span>
                    </td>
                    <td>
                      <div className="user-actions">
                        <button onClick={() => handleEdit(user)}>
                          <Pencil size={16} />
                        </button>

                        <button onClick={() => handleDelete(user.id)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="users-empty">
            <UsersIcon size={35} />
            <h3>{t.emptyTitle}</h3>
            <p>{t.emptyText}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Users;
