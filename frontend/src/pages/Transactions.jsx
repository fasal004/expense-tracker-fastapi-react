import { useState } from "react";
import {
  addTransaction,
  deleteTransaction,
  addCategory,
} from "../services/api";

function Transactions({
  filteredTransactions,
  categories,
  showForm,
  setShowForm,
  loadTransactions,
}) {
  // ---------------- FORM STATE ----------------
  const [form, setForm] = useState({
    amount: "",
    type: "expense",
    category: "",
    date: "",
    description: "",
  });

  // ---------------- CATEGORY STATE ----------------
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [newCategory, setNewCategory] = useState("");

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.amount) {
      alert("Amount is required");
      return;
    }

    await addTransaction({
      ...form,
      amount: parseFloat(form.amount),
    });

    alert("Transaction added!");

    setForm({
      amount: "",
      type: "expense",
      category: "",
      date: "",
      description: "",
    });

    setShowForm(false);
    loadTransactions();
  };

  // ---------------- DELETE ----------------
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this transaction?")) return;

    await deleteTransaction(id);
    loadTransactions();
  };

  // ---------------- ADD CATEGORY ----------------
  const handleAddCategory = async () => {
    if (!newCategory.trim()) return;

    await addCategory({ name: newCategory });

    setForm({ ...form, category: newCategory });
    setNewCategory("");
    setShowNewCategory(false);
    loadTransactions();
  };

  return (
    <>
      {/* ADD TRANSACTION */}
      <div className="card">
        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? "Close" : "+ Add Transaction"}
        </button>

        {showForm && (
          <form onSubmit={handleSubmit}>
            <input
              placeholder="Amount"
              value={form.amount}
              onChange={(e) =>
                setForm({ ...form, amount: e.target.value })
              }
            />

            {/* TYPE TOGGLE */}
            <div className="type-toggle">
              <button
                type="button"
                className={form.type === "expense" ? "active" : ""}
                onClick={() =>
                  setForm({ ...form, type: "expense" })
                }
              >
                Expense
              </button>

              <button
                type="button"
                className={form.type === "income" ? "active" : ""}
                onClick={() =>
                  setForm({ ...form, type: "income" })
                }
              >
                Income
              </button>
            </div>

            {/* CATEGORY */}
            <select
              value={form.category}
              onChange={(e) => {
                if (e.target.value === "__new__") {
                  setShowNewCategory(true);
                } else {
                  setShowNewCategory(false);
                  setForm({ ...form, category: e.target.value });
                }
              }}
            >
              <option value="">Select Category</option>

              {categories &&
                categories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}

              <option value="__new__">+ Add New Category</option>
            </select>

            {/* NEW CATEGORY INPUT */}
            {showNewCategory && (
              <div className="category-row">
                <input
                  placeholder="New category"
                  value={newCategory}
                  onChange={(e) =>
                    setNewCategory(e.target.value)
                  }
                />

                <button type="button" onClick={handleAddCategory}>
                  Add
                </button>
              </div>
            )}

            <input
              type="date"
              value={form.date}
              onChange={(e) =>
                setForm({ ...form, date: e.target.value })
              }
            />

            <input
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: e.target.value,
                })
              }
            />

            <button type="submit">Save Transaction</button>
          </form>
        )}
      </div>

      {/* TRANSACTIONS LIST */}
      <div className="card">
        <h3>Transactions</h3>

        {filteredTransactions.length === 0 ? (
          <p>No transactions yet</p>
        ) : (
          <ul>
            {filteredTransactions.map((t) => (
              <li key={t.id}>
                <span>
                  {t.amount} - {t.type} - {t.category}
                </span>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(t.id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export default Transactions;
