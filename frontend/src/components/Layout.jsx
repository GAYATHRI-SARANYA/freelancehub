import { NavLink, Outlet, useNavigate } from "react-router-dom";

import { useAuth } from "../features/auth/AuthContext";

const links = [
  { to: "/app/dashboard", label: "Dashboard" },
  { to: "/app/jobs", label: "Jobs" },
  { to: "/app/payments", label: "Payments" },
  { to: "/app/ai", label: "AI Studio" },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">FreelanceHub</p>
          <h1>Build, hire, and pay with AI support.</h1>
        </div>

        <nav className="nav">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="profile-card">
          <p>{user?.name}</p>
          <span>{user?.role} {user?.title ? `- ${user.title}` : ""}</span>
          <button className="ghost-button" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </aside>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
