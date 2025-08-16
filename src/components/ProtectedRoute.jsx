import React from "react";
import { Navigate } from "react-router-dom";


export const ProtectedRoute = ({ children }) => {
  const isAuthenticated = true; // Change this to actual auth logic
  return isAuthenticated ? children : <Navigate to="/login" />;
};
