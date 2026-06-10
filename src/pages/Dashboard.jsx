import { useState } from "react";
import { Link } from "react-router-dom";
import { RotateCcw, BookOpen, Brain } from "lucide-react";
import { matieres } from "../data/cours";
import { useProgress } from "../hooks/useProgress";

const EXAM_DATE = new Date("2027-06-07");
const PLANNING_KEY = "bts_planning_v1";

function getDaysLeft() {
  const now = new Date();
  const diff = Math.ceil((EXAM_DATE - now) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}

function getNextDays(n) {
  const days = [];
  const now = new Date();
  const labels = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
  for (let i = 0; i < n; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    days.push({
      key: d.toISOString().split("T")[0],
      label: i === 0 ? "Aujourd'hui" : i === 1 ? "Demain" : labels[d.getDay()],
      date: d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" }),
    });
  }
  return days;
}

function loadPlanning() {
  try {
    return JSON.parse(localStorage.getItem(PLANNING_KEY)) || {};
  } catch {
    return {};
  }
}

export default function Dashboard() {
  const { getStats, totalDone, resetAll } = useProgress();
  const [planning, setPlanning] = useState(loadPlanning);

  const daysLeft = getDaysLeft();
  const totalChapitres = matieres.reduce((acc, m) => acc + m.chapitres.length, 0);
  const globalPct = totalChapitres ? Math.round((totalDone / totalChapitres) * 100) : 0;

  const statsPerMatiere = matieres.map((m) => ({
    ...m,
    ...getStats(m.id, m.chapitres),
  }));

  const nextDays = getNextDays(7);

  const toggleDay = (key) => {
    setPlanning((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      localStorage.setItem(PLANNING_KEY, JSON.stringify(next));
      return next;
    });
  };

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", paddingBottom: 60 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px" }}>
        <h1
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: "var(--text)",
            marginBottom: 4,
          }}
        >
          Dashboard
        </h1>
        <p style={{ fontSize: 14, color: "var(--text2)", marginBottom: 32 }}>
          Suis ta progression et organise tes révisions.
        </p>

        {/* Global progress */}
        <div
          style={{
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: "20px 24px",
            background: "var(--surface)",
            marginBottom: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <div>
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--text2)",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  marginBottom: 4,
                }}
              >
                Progression globale
              </p>
              <p style={{ fontSize: 13, color: "var(--text2)" }}>
                {totalDone} / {totalChapitres} chapitres terminés
              </p>
            </div>
            <span
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: "var(--text)",
                letterSpacing: "-0.03em",
              }}
            >
              {globalPct}%
            </span>
          </div>
          <div
            style={{
              height: 6,
              background: "var(--border)",
              borderRadius: 999,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${globalPct}%`,
                height: "100%",
                background: "var(--text)",
                borderRadius: 999,
                transition: "width 0.7s ease",
              }}
            />
          </div>
        </div>

        {/* 2 columns: matieres + sidebar */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 280px",
            gap: 24,
            alignItems: "start",
          }}
        >
          {/* Left: matieres */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <h2 style={{ fontSize: 15, fontWeight: 700, color: "var(--text)" }}>
                Par matière
              </h2>
              <button
                onClick={() => {
                  if (window.confirm("Réinitialiser toute la progression ?"))
                    resetAll();
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  color: "var(--text2)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "4px 0",
                  transition: "color 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#EF4444")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text2)")}
              >
                <RotateCcw size={12} />
                Réinitialiser
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {statsPerMatiere.map((m) => (
                <Link
                  key={m.id}
                  to={`/cours/${m.id}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "12px 16px",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius)",
                    background: "var(--bg)",
                    boxShadow: "var(--shadow)",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "var(--surface)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "var(--bg)")
                  }
                >
                  <span style={{ fontSize: 18, flexShrink: 0 }}>{m.icon}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        marginBottom: 6,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: "var(--text)",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {m.nom}
                      </span>
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: m.pct === 100 ? "#22C55E" : "var(--text)",
                          marginLeft: 8,
                          flexShrink: 0,
                        }}
                      >
                        {m.pct}%
                      </span>
                    </div>
                    <div
                      style={{
                        height: 4,
                        background: "var(--border)",
                        borderRadius: 999,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${m.pct}%`,
                          height: "100%",
                          background: m.pct === 100 ? "#22C55E" : "var(--text)",
                          borderRadius: 999,
                          transition: "width 0.5s ease",
                        }}
                      />
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: 11,
                      color: "var(--text2)",
                      flexShrink: 0,
                    }}
                  >
                    {m.done}/{m.total}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Right sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Countdown */}
            <div
              style={{
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: "16px 20px",
                background: "var(--surface)",
              }}
            >
              <p
                style={{
                  fontSize: 11,
                  color: "var(--text2)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: 8,
                }}
              >
                Examen BTS
              </p>
              <p
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: "var(--text)",
                  letterSpacing: "-0.03em",
                  marginBottom: 2,
                }}
              >
                J-{daysLeft}
              </p>
              <p style={{ fontSize: 12, color: "var(--text2)" }}>
                jours avant l'examen
              </p>
              <p style={{ fontSize: 11, color: "var(--text2)", marginTop: 2, opacity: 0.6 }}>
                ~7 juin 2027
              </p>
            </div>

            {/* Quick links */}
            <div
              style={{
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: "14px 16px",
                background: "var(--surface)",
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <p
                style={{
                  fontSize: 11,
                  color: "var(--text2)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: 4,
                }}
              >
                Accès rapide
              </p>
              <Link
                to="/cours"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 13,
                  color: "var(--text2)",
                  padding: "6px 0",
                  transition: "color 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text2)")}
              >
                <BookOpen size={14} />
                Reprendre les cours
              </Link>
              <Link
                to="/quiz"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 13,
                  color: "var(--text2)",
                  padding: "6px 0",
                  transition: "color 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text2)")}
              >
                <Brain size={14} />
                Faire un quiz
              </Link>
            </div>

            {/* Planning */}
            <div
              style={{
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: "14px 16px",
                background: "var(--surface)",
              }}
            >
              <p
                style={{
                  fontSize: 11,
                  color: "var(--text2)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: 12,
                }}
              >
                Planning — 7 prochains jours
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {nextDays.map(({ key, label, date }) => (
                  <label
                    key={key}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      cursor: "pointer",
                      padding: "4px 0",
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 500,
                          color: planning[key] ? "#22C55E" : "var(--text)",
                        }}
                      >
                        {label}
                      </span>
                      <span
                        style={{
                          fontSize: 11,
                          color: "var(--text2)",
                          marginLeft: 6,
                        }}
                      >
                        {date}
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={!!planning[key]}
                      onChange={() => toggleDay(key)}
                      style={{ width: 14, height: 14, cursor: "pointer" }}
                    />
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .dashboard-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
