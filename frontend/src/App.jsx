import { useEffect, useState } from "react";
import { getTransactions, addTransaction, deleteTransaction, getCategories } from "./services/api";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    amount: "",
    type: "income",
    category: "",
    date: "",
    description: "",
  });

  useEffect(() => {
    loadTransactions();
    loadCategories();
  }, []);

  const loadTransactions = async () => {
    const data = await getTransactions();
    setTransactions(data);
  };

  const loadCategories = async () => {
    const data = await getCategories();
    setCategories(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addTransaction({
      ...form,
      amount: parseFloat(form.amount),
    });
    loadTransactions();
  };

const handleDelete = async (id) => {
  await deleteTransaction(id);
  loadTransactions();
};

const totalIncome = transactions
  .filter((t) => t.type === "income")
  .reduce((sum, t) => sum + t.amount, 0);

const totalExpense = transactions
  .filter((t) => t.type === "expense")
  .reduce((sum, t) => sum + t.amount, 0);

const balance = totalIncome - totalExpense;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Transactions</h1>
        <div style={{ marginBottom: "20px" }}>
  <h3>Dashboard</h3>
  <p>Total Income: {totalIncome}</p>
  <p>Total Expense: {totalExpense}</p>
  <p>Balance: {balance}</p>
</div>
      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Amount"
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />

        <select
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option value="">Select Category</option>

          {categories.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <input
          placeholder="Description"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <button type="submit">Add</button>
      </form>

      <hr />

      {/* LIST */}
      <ul>
        {transactions.map((t) => (
          <li key={t.id}>
            {t.amount} - {t.type} - {t.category}
            <button className="delete-btn"
  onClick={() => {
    if (window.confirm("Are you sure?")) {
      handleDelete(t.id);
    }
  }}
>
  Delete
</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
