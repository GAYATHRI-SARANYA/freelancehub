import { Navigate, Route, Routes } from "react-router-dom";

import Layout from "../components/Layout";
import ProtectedRoute from "../components/ProtectedRoute";
import AuthPage from "../features/auth/AuthPage";
import DashboardPage from "../features/dashboard/DashboardPage";
import JobsPage from "../features/jobs/JobsPage";
import PaymentsPage from "../features/payments/PaymentsPage";
import AiToolkitPage from "../features/ai/AiToolkitPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AuthPage />} />
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="jobs" element={<JobsPage />} />
        <Route path="payments" element={<PaymentsPage />} />
        <Route path="ai" element={<AiToolkitPage />} />
      </Route>
    </Routes>
  );
}

