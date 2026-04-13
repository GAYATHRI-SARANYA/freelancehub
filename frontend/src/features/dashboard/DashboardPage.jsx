import { useEffect, useState } from "react";

import SectionCard from "../../components/SectionCard";
import api from "../../lib/api";
import { useAuth } from "../auth/AuthContext";

export default function DashboardPage() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/dashboard/summary")
      .then((response) => setSummary(response.data.data))
      .catch((requestError) => {
        setError(requestError.response?.data?.message || "Unable to load dashboard data.");
      });
  }, []);

  return (
    <div className="page-grid">
      <SectionCard
        title={`Welcome back, ${user?.name?.split(" ")[0] || "there"}`}
        subtitle="Control Center"
      >
        <div className="metric-grid">
          <div className="metric-card">
            <span>Total Jobs</span>
            <strong>{summary?.metrics?.totalJobs ?? "..."}</strong>
          </div>
          <div className="metric-card">
            <span>Total Applications</span>
            <strong>{summary?.metrics?.totalApplications ?? "..."}</strong>
          </div>
          <div className="metric-card">
            <span>Paid Volume</span>
            <strong>Rs. {summary?.metrics?.totalEarnings ?? "..."}</strong>
          </div>
          <div className="metric-card">
            <span>Profile Health</span>
            <strong>{summary?.metrics?.profileCompleteness ?? "..."}%</strong>
          </div>
          <div className="metric-card">
            <span>Active Contracts</span>
            <strong>{summary?.metrics?.activeContracts ?? "..."}</strong>
          </div>
        </div>
      </SectionCard>

      {error ? <p className="error-text">{error}</p> : null}

      <SectionCard title="Recent Jobs" subtitle="Marketplace">
        <div className="stack">
          {summary?.recentJobs?.map((job) => (
            <article key={job._id} className="item-card">
              <div>
                <h3>{job.title}</h3>
                <p>{job.category}</p>
              </div>
              <strong>
                Rs. {job.budgetMin} - Rs. {job.budgetMax}
              </strong>
            </article>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Recent Applications" subtitle="Pipeline">
        <div className="stack">
          {summary?.recentApplications?.map((application) => (
            <article key={application._id} className="item-card">
              <div>
                <h3>{application.job?.title || "Application"}</h3>
                <p>{application.status}</p>
              </div>
              <strong>Rs. {application.job?.budgetMin || 0}</strong>
            </article>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
