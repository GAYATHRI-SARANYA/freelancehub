import { useEffect, useState } from "react";

import SectionCard from "../../components/SectionCard";
import api from "../../lib/api";
import { useAuth } from "../auth/AuthContext";

const initialJobForm = {
  title: "",
  description: "",
  budgetMin: 1000,
  budgetMax: 5000,
  duration: "4 weeks",
  category: "Web Development",
  experienceLevel: "intermediate",
  location: "Remote",
  skillsRequired: "",
};

const initialApplication = {
  jobId: "",
  proposalText: "",
  proposedBudget: 1000,
  estimatedDuration: "2 weeks",
  contactEmail: "",
  contactPhone: "",
};

export default function JobsPage() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [profileText, setProfileText] = useState("");
  const [filters, setFilters] = useState({ search: "", category: "", experienceLevel: "" });
  const [jobForm, setJobForm] = useState(initialJobForm);
  const [applicationForm, setApplicationForm] = useState(initialApplication);

  const buildRecommendationProfile = () => {
    const skillNames = user?.skills?.map((skill) => skill.name).join(", ") || "";
    const fallbackProfile = [user?.title, user?.bio, skillNames].filter(Boolean).join(". ").trim();
    return (profileText || fallbackProfile).trim();
  };

  const loadJobs = (nextFilters = filters) =>
    api
      .get("/jobs", { params: nextFilters })
      .then((response) => setJobs(response.data.data.jobs))
      .catch((requestError) =>
        setError(requestError.response?.data?.message || "Unable to load jobs right now.")
      );

  const loadApplications = () =>
    api
      .get("/applications")
      .then((response) => setApplications(response.data.data.applications))
      .catch(() => setApplications([]));

  useEffect(() => {
    loadJobs(filters);
    if (user) {
      loadApplications();
    }
  }, [user]);

  const submitJob = async (event) => {
    event.preventDefault();
    try {
      setError("");
      setMessage("");
      const response = await api.post("/jobs", {
        ...jobForm,
        budgetMin: Number(jobForm.budgetMin),
        budgetMax: Number(jobForm.budgetMax),
        skillsRequired: jobForm.skillsRequired
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
      });
      setJobForm(initialJobForm);
      setMessage(
        `Job posted successfully. Fraud review: ${response.data.data.fraudReview.risk_label} risk.`
      );
      loadJobs(filters);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to post the job right now.");
    }
  };

  const submitApplication = async (event) => {
    event.preventDefault();
    try {
      setError("");
      setMessage("");
      await api.post("/applications", {
        ...applicationForm,
        proposedBudget: Number(applicationForm.proposedBudget),
      });
      setApplicationForm(initialApplication);
      setMessage("Application submitted with AI skill extraction.");
      loadApplications();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to submit the application. Check the proposal length and selected job."
      );
    }
  };

  const updateApplicationStatus = async (applicationId, status) => {
    try {
      setError("");
      setMessage("");
      await api.patch(`/applications/${applicationId}/status`, { status });
      setMessage(`Application ${status} successfully.`);
      loadApplications();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to update application status.");
    }
  };

  const fetchRecommendations = async () => {
    const candidateProfile = buildRecommendationProfile();

    if (candidateProfile.length < 5) {
      setRecommendations([]);
      setError("Add a short profile summary, title, bio, or skills before requesting AI recommendations.");
      return;
    }

    try {
      setError("");
      const response = await api.post("/ai/recommend-jobs", {
        profile_text: candidateProfile,
      });
      setRecommendations(response.data.data.recommendations || []);
    } catch (requestError) {
      setRecommendations([]);
      setError(requestError.response?.data?.message || "Unable to generate AI recommendations right now.");
    }
  };

  return (
    <div className="page-grid">
      <SectionCard title="Search Jobs" subtitle="Filters + AI Matching">
        <div className="stack">
          <div className="inline-grid inline-grid--triple">
            <input
              placeholder="Search title, description, or skill"
              value={filters.search}
              onChange={(event) => setFilters({ ...filters, search: event.target.value })}
            />
            <input
              placeholder="Category"
              value={filters.category}
              onChange={(event) => setFilters({ ...filters, category: event.target.value })}
            />
            <input
              placeholder="Experience level"
              value={filters.experienceLevel}
              onChange={(event) => setFilters({ ...filters, experienceLevel: event.target.value })}
            />
          </div>
          <div className="button-row">
            <button className="primary-button" type="button" onClick={() => loadJobs(filters)}>
              Apply filters
            </button>
            {user?.role === "freelancer" ? (
              <button className="ghost-button" type="button" onClick={fetchRecommendations}>
                Get AI recommendations
              </button>
            ) : null}
          </div>
          {user?.role === "freelancer" ? (
            <textarea
              placeholder="Optional: describe your profile for better recommendations"
              value={profileText}
              onChange={(event) => setProfileText(event.target.value)}
            />
          ) : null}
          {recommendations.length ? (
            <div className="stack">
              {recommendations.map((recommendation) => (
                <article className="item-card" key={recommendation.job_id}>
                  <div>
                    <h3>{recommendation.title}</h3>
                    <p>{recommendation.category}</p>
                  </div>
                  <strong>{Math.round(recommendation.score * 100)}% fit</strong>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </SectionCard>

      <SectionCard title="Active Jobs" subtitle="Marketplace">
        <div className="stack">
          {jobs.map((job) => (
            <article key={job._id} className="item-card">
              <div>
                <h3>{job.title}</h3>
                <p>{job.description.slice(0, 140)}...</p>
                <div className="tag-row">
                  {job.skillsRequired.map((skill) => (
                    <span className="tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <strong>
                Rs. {job.budgetMin} - Rs. {job.budgetMax}
              </strong>
            </article>
          ))}
        </div>
      </SectionCard>

      {user?.role === "client" ? (
        <SectionCard title="Post a Job" subtitle="Hiring">
          <form className="stack" onSubmit={submitJob}>
            <input
              placeholder="Job title"
              value={jobForm.title}
              onChange={(event) => setJobForm({ ...jobForm, title: event.target.value })}
            />
            <textarea
              placeholder="Describe the project"
              value={jobForm.description}
              onChange={(event) => setJobForm({ ...jobForm, description: event.target.value })}
            />
            <div className="inline-grid">
              <input
                type="number"
                value={jobForm.budgetMin}
                onChange={(event) => setJobForm({ ...jobForm, budgetMin: event.target.value })}
              />
              <input
                type="number"
                value={jobForm.budgetMax}
                onChange={(event) => setJobForm({ ...jobForm, budgetMax: event.target.value })}
              />
            </div>
            <input
              placeholder="Skills required"
              value={jobForm.skillsRequired}
              onChange={(event) => setJobForm({ ...jobForm, skillsRequired: event.target.value })}
            />
            <button className="primary-button" type="submit">
              Publish with fraud screening
            </button>
          </form>
        </SectionCard>
      ) : (
        <SectionCard title="Apply to a Job" subtitle="Freelancer Flow">
          <form className="stack" onSubmit={submitApplication}>
            <select
              value={applicationForm.jobId}
              onChange={(event) =>
                setApplicationForm({ ...applicationForm, jobId: event.target.value })
              }
            >
              <option value="">Select a job</option>
              {jobs.map((job) => (
                <option key={job._id} value={job._id}>
                  {job.title}
                </option>
              ))}
            </select>
            <textarea
              placeholder="Your proposal"
              value={applicationForm.proposalText}
              onChange={(event) =>
                setApplicationForm({ ...applicationForm, proposalText: event.target.value })
              }
            />
            <input
              type="email"
              placeholder="Contact email"
              value={applicationForm.contactEmail}
              onChange={(event) =>
                setApplicationForm({ ...applicationForm, contactEmail: event.target.value })
              }
            />
            <input
              type="tel"
              placeholder="Phone number"
              value={applicationForm.contactPhone}
              onChange={(event) =>
                setApplicationForm({ ...applicationForm, contactPhone: event.target.value })
              }
            />
            <input
              type="number"
              value={applicationForm.proposedBudget}
              onChange={(event) =>
                setApplicationForm({ ...applicationForm, proposedBudget: event.target.value })
              }
            />
            <button className="primary-button" type="submit">
              Submit application
            </button>
          </form>
        </SectionCard>
      )}

      {message ? <p className="success-banner">{message}</p> : null}
      {error ? <p className="error-text">{error}</p> : null}

      <SectionCard
        title={user?.role === "client" ? "Applications Received" : "My Applications"}
        subtitle="Submission Pipeline"
      >
        <div className="stack">
          {applications.length ? (
            applications.map((application) => (
              <article key={application._id} className="item-card">
                <div>
                  <h3>{application.job?.title || "Application"}</h3>
                  <p>
                    {user?.role === "client"
                      ? application.freelancer?.name || "Freelancer"
                      : application.status}
                  </p>
                  <small>AI match: {Math.round((application.aiMatchScore || 0) * 100)}%</small>
                  {user?.role === "client" ? (
                    <>
                      <p className="contact-line">Email: {application.contactEmail || "-"}</p>
                      <p className="contact-line">Phone: {application.contactPhone || "-"}</p>
                      <p className="status-pill">Status: {application.status}</p>
                    </>
                  ) : null}
                </div>
                <div className="application-meta">
                  <strong>Rs. {application.proposedBudget}</strong>
                  {user?.role === "client" && application.status === "pending" ? (
                    <div className="button-row button-row--compact">
                      <button
                        className="primary-button"
                        type="button"
                        onClick={() => updateApplicationStatus(application._id, "accepted")}
                      >
                        Accept
                      </button>
                      <button
                        className="ghost-button ghost-button--danger"
                        type="button"
                        onClick={() => updateApplicationStatus(application._id, "rejected")}
                      >
                        Reject
                      </button>
                    </div>
                  ) : null}
                </div>
              </article>
            ))
          ) : (
            <p>No applications yet.</p>
          )}
        </div>
      </SectionCard>
    </div>
  );
}
