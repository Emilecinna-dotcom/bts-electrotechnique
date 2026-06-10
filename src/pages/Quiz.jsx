import { useState, useCallback, useEffect, useRef } from "react";
import { RotateCcw, Clock } from "lucide-react";
import { quizData, getQuizByMatiere } from "../data/quiz";
import { matieres } from "../data/cours";

const TIMER_DURATION = 30;

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Results screen
function Resultat({ score, total, questions, reponses, onRestart }) {
  const pct = Math.round((score / total) * 100);
  const mention =
    pct >= 80
      ? "Excellent !"
      : pct >= 60
      ? "Bien joué !"
      : pct >= 40
      ? "À revoir..."
      : "Continue les révisions !";

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "48px 32px" }}>
        {/* Score card */}
        <div
          style={{
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: "32px",
            textAlign: "center",
            marginBottom: 32,
            background: "var(--surface)",
          }}
        >
          <h2
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: "var(--text)",
              marginBottom: 8,
            }}
          >
            {mention}
          </h2>
          <p style={{ fontSize: 16, color: "var(--text2)", marginBottom: 20 }}>
            <span style={{ fontSize: 36, fontWeight: 800, color: "var(--text)" }}>
              {score}
            </span>
            {" "}/ {total} bonne{score > 1 ? "s" : ""} réponse{score > 1 ? "s" : ""}{" "}
            <span style={{ color: "var(--text)", fontWeight: 600 }}>({pct}%)</span>
          </p>
          <div
            style={{
              height: 6,
              background: "var(--border)",
              borderRadius: 999,
              marginBottom: 24,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${pct}%`,
                height: "100%",
                background: "var(--text)",
                borderRadius: 999,
                transition: "width 1s ease",
              }}
            />
          </div>
          <button
            onClick={onRestart}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 22px",
              background: "var(--text)",
              color: "var(--bg)",
              border: "none",
              borderRadius: "var(--radius)",
              fontWeight: 600,
              fontSize: 14,
              cursor: "pointer",
              transition: "opacity 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            <RotateCcw size={15} />
            Nouveau quiz
          </button>
        </div>

        {/* Corrections */}
        <h3
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: "var(--text)",
            marginBottom: 12,
          }}
        >
          Correction
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {questions.map((q, i) => {
            const ok = reponses[i] === q.correct;
            return (
              <div
                key={q.id}
                style={{
                  border: `1px solid ${ok ? "rgba(34,197,94,0.4)" : "rgba(239,68,68,0.4)"}`,
                  borderRadius: "var(--radius)",
                  padding: "14px 16px",
                  background: "var(--bg)",
                }}
              >
                <div style={{ display: "flex", gap: 10 }}>
                  <span
                    style={{
                      fontSize: 14,
                      flexShrink: 0,
                      marginTop: 1,
                    }}
                  >
                    {ok ? (
                      <span style={{ color: "#22C55E" }}>✓</span>
                    ) : (
                      <span style={{ color: "#EF4444" }}>✗</span>
                    )}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: "var(--text)",
                        marginBottom: 6,
                        lineHeight: 1.4,
                      }}
                    >
                      {q.question}
                    </p>
                    {!ok && (
                      <p
                        style={{ fontSize: 13, color: "#EF4444", marginBottom: 3 }}
                      >
                        Ta réponse : {q.choix[reponses[i]]}
                      </p>
                    )}
                    <p style={{ fontSize: 13, color: "#22C55E", marginBottom: 8 }}>
                      Bonne réponse : {q.choix[q.correct]}
                    </p>
                    <div
                      style={{
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                        borderRadius: "var(--radius)",
                        padding: "8px 12px",
                      }}
                    >
                      <p
                        style={{
                          fontSize: 13,
                          color: "var(--text2)",
                          lineHeight: 1.5,
                        }}
                      >
                        {q.explication}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Quiz() {
  const [matiereFiltre, setMatiereFiltre] = useState("all");
  const [nbQ, setNbQ] = useState(10);
  const [timerActif, setTimerActif] = useState(false);
  const [enCours, setEnCours] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [reponse, setReponse] = useState(null);
  const [reponses, setReponses] = useState([]);
  const [reponsesFinales, setReponsesFinales] = useState([]);
  const [fini, setFini] = useState(false);
  const [tempsRestant, setTempsRestant] = useState(TIMER_DURATION);
  const [flash, setFlash] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const available = getQuizByMatiere(matiereFiltre).length;
    if (nbQ > available) setNbQ(Math.max(5, available));
  }, [matiereFiltre]);

  const start = useCallback(() => {
    const pool = getQuizByMatiere(matiereFiltre);
    setQuestions(shuffle(pool).slice(0, Math.min(nbQ, pool.length)));
    setQIndex(0);
    setReponse(null);
    setReponses([]);
    setEnCours(true);
    setFini(false);
    setTempsRestant(TIMER_DURATION);
  }, [matiereFiltre, nbQ]);

  const choisir = useCallback(
    (i) => {
      if (reponse !== null) return;
      clearInterval(timerRef.current);
      setReponse(i);
      setFlash(i);
      setTimeout(() => setFlash(null), 300);
    },
    [reponse]
  );

  const suivante = useCallback(() => {
    if (reponse === null) return;
    const r = [...reponses, reponse];
    setReponses(r);
    if (qIndex + 1 >= questions.length) {
      setReponsesFinales(r);
      setFini(true);
    } else {
      setQIndex(qIndex + 1);
      setReponse(null);
      setTempsRestant(TIMER_DURATION);
    }
  }, [reponse, reponses, qIndex, questions.length]);

  useEffect(() => {
    if (!enCours || !timerActif || reponse !== null || fini) return;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTempsRestant((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          const q = questions[qIndex];
          const wrongIdx = q.choix.findIndex((_, ci) => ci !== q.correct);
          choisir(wrongIdx >= 0 ? wrongIdx : 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [enCours, timerActif, reponse, fini, qIndex, questions, choisir]);

  useEffect(() => {
    if (!enCours || fini) return;
    const handler = (e) => {
      if (reponse === null) {
        if (e.key === "1") choisir(0);
        else if (e.key === "2") choisir(1);
        else if (e.key === "3") choisir(2);
        else if (e.key === "4") choisir(3);
      }
      if (e.key === "Enter" && reponse !== null) suivante();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [enCours, fini, reponse, choisir, suivante]);

  const restart = () => {
    setEnCours(false);
    setFini(false);
    clearInterval(timerRef.current);
  };

  const score = reponsesFinales.filter((r, i) => r === questions[i]?.correct).length;

  if (fini)
    return (
      <Resultat
        score={score}
        total={questions.length}
        questions={questions}
        reponses={reponsesFinales}
        onRestart={restart}
      />
    );

  if (enCours && questions.length > 0) {
    const q = questions[qIndex];
    const pct = (qIndex / questions.length) * 100;
    const timerPct = (tempsRestant / TIMER_DURATION) * 100;
    const timerColor =
      tempsRestant <= 10 ? "#EF4444" : tempsRestant <= 20 ? "#F59E0B" : "var(--text)";

    return (
      <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
        {/* Timer bar */}
        {timerActif && reponse === null && (
          <div
            style={{
              height: 3,
              background: "var(--border)",
              position: "sticky",
              top: 56,
              zIndex: 30,
            }}
          >
            <div
              style={{
                width: `${timerPct}%`,
                height: "100%",
                background: timerColor,
                transition: "width 1s linear",
              }}
            />
          </div>
        )}

        <div style={{ maxWidth: 640, margin: "0 auto", padding: "40px 32px" }}>
          {/* Progress + meta */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 6,
            }}
          >
            <span style={{ fontSize: 13, color: "var(--text2)" }}>
              Question{" "}
              <span style={{ fontWeight: 700, color: "var(--text)" }}>
                {qIndex + 1}
              </span>{" "}
              / {questions.length}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  fontSize: 11,
                  color: "var(--text2)",
                  border: "1px solid var(--border)",
                  padding: "2px 8px",
                  borderRadius: 999,
                }}
              >
                {q.niveau}
              </span>
              {timerActif && reponse === null && (
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: timerColor,
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <Clock size={13} />
                  {tempsRestant}s
                </span>
              )}
            </div>
          </div>

          {/* Progress bar */}
          <div
            style={{
              height: 4,
              background: "var(--border)",
              borderRadius: 999,
              marginBottom: 24,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${pct}%`,
                height: "100%",
                background: "var(--text)",
                borderRadius: 999,
                transition: "width 0.3s ease",
              }}
            />
          </div>

          {/* Question */}
          <div
            style={{
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              padding: "20px 22px",
              background: "var(--surface)",
              marginBottom: 16,
            }}
          >
            <p
              style={{
                fontSize: 16,
                fontWeight: 600,
                color: "var(--text)",
                lineHeight: 1.5,
              }}
            >
              {q.question}
            </p>
          </div>

          {/* Answer choices */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              marginBottom: 16,
            }}
          >
            {q.choix.map((choix, i) => {
              let bg = "var(--bg)";
              let borderColor = "var(--border)";
              let color = "var(--text)";

              if (reponse !== null) {
                if (i === q.correct) {
                  bg = "rgba(34,197,94,0.08)";
                  borderColor = "rgba(34,197,94,0.5)";
                  color = "#22C55E";
                } else if (i === reponse) {
                  bg = "rgba(239,68,68,0.08)";
                  borderColor = "rgba(239,68,68,0.5)";
                  color = "#EF4444";
                } else {
                  bg = "var(--surface)";
                  color = "var(--text2)";
                }
              }

              return (
                <button
                  key={i}
                  onClick={() => choisir(i)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "12px 14px",
                    border: `1px solid ${borderColor}`,
                    borderRadius: "var(--radius)",
                    background: bg,
                    color,
                    cursor: reponse !== null ? "default" : "pointer",
                    fontSize: 14,
                    fontWeight: 500,
                    transform: flash === i ? "scale(0.99)" : "scale(1)",
                    transition: "all 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (reponse === null)
                      e.currentTarget.style.background = "var(--surface)";
                  }}
                  onMouseLeave={(e) => {
                    if (reponse === null)
                      e.currentTarget.style.background = "var(--bg)";
                  }}
                >
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 11,
                      fontWeight: 700,
                      flexShrink: 0,
                      border: "1px solid var(--border)",
                      borderRadius: 4,
                      background: "var(--surface)",
                      color: "var(--text2)",
                    }}
                  >
                    {i + 1}
                  </span>
                  <span style={{ flex: 1 }}>{choix}</span>
                  {reponse !== null && i === q.correct && (
                    <span style={{ color: "#22C55E", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>✓</span>
                  )}
                  {reponse !== null && i === reponse && i !== q.correct && (
                    <span style={{ color: "#EF4444", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>✗</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {reponse !== null && (
            <div
              style={{
                border: `1px solid ${reponse === q.correct ? "rgba(34,197,94,0.4)" : "rgba(239,68,68,0.4)"}`,
                borderRadius: "var(--radius)",
                padding: "12px 14px",
                background: "var(--surface)",
                marginBottom: 12,
              }}
            >
              <p
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: reponse === q.correct ? "#22C55E" : "#EF4444",
                  marginBottom: 4,
                }}
              >
                {reponse === q.correct ? "Bonne réponse !" : "Mauvaise réponse"}
              </p>
              <p
                style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.5 }}
              >
                {q.explication}
              </p>
            </div>
          )}

          {/* Next button */}
          {reponse !== null && (
            <button
              onClick={suivante}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "12px",
                background: "var(--text)",
                color: "var(--bg)",
                border: "none",
                borderRadius: "var(--radius)",
                fontWeight: 600,
                fontSize: 14,
                cursor: "pointer",
                transition: "opacity 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              {qIndex + 1 >= questions.length
                ? "Voir les résultats"
                : "Question suivante →"}
            </button>
          )}

          {/* Keyboard hint */}
          <p
            style={{
              fontSize: 11,
              color: "var(--text2)",
              textAlign: "center",
              marginTop: 10,
              opacity: 0.6,
            }}
          >
            Raccourcis : <kbd
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                padding: "1px 5px",
                borderRadius: 4,
              }}
            >1–4</kbd>{" "}
            pour répondre,{" "}
            <kbd
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                padding: "1px 5px",
                borderRadius: 4,
              }}
            >Entrée</kbd>{" "}
            pour continuer
          </p>
        </div>
      </div>
    );
  }

  // Config screen
  const available = getQuizByMatiere(matiereFiltre).length;

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <div style={{ maxWidth: 640, margin: "0 auto", padding: "40px 32px 60px" }}>
        <h1
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: "var(--text)",
            marginBottom: 6,
          }}
        >
          Quiz
        </h1>
        <p style={{ fontSize: 14, color: "var(--text2)", marginBottom: 32 }}>
          Configure et lance ton quiz de révision.
        </p>

        {/* Matière */}
        <div style={{ marginBottom: 24 }}>
          <label
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--text)",
              marginBottom: 10,
            }}
          >
            Matière
          </label>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            {[{ id: "all", nom: "Toutes", icon: "🎓" }, ...matieres].map((m) => {
              const active = matiereFiltre === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setMatiereFiltre(m.id)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "7px 12px",
                    border: `1px solid ${active ? "var(--text)" : "var(--border)"}`,
                    borderRadius: "var(--radius)",
                    background: active ? "var(--text)" : "var(--surface)",
                    color: active ? "var(--bg)" : "var(--text2)",
                    fontSize: 13,
                    fontWeight: active ? 600 : 400,
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  <span style={{ fontSize: 14 }}>{m.icon}</span>
                  {m.nom}
                </button>
              );
            })}
          </div>
        </div>

        {/* Nombre de questions */}
        <div style={{ marginBottom: 24 }}>
          <label
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--text)",
              marginBottom: 10,
            }}
          >
            Nombre de questions{" "}
            <span style={{ color: "var(--text2)", fontWeight: 400 }}>
              ({available} disponibles)
            </span>
          </label>
          <div style={{ display: "flex", gap: 8 }}>
            {[5, 10, 15, 20].map((n) => {
              const disabled = n > available;
              const active = nbQ === n && !disabled;
              return (
                <button
                  key={n}
                  onClick={() => !disabled && setNbQ(n)}
                  disabled={disabled}
                  style={{
                    flex: 1,
                    padding: "10px 0",
                    border: `1px solid ${active ? "var(--text)" : "var(--border)"}`,
                    borderRadius: "var(--radius)",
                    background: active ? "var(--text)" : "var(--surface)",
                    color: active ? "var(--bg)" : disabled ? "var(--border)" : "var(--text2)",
                    fontWeight: 700,
                    fontSize: 15,
                    cursor: disabled ? "not-allowed" : "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  {n}
                </button>
              );
            })}
          </div>
        </div>

        {/* Timer */}
        <div
          style={{
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: "14px 16px",
            background: "var(--surface)",
            marginBottom: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Clock size={14} style={{ color: "var(--text2)" }} />
            <div>
              <span
                style={{ fontSize: 14, fontWeight: 500, color: "var(--text)" }}
              >
                Timer — 30s / question
              </span>
              {timerActif && (
                <p style={{ fontSize: 12, color: "#EF4444", marginTop: 2 }}>
                  Temps écoulé = réponse fausse
                </p>
              )}
            </div>
          </div>
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={timerActif}
              onChange={(e) => setTimerActif(e.target.checked)}
              style={{ width: 16, height: 16, cursor: "pointer" }}
            />
            <span style={{ fontSize: 13, color: "var(--text2)" }}>Activer</span>
          </label>
        </div>

        {/* Launch */}
        <button
          onClick={start}
          style={{
            width: "100%",
            padding: "14px",
            background: "var(--text)",
            color: "var(--bg)",
            border: "none",
            borderRadius: "var(--radius)",
            fontWeight: 700,
            fontSize: 15,
            cursor: "pointer",
            transition: "opacity 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          Lancer le quiz →
        </button>
      </div>
    </div>
  );
}
