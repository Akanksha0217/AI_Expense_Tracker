import { useEffect, useState } from "react";
import { getAllExpenses, deleteExpense, updateExpense } from "../api/expenseAPI";
import { toast } from "react-toastify";
import { FaTrashAlt, FaEdit } from "react-icons/fa";
import "../styles/ExpenseList.css";

const ExpenseList = () => {

  const [expenses, setExpenses] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({ amount: "", description: "", date: "", category: "" });
  const [filter, setFilter] = useState({ category: "", date: "" });
  const [message, setMessage] = useState(""); 
  const [showMessage, setShowMessage] = useState(false); 



  const loadExpenses = async () => {
    const res = await getAllExpenses();
    console.log(res)
    
    const userId = JSON.parse(localStorage.getItem("user"))?._id;

const userExpenses = res.data || []; setExpenses(userExpenses);
    setExpenses(userExpenses);
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  // const handleDelete = async (id) => {
  //   await deleteExpense(id);
  //   toast.success("Expense deleted");
  //   loadExpenses();
  // };
  const handleDelete = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this expense?");
  
  if (!confirmDelete) return; 
  try {
    await deleteExpense(id);
    toast.success("Expense deleted successfully");
    loadExpenses();
  } catch (error) {
    toast.error("Failed to delete expense");
    console.error(error);
  }
};

  const startEdit = (exp) => {
    setEditId(exp._id);
    setEditData({
      amount: exp.amount,
      description: exp.description,
      date: exp.date.split("T")[0],
      category: exp.category || "",
    });
  };

 const saveEdit = async () => {
  try {
    await updateExpense(editId, editData);
    setMessage("Expense updated successfully!");
    setShowMessage(true); // show alert
    setEditId(null);
    loadExpenses();
  } catch (error) {
    setMessage("Failed to update expense");
    setShowMessage(true);
    console.error(error);
  }
};

  // Filter expenses based on selected category and date
const filteredExpenses = expenses.filter(exp => {
  const expDate = new Date(exp.date).toISOString().split("T")[0];
  const expCategory = (exp.category || "").trim().toLowerCase();
  const filterCategory = (filter.category || "").trim().toLowerCase();

  return (
    (filterCategory === "" || expCategory === filterCategory) &&
    (filter.date === "" || expDate === filter.date)
  );
});


  console.log("Filtered expenses:", filteredExpenses);

  return (
    <div className="expense-wrapper">
      <div className="expense-card">
        <h2 className="expense-title">Your Expenses</h2>

        {/* Filters */}
        <div className="filters">
          <select
            value={filter.category}
            onChange={(e) => setFilter({ ...filter, category: e.target.value })}
          >
            <option value="">All Categories</option>
            <option value="Food">Food</option>
            <option value="Bills">Bills</option>
            <option value="Transport">Transport</option>
            <option value="Other">Other</option>
          </select>

          <input
            type="date"
            value={filter.date}
            onChange={(e) => setFilter({ ...filter, date: e.target.value })}
          />

          <button onClick={() => setFilter({ category: "", date: "" })}>Clear</button>
        </div>

        <table className="expense-table">
          <thead>
            <tr>
              <th>Amount</th>
              <th>Description</th>
              <th>Category</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredExpenses.map((exp) => (
              <tr key={exp._id}>
                <td>
                  {editId === exp._id ? (
                    <input
                      value={editData.amount}
                      onChange={(e) =>
                        setEditData({ ...editData, amount: e.target.value })
                      }
                    />
                  ) : (
                    "₹ " + exp.amount
                  )}
                </td>

                <td>
                  {editId === exp._id ? (
                    <input
                      value={editData.description}
                      onChange={(e) =>
                        setEditData({ ...editData, description: e.target.value })
                      }
                    />
                  ) : (
                    exp.description
                  )}
                </td>

                <td>
                  {editId === exp._id ? (
                    <select
                      value={editData.category}
                      onChange={(e) =>
                        setEditData({ ...editData, category: e.target.value })
                      }
                    >
                      <option value="Food">Food</option>
                      <option value="Bills">Bills</option>
                      <option value="Transport">Transport</option>
                      <option value="Other">Other</option>
                    </select>
                  ) : (
                    exp.category
                  )}
                </td>

                <td>
                  {editId === exp._id ? (
                    <input
                      type="date"
                      value={editData.date}
                      onChange={(e) =>
                        setEditData({ ...editData, date: e.target.value })
                      }
                    />
                  ) : (
                    new Date(exp.date).toLocaleDateString()
                  )}
                </td>

                <td>
                  {editId === exp._id ? (
                    <button onClick={saveEdit} className="btn-save">
                      Save
                    </button>
                  ) : (
                    <>
                      <button className="btn-edit" onClick={() => startEdit(exp)}>
                        <FaEdit />
                      </button>

                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(exp._id)}
                      >
                        <FaTrashAlt />
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExpenseList;
