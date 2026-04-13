import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "./AuthContext";

const defaultRegister = {
  name: "",
  email: "",
  password: "",
  role: "freelancer",
  title: "",
  bio: "",
  company: "",
  hourlyRate: 0,
  skills: [],
};

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const [registerForm, setRegisterForm] = useState(defaultRegister);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [skills, setSkills] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      if (mode === "register") {
        await login(
          {
            ...registerForm,
            hourlyRate: Number(registerForm.hourlyRate || 0),
            skills: skills
              .split(",")
              .map((skill) => skill.trim())
              .filter(Boolean)
              .map((skill) => ({ name: skill, level: "intermediate" })),
          },
          "register"
        );
      } else {
        await login(loginForm, "login");
      }

      navigate("/app/dashboard");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to continue");
    }
  };

  return (
    <div className="auth-page">
      <div className="hero-panel">
        <p className="eyebrow">AI-first Freelancing Marketplace</p>
        <h1>FreelanceHub connects talent, clients, and intelligent automation.</h1>
        <p>
          Post work, match faster with SBERT recommendations, parse resumes, generate proposals,
          detect risky jobs, and handle Razorpay payments from one platform.
        </p>
      </div>

      <form className="auth-card" onSubmit={submit}>
        <div className="mode-toggle">
          <button
            type="button"
            className={mode === "login" ? "active" : ""}
            onClick={() => setMode("login")}
          >
            Sign in
          </button>
          <button
            type="button"
            className={mode === "register" ? "active" : ""}
            onClick={() => setMode("register")}
          >
            Create account
          </button>
        </div>

        {mode === "register" ? (
          <>
            <input
              placeholder="Full name"
              value={registerForm.name}
              onChange={(event) => setRegisterForm({ ...registerForm, name: event.target.value })}
            />
            <input
              placeholder="Email"
              type="email"
              value={registerForm.email}
              onChange={(event) => setRegisterForm({ ...registerForm, email: event.target.value })}
            />
            <input
              placeholder="Password"
              type="password"
              value={registerForm.password}
              onChange={(event) => setRegisterForm({ ...registerForm, password: event.target.value })}
            />
            <select
              value={registerForm.role}
              onChange={(event) => setRegisterForm({ ...registerForm, role: event.target.value })}
            >
              <option value="freelancer">Freelancer</option>
              <option value="client">Client</option>
            </select>
            <input
              placeholder={registerForm.role === "client" ? "Company" : "Professional title"}
              value={registerForm.role === "client" ? registerForm.company : registerForm.title}
              onChange={(event) =>
                setRegisterForm({
                  ...registerForm,
                  [registerForm.role === "client" ? "company" : "title"]: event.target.value,
                })
              }
            />
            <textarea
              placeholder="Short bio"
              value={registerForm.bio}
              onChange={(event) => setRegisterForm({ ...registerForm, bio: event.target.value })}
            />
            {registerForm.role === "freelancer" ? (
              <>
                <input
                  placeholder="Hourly rate in INR"
                  type="number"
                  value={registerForm.hourlyRate}
                  onChange={(event) =>
                    setRegisterForm({ ...registerForm, hourlyRate: event.target.value })
                  }
                />
                <input
                  placeholder="Skills comma separated"
                  value={skills}
                  onChange={(event) => setSkills(event.target.value)}
                />
              </>
            ) : null}
          </>
        ) : (
          <>
            <input
              placeholder="Email"
              type="email"
              value={loginForm.email}
              onChange={(event) => setLoginForm({ ...loginForm, email: event.target.value })}
            />
            <input
              placeholder="Password"
              type="password"
              value={loginForm.password}
              onChange={(event) => setLoginForm({ ...loginForm, password: event.target.value })}
            />
          </>
        )}

        {error ? <p className="error-text">{error}</p> : null}

        <button className="primary-button" type="submit">
          {mode === "register" ? "Launch my workspace" : "Continue to dashboard"}
        </button>
      </form>
    </div>
  );
}

