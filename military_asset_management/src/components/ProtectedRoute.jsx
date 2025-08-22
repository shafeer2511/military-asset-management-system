import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    // ❌ No token → redirect to login
    return <Navigate to="/login" replace />;
  }

  return children; // ✅ User is logged in → render child
};

export default ProtectedRoute;
