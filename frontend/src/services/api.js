const BASE_URL = "http://127.0.0.1:8000";

export const getTransactions = async () => {
  const res = await fetch(`${BASE_URL}/transactions`);
  return res.json();
};

export const addTransaction = async (data) => {
  const res = await fetch(`${BASE_URL}/transactions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

export const getCategories = async () => {
  const res = await fetch("http://127.0.0.1:8000/categories");
  return res.json();
};

export const deleteTransaction = async (id) => {
  await fetch(`http://127.0.0.1:8000/transactions/${id}`, {
    method: "DELETE",
  });
};