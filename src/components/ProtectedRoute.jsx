import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const session = localStorage.getItem("ticketapp_session");
  return session ? children : <Navigate to="/auth/login" replace />;
};

export default ProtectedRoute;
