import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Wallet,
  Users,
  CheckCircle,
  Clock,
} from "lucide-react";
import { useTranslation, getCurrency, formatCurrency } from "./i18n";
import financeText from "./locales/finance";
import "./Finance.css";

// إنشاء معرّف فريد للعمليات والإشعارات
function createId() {
  return Date.now();
}

function Finance() {
  const { t, dir, language } = useTranslation(financeText);
  const currency = getCurrency();
  const formatMoney = (amount) => formatCurrency(amount, language, currency);

  const [students] = useState(() => {
    return JSON.parse(localStorage.getItem("schoolos_students") || "[]");
  });

  const [payments, setPayments] = useState(() => {
    return JSON.parse(localStorage.getItem("schoolos_payments") || "[]");
  });

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    studentId: "",
    description: "",
    amount: "",
    paid: "",
    date: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    localStorage.setItem("schoolos_payments", JSON.stringify(payments));
  }, [payments]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm({
      studentId: "",
      description: "",
      amount: "",
      paid: "",
      date: new Date().toISOString().split("T")[0],
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const amount = Number(form.amount);
    const paid = Number(form.paid);

    if (
      !form.studentId ||
      !form.description.trim() ||
      amount <= 0 ||
      paid < 0 ||
      paid > amount
    ) {
      alert(t.invalidData);
      return;
    }

    const student = students.find(
      (item) => String(item.id) === String(form.studentId),
    );

    if (!student) {
      alert(t.studentNotFound);
      return;
    }

    const paymentData = {
      id: editingId || createId(),
      studentId: form.studentId,
      studentName: student.name,
      description: form.description.trim(),
      amount,
      paid,
      remaining: amount - paid,
      date: form.date,
    };

    if (editingId) {
      setPayments((previous) =>
        previous.map((item) => (item.id === editingId ? paymentData : item)),
      );
    } else {
      setPayments((previous) => [...previous, paymentData]);

      // إنشاء إشعار عند إضافة مصروف
      try {
        const notifications = JSON.parse(
          localStorage.getItem("schoolos_notifications") || "[]",
        );

        notifications.unshift({
          id: createId(),
          type: "finance",
          kind: "feeAdded",
          params: { name: student.name, amount, currency },
          title: t.notificationTitle,
          message: t.notificationMessage(
            student.name,
            formatCurrency(amount, language, currency),
          ),
          date: new Date().toISOString(),
          read: false,
        });

        if (paymentData.remaining > 0) {
          notifications.unshift({
            id: createId() + 1,
            type: "warning",
            kind: "feeDue",
            params: {
              name: student.name,
              amount: paymentData.remaining,
              currency,
            },
            title: t.dueTitle,
            message: t.dueMessage(
              student.name,
              formatCurrency(paymentData.remaining, language, currency),
            ),
            date: new Date().toISOString(),
            read: false,
          });
        }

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
  };

  const handleEdit = (payment) => {
    setForm({
      studentId: payment.studentId,
      description: payment.description,
      amount: String(payment.amount),
      paid: String(payment.paid),
      date: payment.date,
    });

    setEditingId(payment.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm(t.confirmDelete)) {
      setPayments((previous) => previous.filter((item) => item.id !== id));
    }
  };

  const filteredPayments = payments.filter((payment) => {
    const searchText = search.toLowerCase();

    return (
      payment.studentName?.toLowerCase().includes(searchText) ||
      payment.description?.toLowerCase().includes(searchText)
    );
  });

  const totalAmount = payments.reduce(
    (sum, item) => sum + Number(item.amount),
    0,
  );

  const totalPaid = payments.reduce((sum, item) => sum + Number(item.paid), 0);

  const totalRemaining = totalAmount - totalPaid;

  const getStatus = (payment) => {
    if (payment.remaining === 0) return t.statusPaid;
    if (payment.paid > 0) return t.statusPartial;
    return t.statusUnpaid;
  };

  return (
    <div className="finance-page" dir={dir}>
      <div className="finance-header">
        <div>
          <h2>{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>

        <button
          className="add-payment-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          {t.addPayment}
        </button>
      </div>

      <div className="finance-stats">
        <div className="finance-stat-card">
          <Wallet size={25} />
          <div>
            <span>{t.totalExpenses}</span>
            <strong>{formatMoney(totalAmount)}</strong>
          </div>
        </div>

        <div className="finance-stat-card">
          <CheckCircle size={25} />
          <div>
            <span>{t.totalPaid}</span>
            <strong>{formatMoney(totalPaid)}</strong>
          </div>
        </div>

        <div className="finance-stat-card">
          <Clock size={25} />
          <div>
            <span>{t.remainingAmount}</span>
            <strong>{formatMoney(totalRemaining)}</strong>
          </div>
        </div>

        <div className="finance-stat-card">
          <Users size={25} />
          <div>
            <span>{t.paymentsCount}</span>
            <strong>{payments.length}</strong>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="finance-form-card">
          <div className="finance-form-heading">
            <h3>{editingId ? t.editPayment : t.newPayment}</h3>

            <button type="button" onClick={resetForm}>
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="finance-form-grid">
              <div className="finance-input-group">
                <label>{t.student}</label>
                <select
                  name="studentId"
                  value={form.studentId}
                  onChange={handleChange}
                  required
                >
                  <option value="">{t.selectStudent}</option>
                  {students.map((student) => (
                    <option key={student.id} value={student.id}>
                      {student.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="finance-input-group">
                <label>{t.description}</label>
                <input
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder={t.descriptionPlaceholder}
                  required
                />
              </div>

              <div className="finance-input-group">
                <label>
                  {t.requiredAmount} ({currency})
                </label>
                <input
                  type="number"
                  name="amount"
                  min="0.01"
                  step="0.01"
                  value={form.amount}
                  onChange={handleChange}
                  placeholder={t.requiredPlaceholder}
                  required
                />
              </div>

              <div className="finance-input-group">
                <label>
                  {t.paidAmount} ({currency})
                </label>
                <input
                  type="number"
                  name="paid"
                  min="0"
                  step="0.01"
                  value={form.paid}
                  onChange={handleChange}
                  placeholder={t.paidPlaceholder}
                  required
                />
              </div>

              <div className="finance-input-group">
                <label>{t.paymentDate}</label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="finance-form-actions">
              <button type="submit" className="save-payment-btn">
                {editingId ? t.saveChanges : t.savePayment}
              </button>

              <button
                type="button"
                className="cancel-payment-btn"
                onClick={resetForm}
              >
                {t.cancel}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="finance-content">
        <div className="finance-toolbar">
          <h3>{t.listTitle}</h3>

          <div className="finance-search">
            <Search size={18} />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {filteredPayments.length > 0 ? (
          <div className="finance-table-wrapper">
            <table className="finance-table">
              <thead>
                <tr>
                  <th>{t.student}</th>
                  <th>{t.description}</th>
                  <th>{t.colRequired}</th>
                  <th>{t.colPaid}</th>
                  <th>{t.colRemaining}</th>
                  <th>{t.colStatus}</th>
                  <th>{t.colDate}</th>
                  <th>{t.colActions}</th>
                </tr>
              </thead>

              <tbody>
                {filteredPayments.map((payment) => (
                  <tr key={payment.id}>
                    <td>{payment.studentName}</td>
                    <td>{payment.description}</td>
                    <td>{formatMoney(payment.amount)}</td>
                    <td>{formatMoney(payment.paid)}</td>
                    <td>{formatMoney(payment.remaining)}</td>
                    <td>
                      <span
                        className={`payment-status ${
                          payment.remaining === 0
                            ? "paid"
                            : payment.paid > 0
                              ? "partial"
                              : "unpaid"
                        }`}
                      >
                        {getStatus(payment)}
                      </span>
                    </td>
                    <td>{payment.date}</td>
                    <td>
                      <div className="finance-actions">
                        <button
                          className="edit-payment-btn"
                          onClick={() => handleEdit(payment)}
                          title={t.edit}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="delete-payment-btn"
                          onClick={() => handleDelete(payment.id)}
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
        ) : (
          <div className="finance-empty">
            <Wallet size={40} />
            <h3>{search ? t.noResults : t.noPayments}</h3>
            <p>{search ? t.tryAnotherWord : t.addFirstPayment}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Finance;
