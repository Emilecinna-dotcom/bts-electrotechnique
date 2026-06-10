import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { matieres, getMatiere, getChapitre } from "../data/cours";
import { useProgress } from "../hooks/useProgress";

// Render markdown-like content without external deps
function renderContenu(texte) {
  const lignes = texte.split("\n");
  const elements = [];
  let i = 0;
  while (i < lignes.length) {
    const ligne = lignes[i];

    if (ligne.startsWith("## ")) {
      elements.push(
        <h2
          key={i}
          style={{
            fontSize: 17,
            fontWeight: 700,
            color: "var(--text)",
            marginTop: 32,
            marginBottom: 10,
            paddingBottom: 8,
            borderBottom: "1px solid var(--border)",
          }}
        >
          {ligne.slice(3)}
        </h2>
      );
    } else if (ligne.startsWith("### ")) {
      elements.push(
        <h3
          key={i}
          style={{
            fontSize: 15,
            fontWeight: 600,
            color: "var(--text)",
            marginTop: 20,
            marginBottom: 8,
          }}
        >
          {ligne.slice(4)}
        </h3>
      );
    } else if (ligne.startsWith("- ")) {
      const items = [];
      while (i < lignes.length && lignes[i].startsWith("- ")) {
        items.push(lignes[i].slice(2));
        i++;
      }
      elements.push(
        <ul
          key={`ul-${i}`}
          style={{ margin: "10px 0", paddingLeft: 20, display: "flex", flexDirection: "column", gap: 4 }}
        >
          {items.map((item, j) => (
            <li
              key={j}
              style={{ fontSize: 14, lineHeight: 1.7, color: "var(--text2)" }}
              dangerouslySetInnerHTML={{
                __html: item.replace(
                  /\*\*(.*?)\*\*/g,
                  '<strong style="color:var(--text);font-weight:600">$1</strong>'
                ),
              }}
            />
          ))}
        </ul>
      );
      continue;
    } else if (ligne.startsWith("|")) {
      const tableLines = [];
      while (i < lignes.length && lignes[i].startsWith("|")) {
        tableLines.push(lignes[i]);
        i++;
      }
      const rows = tableLines.filter((l) => !l.match(/^\|[-| ]+\|$/));
      elements.push(
        <div
          key={`t-${i}`}
          style={{
            overflowX: "auto",
            margin: "16px 0",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
          }}
        >
          <table style={{ width: "100%", fontSize: 13, borderCollapse: "collapse" }}>
            <tbody>
              {rows.map((row, ri) => {
                const cells = row
                  .split("|")
                  .filter(Boolean)
                  .map((c) => c.trim());
                const Tag = ri === 0 ? "th" : "td";
                return (
                  <tr
                    key={ri}
                    style={{
                      background:
                        ri === 0
                          ? "var(--surface)"
                          : ri % 2 === 0
                          ? "transparent"
                          : "transparent",
                    }}
                  >
                    {cells.map((cell, ci) => (
                      <Tag
                        key={ci}
                        style={{
                          padding: "8px 12px",
                          textAlign: "left",
                          fontWeight: ri === 0 ? 600 : 400,
                          color: ri === 0 ? "var(--text)" : "var(--text2)",
                          borderBottom: "1px solid var(--border)",
                          fontSize: 13,
                        }}
                      >
                        {cell}
                      </Tag>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );
      continue;
    } else if (ligne.trim() === "") {
      elements.push(<div key={i} style={{ height: 6 }} />);
    } else {
      const html = ligne
        .replace(
          /\*\*(.*?)\*\*/g,
          '<strong style="color:var(--text);font-weight:600">$1</strong>'
        )
        .replace(
          /`(.*?)`/g,
          '<code style="background:var(--surface);color:var(--text);padding:1px 5px;border-radius:4px;font-family:monospace;font-size:0.87em;border:1px solid var(--border)">$1</code>'
        );
      elements.push(
        <p
          key={i}
          style={{ fontSize: 14, lineHeight: 1.75, color: "var(--text2)" }}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }
    i++;
  }
  return elements;
}

// Sidebar: list of matieres + chapitres
function Sidebar({ matiereId, chapitreId }) {
  const { isDone } = useProgress();

  return (
    <div
      style={{
        width: 260,
        flexShrink: 0,
        borderRight: "1px solid var(--border)",
        overflowY: "auto",
        height: "calc(100vh - 56px)",
        position: "sticky",
        top: 56,
        background: "var(--bg)",
      }}
    >
      <div style={{ padding: "8px 0" }}>
        <div
          style={{
            padding: "8px 16px 12px",
            borderBottom: "1px solid var(--border)",
            marginBottom: 4,
          }}
        >
          <Link
            to="/cours"
            style={{
              fontSize: 13,
              color: "var(--text2)",
              display: "flex",
              alignItems: "center",
              gap: 6,
              transition: "color 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text2)")}
          >
            <ArrowLeft size={13} />
            Toutes les matières
          </Link>
        </div>

        {matieres.map((m) => {
          const isActiveMat = m.id === matiereId;
          return (
            <div key={m.id}>
              <Link
                to={`/cours/${m.id}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "7px 16px",
                  fontSize: 13,
                  fontWeight: isActiveMat ? 600 : 400,
                  color: isActiveMat ? "var(--text)" : "var(--text2)",
                  background: isActiveMat ? "var(--surface)" : "transparent",
                  transition: "background 0.15s, color 0.15s",
                }}
                onMouseEnter={(e) => {
                  if (!isActiveMat) {
                    e.currentTarget.style.background = "var(--surface)";
                    e.currentTarget.style.color = "var(--text)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActiveMat) {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "var(--text2)";
                  }
                }}
              >
                <span style={{ fontSize: 15 }}>{m.icon}</span>
                <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {m.nom}
                </span>
              </Link>

              {isActiveMat && (
                <div style={{ paddingLeft: 12, paddingBottom: 4 }}>
                  {m.chapitres.map((ch) => {
                    const done = isDone(m.id, ch.id);
                    const isActiveCh = ch.id === chapitreId;
                    return (
                      <Link
                        key={ch.id}
                        to={`/cours/${m.id}/${ch.id}`}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          padding: "5px 12px",
                          fontSize: 12,
                          fontWeight: isActiveCh ? 600 : 400,
                          color: isActiveCh
                            ? "var(--text)"
                            : "var(--text2)",
                          background: isActiveCh ? "var(--surface)" : "transparent",
                          borderRadius: "var(--radius)",
                          transition: "background 0.15s, color 0.15s",
                        }}
                        onMouseEnter={(e) => {
                          if (!isActiveCh) {
                            e.currentTarget.style.background = "var(--surface)";
                            e.currentTarget.style.color = "var(--text)";
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isActiveCh) {
                            e.currentTarget.style.background = "transparent";
                            e.currentTarget.style.color = "var(--text2)";
                          }
                        }}
                      >
                        {done ? (
                          <span style={{ fontSize: 11, color: "#22C55E", flexShrink: 0 }}>✓</span>
                        ) : (
                          <span style={{ width: 11, flexShrink: 0 }} />
                        )}
                        <span
                          style={{
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {ch.titre}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Page: liste de toutes les matières
function ListeMatieres() {
  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px 60px" }}>
        <h1
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: "var(--text)",
            marginBottom: 8,
          }}
        >
          Cours
        </h1>
        <p style={{ fontSize: 14, color: "var(--text2)", marginBottom: 32 }}>
          Sélectionne une matière pour commencer.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 12,
          }}
        >
          {matieres.map((m) => (
            <Link
              key={m.id}
              to={`/cours/${m.id}`}
              style={{
                display: "block",
                padding: "18px 20px",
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
                  marginBottom: 6,
                }}
              >
                <span style={{ fontSize: 22 }}>{m.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h2
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: "var(--text)",
                    }}
                  >
                    {m.nom}
                  </h2>
                  <p style={{ fontSize: 12, color: "var(--text2)", marginTop: 1 }}>
                    {m.chapitres.length} chapitres
                  </p>
                </div>
                <ChevronRight size={15} style={{ color: "var(--text2)", flexShrink: 0 }} />
              </div>
              <p style={{ fontSize: 13, color: "var(--text2)", paddingLeft: 34, lineHeight: 1.5 }}>
                {m.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

// Page: liste des chapitres d'une matière
function ListeChapitres({ matiereId }) {
  const matiere = getMatiere(matiereId);
  const { isDone, getStats } = useProgress();

  if (!matiere) {
    return (
      <div style={{ padding: 40, color: "var(--text2)" }}>Matière introuvable.</div>
    );
  }

  const stats = getStats(matiereId, matiere.chapitres);

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 32px 60px" }}>
        <Link
          to="/cours"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontSize: 13,
            color: "var(--text2)",
            marginBottom: 24,
            transition: "color 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text2)")}
        >
          <ArrowLeft size={13} />
          Toutes les matières
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <span style={{ fontSize: 28 }}>{matiere.icon}</span>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--text)" }}>
            {matiere.nom}
          </h1>
        </div>
        <p style={{ fontSize: 14, color: "var(--text2)", marginBottom: 24 }}>
          {matiere.description}
        </p>

        {/* Progress */}
        <div
          style={{
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: "14px 16px",
            background: "var(--surface)",
            marginBottom: 24,
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div style={{ flex: 1 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 13,
                color: "var(--text2)",
                marginBottom: 8,
              }}
            >
              <span>Progression</span>
              <span style={{ color: "var(--text)", fontWeight: 600 }}>
                {stats.done}/{stats.total}
              </span>
            </div>
            <div className="progress-bar-track">
              <div
                className="progress-bar-fill"
                style={{ width: `${stats.pct}%` }}
              />
            </div>
          </div>
          <span
            style={{ fontSize: 18, fontWeight: 700, color: "var(--text)", flexShrink: 0 }}
          >
            {stats.pct}%
          </span>
        </div>

        {/* Chapters list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {matiere.chapitres.map((ch, idx) => {
            const done = isDone(matiereId, ch.id);
            return (
              <Link
                key={ch.id}
                to={`/cours/${matiereId}/${ch.id}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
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
                <span
                  style={{
                    width: 28,
                    height: 28,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: done ? 13 : 12,
                    fontWeight: 700,
                    flexShrink: 0,
                    color: done ? "#22C55E" : "var(--text2)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius)",
                    background: done ? "rgba(34,197,94,0.08)" : "var(--surface)",
                  }}
                >
                  {done ? "✓" : idx + 1}
                </span>
                <span
                  style={{
                    flex: 1,
                    fontSize: 14,
                    fontWeight: 500,
                    color: "var(--text)",
                  }}
                >
                  {ch.titre}
                </span>
                {ch.formules.length > 0 && (
                  <span style={{ fontSize: 11, color: "var(--text2)" }}>
                    {ch.formules.length} formule{ch.formules.length > 1 ? "s" : ""}
                  </span>
                )}
                <ChevronRight size={14} style={{ color: "var(--text2)", flexShrink: 0 }} />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Page: contenu d'un chapitre
function ContenuChapitre({ matiereId, chapitreId }) {
  const matiere = getMatiere(matiereId);
  const chapitre = getChapitre(matiereId, chapitreId);
  const { isDone, toggle } = useProgress();
  const navigate = useNavigate();

  if (!chapitre) {
    return (
      <div style={{ padding: 40, color: "var(--text2)" }}>Chapitre introuvable.</div>
    );
  }

  const done = isDone(matiereId, chapitreId);
  const chapIndex = matiere?.chapitres.findIndex((ch) => ch.id === chapitreId) ?? 0;
  const prevCh = matiere?.chapitres[chapIndex - 1];
  const nextCh = matiere?.chapitres[chapIndex + 1];

  // Mobile: selects for matiere and chapitre
  const MobileSelects = () => (
    <div
      className="mobile-cours-selects"
      style={{
        display: "none",
        padding: "12px 16px",
        borderBottom: "1px solid var(--border)",
        background: "var(--bg)",
        gap: 8,
        flexDirection: "column",
      }}
    >
      <select
        value={matiereId}
        onChange={(e) => navigate(`/cours/${e.target.value}`)}
        style={{
          width: "100%",
          padding: "8px 12px",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          background: "var(--surface)",
          color: "var(--text)",
          fontSize: 14,
        }}
      >
        {matieres.map((m) => (
          <option key={m.id} value={m.id}>
            {m.icon} {m.nom}
          </option>
        ))}
      </select>
      <select
        value={chapitreId}
        onChange={(e) => navigate(`/cours/${matiereId}/${e.target.value}`)}
        style={{
          width: "100%",
          padding: "8px 12px",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          background: "var(--surface)",
          color: "var(--text)",
          fontSize: 14,
        }}
      >
        {matiere?.chapitres.map((ch) => (
          <option key={ch.id} value={ch.id}>
            {ch.titre}
          </option>
        ))}
      </select>
      <style>{`.mobile-cours-selects { display: flex !important; } @media (min-width: 768px) { .mobile-cours-selects { display: none !important; } }`}</style>
    </div>
  );

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      {/* Mobile selects */}
      <MobileSelects />

      <div style={{ display: "flex" }}>
        {/* Sidebar desktop */}
        <div
          className="cours-sidebar"
          style={{ display: "block" }}
        >
          <Sidebar matiereId={matiereId} chapitreId={chapitreId} />
          <style>{`@media (max-width: 767px) { .cours-sidebar { display: none !important; } }`}</style>
        </div>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ maxWidth: 720, margin: "0 auto", padding: "32px 32px 60px" }}>
            {/* Breadcrumb */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12,
                color: "var(--text2)",
                marginBottom: 20,
              }}
            >
              <Link
                to="/cours"
                style={{ color: "var(--text2)", transition: "color 0.15s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text2)")}
              >
                Cours
              </Link>
              <ChevronRight size={10} />
              <Link
                to={`/cours/${matiereId}`}
                style={{ color: "var(--text2)", transition: "color 0.15s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text2)")}
              >
                {matiere?.nom}
              </Link>
              <ChevronRight size={10} />
              <span style={{ color: "var(--text)" }}>{chapitre.titre}</span>
            </div>

            {/* Title + done button */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: 12,
                marginBottom: 24,
                flexWrap: "wrap",
              }}
            >
              <h1
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: "var(--text)",
                  lineHeight: 1.3,
                  flex: 1,
                }}
              >
                {chapitre.titre}
              </h1>
              <button
                onClick={() => toggle(matiereId, chapitreId)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 14px",
                  fontSize: 13,
                  fontWeight: 600,
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius)",
                  background: done ? "rgba(34,197,94,0.08)" : "var(--surface)",
                  color: done ? "#22C55E" : "var(--text2)",
                  cursor: "pointer",
                  transition: "all 0.15s",
                  flexShrink: 0,
                }}
              >
                {done ? "✓ Terminé" : "Marquer terminé"}
              </button>
            </div>

            {/* Course content */}
            <div
              style={{
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: "24px 28px",
                background: "var(--bg)",
                boxShadow: "var(--shadow)",
                marginBottom: 20,
              }}
            >
              {renderContenu(chapitre.contenu)}
            </div>

            {/* Formulas */}
            {chapitre.formules.length > 0 && (
              <div
                style={{
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius)",
                  padding: "20px 24px",
                  background: "var(--surface)",
                  marginBottom: 24,
                }}
              >
                <h2
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: "var(--text)",
                    marginBottom: 16,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    fontSize: 12,
                  }}
                >
                  Formules à retenir
                </h2>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                    gap: 10,
                  }}
                >
                  {chapitre.formules.map((f, idx) => (
                    <div
                      key={idx}
                      style={{
                        border: "1px solid var(--border)",
                        borderRadius: "var(--radius)",
                        padding: "12px 14px",
                        background: "var(--bg)",
                      }}
                    >
                      <div
                        style={{
                          fontSize: 11,
                          color: "var(--text2)",
                          marginBottom: 4,
                          textTransform: "uppercase",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {f.nom}
                      </div>
                      <code
                        style={{
                          fontFamily: "monospace",
                          fontWeight: 700,
                          fontSize: 13,
                          color: "var(--text)",
                        }}
                      >
                        {f.formule}
                      </code>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Mark done button (bottom) */}
            <button
              onClick={() => toggle(matiereId, chapitreId)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                padding: "12px",
                fontSize: 14,
                fontWeight: 600,
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                background: done ? "rgba(34,197,94,0.08)" : "var(--surface)",
                color: done ? "#22C55E" : "var(--text2)",
                cursor: "pointer",
                marginBottom: 24,
                transition: "all 0.15s",
              }}
            >
              {done
                ? "✓ Chapitre terminé — cliquer pour annuler"
                : "Marquer ce chapitre comme terminé"}
            </button>

            {/* Prev / Next navigation */}
            <div style={{ display: "flex", gap: 12 }}>
              {prevCh ? (
                <Link
                  to={`/cours/${matiereId}/${prevCh.id}`}
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "12px 14px",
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
                  <ArrowLeft size={14} style={{ color: "var(--text2)", flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 11, color: "var(--text2)" }}>Précédent</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>
                      {prevCh.titre}
                    </div>
                  </div>
                </Link>
              ) : (
                <div style={{ flex: 1 }} />
              )}
              {nextCh ? (
                <Link
                  to={`/cours/${matiereId}/${nextCh.id}`}
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    gap: 10,
                    padding: "12px 14px",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius)",
                    background: "var(--bg)",
                    boxShadow: "var(--shadow)",
                    transition: "background 0.15s",
                    textAlign: "right",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "var(--surface)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "var(--bg)")
                  }
                >
                  <div>
                    <div style={{ fontSize: 11, color: "var(--text2)" }}>Suivant</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>
                      {nextCh.titre}
                    </div>
                  </div>
                  <ArrowRight size={14} style={{ color: "var(--text2)", flexShrink: 0 }} />
                </Link>
              ) : (
                <div style={{ flex: 1 }} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Cours() {
  const { matiereId, chapitreId } = useParams();
  if (chapitreId) return <ContenuChapitre matiereId={matiereId} chapitreId={chapitreId} />;
  if (matiereId) return <ListeChapitres matiereId={matiereId} />;
  return <ListeMatieres />;
}
