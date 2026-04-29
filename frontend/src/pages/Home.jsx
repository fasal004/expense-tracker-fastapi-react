import { useEffect, useState } from "react";
import "../App.css";

import {
  getTransactions,
  getCategories,
  addTransaction,
  deleteTransaction,
  addCategory,
  updateTransaction,
} from "../services/api";

import Chart from "../components/Chart";
import Transactions from "./Transactions";

function Home() {
  const [page, setPage] = useState("dashboard");

  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [showAnalytics, setShowAnalytics] = useState(false);

  const [form, setForm] = useState({
    amount: "",
    type: "expense",
    category: "",
    date: "",
    description: "",
  });

  const [newCategory, setNewCategory] = useState("");
  const [showNewCategory, setShowNewCategory] = useState(false);

  const [filters, setFilters] = useState({
    category: "",
    date: "",
  });

  useEffect(() => {
    loadTransactions();
    loadCategories();
  }, []);

  // ---------------- API ----------------
  const loadTransactions = async () => {
    const data = await getTransactions();
    setTransactions(data);
  };

  const loadCategories = async () => {
    const data = await getCategories();
    setCategories(data);
  };

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.amount || isNaN(form.amount)) {
      alert("Enter valid amount");
      return;
    }

    const missing = [];
    if (!form.category) missing.push("category");
    if (!form.date) missing.push("date");

    if (missing.length > 0) {
      const confirmSubmit = window.confirm(
        `Submit without ${missing.join(" and ")}?`
      );
      if (!confirmSubmit) return;
    }

    const payload = {
      ...form,
      amount: parseFloat(form.amount),
    };

    if (editId) {
      await updateTransaction(editId, payload);
      alert("Updated!");
      setEditId(null);
    } else {
      await addTransaction(payload);
      alert("Added!");
    }

    setForm({
      amount: "",
      type: "expense",
      category: "",
      date: "",
      description: "",
    });

    loadTransactions();
    setShowForm(false);
  };

  // ---------------- DELETE ----------------
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this?")) return;
    await deleteTransaction(id);
    loadTransactions();
  };

  // ---------------- DASHBOARD ----------------
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  // ---------------- FILTER ----------------
  const filteredTransactions = transactions.filter((t) => {
    return (
      (filters.category === "" || t.category === filters.category) &&
      (filters.date === "" || t.date === filters.date)
    );
  });

  return (
    <div className="container fade-in">
  {/* NAV */}
  <div className="nav">
  <h1 className="logo">Expense Tracker</h1>

  {page !== "dashboard" && (
    <button className="nav-btn" onClick={() => setPage("dashboard")}>
      Home
    </button>
  )}
</div>

  {/* DASHBOARD PAGE */}
  {page === "dashboard" && (
    <>
      {/* TOP ACTIONS */}
      <div className="top-actions">
        <button onClick={() => setPage("transactions")}>
          Transactions
        </button>

        <button
          onClick={() => {
            setPage("transactions");
            setShowForm(true);
          }}
        >
          + Add Transaction
        </button>
      </div>

      {/* DASHBOARD CARDS */}
      <div className="dashboard-grid">
        <div className="card stat income">
          <h4>Income</h4>
          <p>{totalIncome}</p>
        </div>

        <div className="card stat expense">
          <h4>Expense</h4>
          <p>{totalExpense}</p>
        </div>

        <div className="card stat balance">
          <h4>Balance</h4>
          <p>{balance}</p>
        </div>
      </div>

      {/* ANALYTICS DROPDOWN */}
      <div className="card">
  <button
    className="analytics-btn"
    onClick={() => setShowAnalytics(!showAnalytics)}
  >
    📊 Analytics
  </button>

  {showAnalytics && (
    <div className="analytics-box">
      <Chart transactions={transactions} />
    </div>
  )}
</div>
    </>
  )}

      {/* TRANSACTIONS PAGE */}
      {page === "transactions" && (
        <Transactions
          transactions={transactions}
          filteredTransactions={filteredTransactions}
          categories={categories}
          form={form}
          setForm={setForm}
          handleSubmit={handleSubmit}
          handleDelete={handleDelete}
          showForm={showForm}
          setShowForm={setShowForm}
          filters={filters}
          setFilters={setFilters}
          editId={editId}
          setEditId={setEditId}
        />
      )}
    </div>
  );
}

export default Home;
