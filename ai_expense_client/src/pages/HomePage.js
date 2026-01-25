


import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { 
  FaUserCheck, 
  FaPlusCircle, 
  FaChartPie, 
  FaRobot, 
  FaChartLine, 
  FaBrain, 
  FaBell, 
  FaTasks, 
  FaCalendarCheck, 
  FaFacebook, 
  FaTwitter, 
  FaLinkedin, 
  FaGithub 
} from "react-icons/fa";
import "../styles/home.css";
// import { FaUserCheck, FaPlusCircle, FaChartPie, FaRobot, FaChartLine, FaFacebook, FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";
const Home = () => {
  const navigate = useNavigate();
  return (
    <div style={{ fontFamily: "Poppins" }}>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark shadow-sm fixed-top" style={{ background: "#4161E54" }}>
        <div className="container">
          <a className="navbar-brand fw-bold" href="/">AI Expense Tracker</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link" href="#flow">Project Flow</a></li>
              <li className="nav-item"><a className="nav-link" href="#features">Features</a></li>
              <li className="nav-item"><a className="nav-link" href="#importance">Importance</a></li>
              <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
              <li className="nav-item ms-3">
                <a href="/login" className="btn btn-light btn-sm" onClick={() => navigate("/login")}>Login</a>
              </li>
              <li className="nav-item ms-2">
                <a href="/register" className="btn btn-warning btn-sm">Register</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center text-white" 
        style={{
          background: "linear-gradient(to right, #6a11cb, #2575fc)",
          padding: "150px 20px",
          marginTop: "56px"
        }}>
        <h1 className="fw-bold display-4">AI Expense Tracker</h1>
        <p className="fs-5 mt-3">Track, analyze, and manage your expenses smarter with AI-powered insights and predictions.</p>
        <a href="#flow" className="btn btn-warning btn-lg mt-4 me-3">See Project Flow</a>
        <a href="/login" className="btn btn-light btn-lg mt-4 me-2">Login</a>
        <a href="/register" className="btn btn-outline-light btn-lg mt-4">Register</a>
      </section>

    {/* Project Flow Section */}
<section className="container my-5" id="flow">
  <h2 className="text-center fw-bold mb-5" style={{ color: "#4b0082" }}>Project Flow</h2>

  <div className="row justify-content-center g-4 ">
    {/* Step 1 */}
    <div className="col-md-2 text-center flow-card p-4 m-3">
      <FaUserCheck size={50} className="mb-3 flow-icon" />
      <h5 className="fw-bold">User Authentication</h5>
      <p className="text-muted">Register/login → JWT token → Access Dashboard</p>
    </div>

    {/* Step 2 */}
    <div className="col-md-2 text-center flow-card p-4  m-3">
      <FaPlusCircle size={50} className="mb-3 flow-icon" />
      <h5 className="fw-bold">Add Expense</h5>
      <p className="text-muted">Enter amount & description → AI categorizes → Stores in DB</p>
    </div>

    {/* Step 3 */}
    <div className="col-md-2 text-center flow-card p-4  m-3">
      <FaChartPie size={50} className="mb-3 flow-icon" />
      <h5 className="fw-bold">Expense Analysis</h5>
      <p className="text-muted">System calculates total, category-wise, and monthly trends</p>
    </div>

    {/* Step 4 */}
    <div className="col-md-2 text-center flow-card p-4  m-3">
      <FaRobot size={50} className="mb-3 flow-icon" />
      <h5 className="fw-bold">AI Predictions</h5>
      <p className="text-muted">Predicts next month expenses & generates saving tips</p>
    </div>

    {/* Step 5 */}
    <div className="col-md-2 text-center flow-card p-4  m-3">
      <FaChartLine size={50} className="mb-3 flow-icon" />
      <h5 className="fw-bold">Visualization</h5>
      <p className="text-muted">Displays charts and summaries on dashboard</p>
    </div>
  </div>
</section>


      {/* Features Section */}
      <section className="container my-5" id="features">
        <h2 className="text-center fw-bold mb-4">Key Features</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card p-4 shadow feature-card text-center" style={{ background: "#f5f3ff" }}>
              <FaBrain className="text-primary" size={50} />
              <h4 className="mt-3">AI Categorization</h4>
              <p>Automatically detects category of expense for smarter tracking.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-4 shadow feature-card text-center" style={{ background: "#e0f7fa" }}>
              <FaChartLine className="text-success" size={50} />
              <h4 className="mt-3">Analytics & Insights</h4>
              <p>Provides summary of spending trends and category breakdowns.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-4 shadow feature-card text-center" style={{ background: "#ffe0b2" }}>
              <FaRobot className="text-danger" size={50} />
              <h4 className="mt-3">AI Predictions & Tips</h4>
              <p>Predicts future expenses and suggests ways to save money.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Importance Section */}
      <section className="container my-5" id="importance" style={{ background: "#f0f4f8", padding: "40px", borderRadius: "12px" }}>
        <h2 className="text-center fw-bold mb-4">Why This Project Is Important?</h2>
        <p className="text-center fs-5">
          Managing personal finances manually is tedious. AI automation in expense tracking saves time, prevents mistakes, and helps make smarter financial decisions.
        </p>
      </section>

      {/* Footer */}
      <footer className="text-white text-center py-4" id="footer" style={{ background: "#4b0082" }}>
        <p>Created by: Akanksha Baykar</p>
        <p>© 2026 AI Expense Tracker | All Rights Reserved</p>
        <div className="d-flex justify-content-center gap-4 mt-2">
          <FaFacebook size={28} />
          <FaLinkedin size={28} />
          <FaGithub size={28} />
        </div>
      </footer>
    </div>
  );
};

export default Home;
