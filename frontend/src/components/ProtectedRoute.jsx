import { Navigate } from "react-router-dom";

import { useAuth } from "../features/auth/AuthContext";

export default function ProtectedRoute({ children }) {
  const { token } = useAuth();

  if (!token) {
    return <Navigate to="/" replace />;
  }

  return children;
}

