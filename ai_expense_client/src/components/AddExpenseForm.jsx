import { useState } from "react";
import { addExpense } from "../api/expenseAPI";
import "../styles/AddExpenseForm.css"

function AddExpenseForm({ refreshData = () => {} }) {
  const user = JSON.parse(localStorage.getItem("user")); // stored after login

  const [form, setForm] = useState({
    amount: "",
    description: "",
    date: "",
     userId: user?._id
  });
  const [success, setSuccess] = useState(false); // for alert

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addExpense(form);
      setSuccess(true); // show success alert
      if (typeof refreshData === "function") {
        refreshData();
      }
      setForm({ amount: "", description: "", date: "" });

      // Hide alert after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error("Error adding expense:", error.message);
    }
  };

  return (
    <div className="ai-bg">
    <div className="card p-4 modern-card">
      <h3 className="form-title">Add New Expense</h3>

      {success && <div className="success-alert">Expense added successfully! ✅</div>}

      <form onSubmit={handleSubmit} className="expense-form">
        <input
          type="number"
          name="amount"
          className="form-control"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="description"
          className="form-control"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          className="form-control"
          value={form.date}
          onChange={handleChange}
          required
        />

        <button type="submit" className="btn-submit">
          Add Expense
        </button>
      </form>
      </div>
    
    </div>
  );
}

export default AddExpenseForm;
