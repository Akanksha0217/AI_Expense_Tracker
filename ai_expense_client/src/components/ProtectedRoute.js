// src/components/ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  localStorage.getItem("token")
  const isLoggedIn = localStorage.getItem("token"); // check token

  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
