import { Link } from "react-router-dom";
import { BookOpen, Brain, BarChart2 } from "lucide-react";
import { matieres } from "../data/cours";
import { quizData } from "../data/quiz";

const totalChapitres = matieres.reduce((acc, m) => acc + m.chapitres.length, 0);

// Days until exam (2027-06-07)
function daysUntilExam() {
  const exam = new Date("2027-06-07");
  const now = new Date();
  const diff = Math.ceil((exam - now) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

export default function Home() {
  const jours = daysUntilExam();

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      {/* Hero */}
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "80px 32px 60px",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            color: "var(--text)",
            marginBottom: 12,
          }}
        >
          BTS Électrotechnique
        </h1>
        <p
          style={{
            fontSize: 17,
            color: "var(--text2)",
            marginBottom: 32,
            maxWidth: 480,
            lineHeight: 1.6,
          }}
        >
          Cours structurés, quiz interactifs et suivi de progression — tout le programme BTS en un seul endroit.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link
            to="/cours"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 20px",
              background: "var(--text)",
              color: "var(--bg)",
              borderRadius: "var(--radius)",
              fontWeight: 600,
              fontSize: 14,
              border: "none",
              transition: "opacity 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            <BookOpen size={16} />
            Commencer les cours
          </Link>
          <Link
            to="/quiz"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 20px",
              background: "transparent",
              color: "var(--text)",
              borderRadius: "var(--radius)",
              fontWeight: 600,
              fontSize: 14,
              border: "1px solid var(--border)",
              transition: "background 0.15s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "var(--surface)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            <Brain size={16} />
            Faire un quiz
          </Link>
        </div>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            gap: 0,
            marginTop: 48,
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            overflow: "hidden",
            background: "var(--surface)",
            boxShadow: "var(--shadow)",
            maxWidth: 480,
          }}
        >
          {[
            { value: totalChapitres, label: "chapitres" },
            { value: quizData.length, label: "questions" },
            { value: `J-${jours}`, label: "avant l'examen" },
          ].map(({ value, label }, i) => (
            <div
              key={label}
              style={{
                flex: 1,
                padding: "16px 20px",
                borderRight:
                  i < 2 ? "1px solid var(--border)" : "none",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: "var(--text)",
                  letterSpacing: "-0.02em",
                }}
              >
                {value}
              </div>
              <div style={{ fontSize: 12, color: "var(--text2)", marginTop: 2 }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Matières */}
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 32px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            marginBottom: 20,
          }}
        >
          <h2
            style={{ fontSize: 18, fontWeight: 700, color: "var(--text)" }}
          >
            Matières
          </h2>
          <Link
            to="/cours"
            style={{ fontSize: 14, color: "var(--text2)", transition: "color 0.15s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--text2)")
            }
          >
            Voir tout →
          </Link>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 12,
          }}
        >
          {matieres.map((m) => (
            <Link
              key={m.id}
              to={`/cours/${m.id}`}
              style={{
                display: "block",
                padding: "16px 20px",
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
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 4,
                }}
              >
                <span style={{ fontSize: 20 }}>{m.icon}</span>
                <span
                  style={{
                    fontWeight: 600,
                    fontSize: 14,
                    color: "var(--text)",
                  }}
                >
                  {m.nom}
                </span>
              </div>
              <p
                style={{
                  fontSize: 12,
                  color: "var(--text2)",
                  paddingLeft: 32,
                }}
              >
                {m.chapitres.length} chapitres
              </p>
            </Link>
          ))}
        </div>

        {/* Quiz CTA */}
        <div
          style={{
            marginTop: 48,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 20px",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            background: "var(--surface)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <BarChart2 size={18} style={{ color: "var(--text2)" }} />
            <span style={{ fontSize: 14, color: "var(--text)" }}>
              Suis ta progression sur le dashboard
            </span>
          </div>
          <Link
            to="/dashboard"
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "var(--text)",
              transition: "opacity 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Voir →
          </Link>
        </div>
      </div>
    </div>
  );
}
