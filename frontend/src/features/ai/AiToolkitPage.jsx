import { useState } from "react";

import SectionCard from "../../components/SectionCard";
import api from "../../lib/api";
import { useAuth } from "../auth/AuthContext";

export default function AiToolkitPage() {
  const { user } = useAuth();
  const [profileText, setProfileText] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [chatMessage, setChatMessage] = useState("");
  const [proposalJob, setProposalJob] = useState("");
  const [fraudPayload, setFraudPayload] = useState({
    job_description: "",
    budget_min: 10000,
    budget_max: 50000,
  });
  const [outputs, setOutputs] = useState({});
  const [error, setError] = useState("");

  const callApi = async (path, payload, key) => {
    try {
      setError("");
      const response = await api.post(path, payload);
      setOutputs((current) => ({ ...current, [key]: response.data.data }));
    } catch (requestError) {
      setError(requestError.response?.data?.message || "AI request failed.");
    }
  };

  return (
    <div className="page-grid">
      {error ? <p className="error-text">{error}</p> : null}
      <SectionCard title="Job Recommendations" subtitle="SBERT Similarity">
        <textarea
          placeholder="Paste freelancer profile or resume summary"
          value={profileText}
          onChange={(event) => setProfileText(event.target.value)}
        />
        <button
          className="primary-button"
          onClick={() => callApi("/ai/recommend-jobs", { profile_text: profileText }, "recommendations")}
        >
          Match jobs
        </button>
        <pre className="output-box">{JSON.stringify(outputs.recommendations, null, 2)}</pre>
      </SectionCard>

      <SectionCard title="Resume Parser" subtitle="Skill Extraction">
        <textarea
          placeholder="Paste resume text"
          value={resumeText}
          onChange={(event) => setResumeText(event.target.value)}
        />
        <button
          className="primary-button"
          onClick={() =>
            callApi(
              "/ai/resume-parse",
              { resume_text: resumeText, target_skills: ["React", "Node.js", "MongoDB", "Python"] },
              "resume"
            )
          }
        >
          Extract skills
        </button>
        <pre className="output-box">{JSON.stringify(outputs.resume, null, 2)}</pre>
      </SectionCard>

      <SectionCard title="Proposal Generator" subtitle="AI Drafting">
        <textarea
          placeholder="Paste target job description"
          value={proposalJob}
          onChange={(event) => setProposalJob(event.target.value)}
        />
        <button
          className="primary-button"
          onClick={() =>
            callApi(
              "/ai/generate-proposal",
              {
                freelancer_name: user?.name || "Freelancer",
                job_title: "Custom Job",
                job_description: proposalJob,
                freelancer_skills: user?.skills?.map((skill) => skill.name) || ["React", "Node.js"],
                tone: "confident",
              },
              "proposal"
            )
          }
        >
          Draft proposal
        </button>
        <pre className="output-box">{JSON.stringify(outputs.proposal, null, 2)}</pre>
      </SectionCard>

      <SectionCard title="Support Chatbot" subtitle="User Assistance">
        <textarea
          placeholder="Ask about hiring, applying, payments, or profiles"
          value={chatMessage}
          onChange={(event) => setChatMessage(event.target.value)}
        />
        <button
          className="primary-button"
          onClick={() =>
            callApi(
              "/ai/chatbot",
              { message: chatMessage, user_role: user?.role || "freelancer" },
              "chatbot"
            )
          }
        >
          Ask assistant
        </button>
        <pre className="output-box">{JSON.stringify(outputs.chatbot, null, 2)}</pre>
      </SectionCard>

      <SectionCard title="Fraud Detection" subtitle="Risk Scoring">
        <textarea
          placeholder="Paste a job description to assess risk"
          value={fraudPayload.job_description}
          onChange={(event) =>
            setFraudPayload((current) => ({ ...current, job_description: event.target.value }))
          }
        />
        <div className="inline-grid">
          <input
            type="number"
            value={fraudPayload.budget_min}
            onChange={(event) =>
              setFraudPayload((current) => ({
                ...current,
                budget_min: Number(event.target.value),
              }))
            }
          />
          <input
            type="number"
            value={fraudPayload.budget_max}
            onChange={(event) =>
              setFraudPayload((current) => ({
                ...current,
                budget_max: Number(event.target.value),
              }))
            }
          />
        </div>
        <button
          className="primary-button"
          onClick={() => callApi("/ai/fraud-detect", fraudPayload, "fraud")}
        >
          Evaluate risk
        </button>
        <pre className="output-box">{JSON.stringify(outputs.fraud, null, 2)}</pre>
      </SectionCard>
    </div>
  );
}
