import { useEffect, useState } from "react";
import {
  FaSignOutAlt,
  FaPlus,
  FaCalendarAlt,
  FaUser,
} from "react-icons/fa";
import { getAllExpenses } from "../api/expenseAPI";


import "../styles/Dashboard.css";
import { useNavigate } from "react-router-dom";
import { getUserInfo } from "../api/userAPI";

import Overview from "../components/overview";
import ExpenseList from "../components/ExpenseList";
import AddExpenseForm from "../components/AddExpenseForm";
import Analytics from "../components/Analytics";
import AISuggestions from "../components/AISuggestions"


const DashboardNavbar = () => {
 const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const [activePage, setActivePage] = useState("Overview");
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState([]);
  const [expensesLoading, setExpensesLoading] = useState(true);


  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/", { replace: true });
  }

  async function fetchUser() {
    try {
      const res = await getUserInfo();
      if (res.data.success) {
        setUser(res.data.user);
      }
    } catch (error) {
      console.error("Fetch user error:", error.message);
    }
  }
<div className="user-info">
  Welcome, {user?.name || "User"}!
</div>

  // useEffect(() => {
  //   fetchUser();
  // }, []);

//   useEffect(() => {
//      fetchUser();
//   async function fetchExpenses() {
//     try {
//       const res = await getAllExpenses(); // your existing API
//       if (res.data.success) {
//         setExpenses(res.data.expenses);
//       }
//     } catch (err) {
//       console.error("Error fetching expenses:", err.message);
//     }
//   }
//   fetchExpenses();
// }, []);
useEffect(() => {
  fetchUser();
  async function fetchExpenses() {
    try {
      const res = await getAllExpenses();
      if (res.data.success) {
        setExpenses(res.data.expenses);
      }
    } catch (err) {
      console.error("Error fetching expenses:", err.message);
    } finally {
      setExpensesLoading(false);
    }
  }
  fetchExpenses();
}, []);

  const renderContent = () => {
    switch (activePage) {
      case "Overview":
        return <Overview />;
      case "ExpenseList":
        return <ExpenseList />;
      case "AddExpenseForm":
        return <AddExpenseForm />;
      case "Analytics":
        return <Analytics />;
       case "AISuggestions":
         console.log("Passing expenses to AI:", expenses);
      return <AISuggestions expenses={expenses} />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="main-layout">

      {/* ========== TOP NAVBAR ========== */}
      <nav className="top-navbar shadow">
        <div className="nav-left">
          <h3 className="brand-name">AI Expense Tracker</h3>
        </div>

        <div className="nav-center">
          <NavBtn 
            icon={<FaUser />} 
            label="Overview" 
            active={activePage === "Overview"} 
            onClick={() => setActivePage("Overview")} 
          />

          <NavBtn 
            icon={<FaPlus />} 
            label="ExpenseList" 
            active={activePage === "ExpenseList"} 
            onClick={() => setActivePage("ExpenseList")} 
          />

          <NavBtn 
            icon={<FaCalendarAlt />} 
            label="Add Expense" 
            active={activePage === "AddExpenseForm"} 
            onClick={() => setActivePage("AddExpenseForm")} 
          />
          <NavBtn 
  icon={<FaCalendarAlt />} 
  label="Analytics" 
  active={activePage === "Analytics"} 
  onClick={() => setActivePage("Analytics")} 
/>
<NavBtn 
  icon={<FaUser />} 
  label="AI Suggestions" 
  active={activePage === "AISuggestions"} 
  onClick={() => setActivePage("AISuggestions")} 
/>
   
        </div>

        <div className="nav-right">
          <button className="logout-btn" onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </nav>

      {/* Content Section */}
      <div className="content-body">{renderContent()}</div>
    </div>
  );
};

const NavBtn = ({ label, icon, onClick, active }) => (
  <button className={`nav-btn ${active ? "active" : ""}`} onClick={onClick}>
    {icon} <span>{label}</span>
  </button>
);

export default DashboardNavbar;
