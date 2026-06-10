import { Link, useLocation } from "react-router-dom";
import { Home, BookOpen, Brain, BarChart2 } from "lucide-react";
import { useTheme } from "../App";

const navItems = [
  { path: "/", label: "Accueil", icon: Home },
  { path: "/cours", label: "Cours", icon: BookOpen },
  { path: "/quiz", label: "Quiz", icon: Brain },
  { path: "/dashboard", label: "Dashboard", icon: BarChart2 },
];

export default function Navbar() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <nav
        style={{
          background: "var(--bg)",
          borderBottom: "1px solid var(--border)",
          height: 56,
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 32px",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link
            to="/"
            style={{
              fontWeight: 700,
              fontSize: 16,
              color: "var(--text)",
              letterSpacing: "-0.01em",
            }}
          >
            BTS Élec
          </Link>

          <div
            className="bts-desktop-nav"
            style={{ display: "flex", alignItems: "center", gap: 4 }}
          >
            {navItems.map(({ path, label }) => {
              const active = isActive(path);
              return (
                <Link
                  key={path}
                  to={path}
                  style={{
                    padding: "6px 12px",
                    fontSize: 14,
                    fontWeight: active ? 600 : 400,
                    color: active ? "var(--text)" : "var(--text2)",
                    borderBottom: active
                      ? "2px solid var(--text)"
                      : "2px solid transparent",
                    lineHeight: "44px",
                    transition: "color 0.15s",
                  }}
                >
                  {label}
                </Link>
              );
            })}
          </div>

          <button
            onClick={toggleTheme}
            style={{
              background: "none",
              border: "none",
              fontSize: 18,
              padding: "4px 8px",
              color: "var(--text2)",
              borderRadius: "var(--radius)",
              transition: "background 0.15s",
              cursor: "pointer",
            }}
            title={theme === "light" ? "Mode sombre" : "Mode clair"}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--surface)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "none";
            }}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      </nav>

      <nav
        className="bts-mobile-nav"
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: "var(--bg)",
          borderTop: "1px solid var(--border)",
          display: "none",
        }}
      >
        <div style={{ display: "flex" }}>
          {navItems.map(({ path, label, icon: Icon }) => {
            const active = isActive(path);
            return (
              <Link
                key={path}
                to={path}
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 3,
                  padding: "10px 0",
                  fontSize: 10,
                  fontWeight: active ? 600 : 400,
                  color: active ? "var(--text)" : "var(--text2)",
                }}
              >
                <Icon size={18} />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <style>{`
        @media (max-width: 640px) {
          .bts-desktop-nav { display: none !important; }
          .bts-mobile-nav { display: block !important; }
          body { padding-bottom: 64px; }
        }
      `}</style>
    </>
  );
}
