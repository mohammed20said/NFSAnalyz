import { useState } from "react";

// ── Intervalles de référence (commentaire_homme_adulte.docx) ──
const PROFILES = {
  homme_adulte: {
    label: "Homme adulte",
    ranges: {
      hematies: [4.5, 5.8], hemoglobine: [13.5, 17.5], hematocrite: [40.0, 50.0],
      vgm: [82.0, 98.0], ccmh: [30.0, 36.5], tcmh: [28.0, 32.0], rdw: [12.0, 16.0],
      leucocytes: [4000, 10000], pn_abs: [1800, 7500], pe_abs: [100, 400],
      pb_abs: [0, 200], lymphocytes_abs: [1000, 4000], monocytes_abs: [200, 1000],
      plaquettes: [150000, 400000], vmp: [6.9, 10.8],
    }
  },
  femme_adulte: {
    label: "Femme adulte",
    ranges: {
      hematies: [4.0, 5.2], hemoglobine: [12.0, 16.0], hematocrite: [36.0, 46.0],
      vgm: [82.0, 98.0], ccmh: [30.0, 36.5], tcmh: [27.0, 32.0], rdw: [12.0, 16.0],
      leucocytes: [4000, 10000], pn_abs: [1800, 7500], pe_abs: [100, 400],
      pb_abs: [0, 200], lymphocytes_abs: [1000, 4000], monocytes_abs: [200, 1000],
      plaquettes: [150000, 400000], vmp: [6.9, 10.8],
    }
  },
  enfant: {
    label: "Enfant (2–12 ans)",
    ranges: {
      hematies: [3.9, 5.3], hemoglobine: [11.5, 15.5], hematocrite: [35.0, 45.0],
      vgm: [75.0, 87.0], ccmh: [31.0, 37.0], tcmh: [25.0, 31.0], rdw: [12.0, 16.0],
      leucocytes: [5000, 13000], pn_abs: [1500, 8000], pe_abs: [100, 500],
      pb_abs: [0, 200], lymphocytes_abs: [1500, 7000], monocytes_abs: [200, 1000],
      plaquettes: [150000, 450000], vmp: [6.9, 10.8],
    }
  }
};

const PARAMS = [
  { key: "hematies",        label: "Hématies",              unit: "M/mm³",  group: "rouge", dv: { homme_adulte: 5.4,    femme_adulte: 4.6,    enfant: 4.5    } },
  { key: "hemoglobine",     label: "Hémoglobine",           unit: "g/dL",   group: "rouge", dv: { homme_adulte: 15.6,   femme_adulte: 13.2,   enfant: 12.8   } },
  { key: "hematocrite",     label: "Hématocrite",           unit: "%",      group: "rouge", dv: { homme_adulte: 45.2,   femme_adulte: 40.1,   enfant: 38.0   } },
  { key: "vgm",             label: "VGM",                   unit: "µ³/fL",  group: "rouge", dv: { homme_adulte: 83.7,   femme_adulte: 87.0,   enfant: 80.0   } },
  { key: "ccmh",            label: "CCMH",                  unit: "%",      group: "rouge", dv: { homme_adulte: 34.5,   femme_adulte: 33.0,   enfant: 33.5   } },
  { key: "tcmh",            label: "TCMH",                  unit: "pg",     group: "rouge", dv: { homme_adulte: 28.9,   femme_adulte: 28.5,   enfant: 27.0   } },
  { key: "rdw",             label: "RDW",                   unit: "%",      group: "rouge", dv: { homme_adulte: 11.9,   femme_adulte: 13.5,   enfant: 13.0   } },
  { key: "leucocytes",      label: "Leucocytes",            unit: "/mm³",   group: "blanc", dv: { homme_adulte: 7060,   femme_adulte: 6500,   enfant: 8000   } },
  { key: "pn_pct",          label: "Poly. Neutrophiles",    unit: "%",      group: "blanc", noRange: true, dv: { homme_adulte: 58.0, femme_adulte: 60.0, enfant: 55.0 } },
  { key: "pn_abs",          label: "Soit",                  unit: "/mm³",   group: "blanc", dv: { homme_adulte: 4095,   femme_adulte: 3900,   enfant: 4400   } },
  { key: "pe_pct",          label: "Poly. Éosinophiles",    unit: "%",      group: "blanc", noRange: true, dv: { homme_adulte: 2.7, femme_adulte: 2.5, enfant: 3.0 } },
  { key: "pe_abs",          label: "Soit",                  unit: "/mm³",   group: "blanc", dv: { homme_adulte: 191,    femme_adulte: 163,    enfant: 240    } },
  { key: "pb_pct",          label: "Poly. Basophiles",      unit: "%",      group: "blanc", noRange: true, dv: { homme_adulte: 0.6, femme_adulte: 0.5, enfant: 0.4 } },
  { key: "pb_abs",          label: "Soit",                  unit: "/mm³",   group: "blanc", dv: { homme_adulte: 42,     femme_adulte: 33,     enfant: 32     } },
  { key: "lymphocytes_pct", label: "Lymphocytes",           unit: "%",      group: "blanc", noRange: true, dv: { homme_adulte: 31.9, femme_adulte: 30.0, enfant: 36.0 } },
  { key: "lymphocytes_abs", label: "Soit",                  unit: "/mm³",   group: "blanc", dv: { homme_adulte: 2252,   femme_adulte: 1950,   enfant: 2880   } },
  { key: "monocytes_pct",   label: "Monocytes",             unit: "%",      group: "blanc", noRange: true, dv: { homme_adulte: 6.8, femme_adulte: 6.5, enfant: 6.0 } },
  { key: "monocytes_abs",   label: "Soit",                  unit: "/mm³",   group: "blanc", dv: { homme_adulte: 480,    femme_adulte: 423,    enfant: 480    } },
  { key: "gi_pct",          label: "Granulocytes immatures",unit: "%",      group: "blanc", noRange: true, dv: { homme_adulte: 0.1, femme_adulte: 0.1, enfant: 0.1 } },
  { key: "gi_abs",          label: "Soit",                  unit: "/mm³",   group: "blanc", noRange: true, dv: { homme_adulte: 7,   femme_adulte: 7,    enfant: 8   } },
  { key: "plaquettes",      label: "Plaquettes",            unit: "/mm³",   group: "plaq",  dv: { homme_adulte: 253000, femme_adulte: 240000, enfant: 280000 } },
  { key: "ctrl",            label: "CTRL 100%",             unit: "%",      group: "plaq",  noRange: true, dv: { homme_adulte: 100, femme_adulte: 100, enfant: 100 } },
  { key: "vmp",             label: "VMP",                   unit: "fL",     group: "plaq",  dv: { homme_adulte: 9.4,   femme_adulte: 9.1,    enfant: 8.8    } },
  { key: "plcr",            label: "P-LCR",                 unit: "%",      group: "plaq",  noRange: true, dv: { homme_adulte: 19.9, femme_adulte: 18.5, enfant: 20.0 } },
  { key: "pct",             label: "PCT",                   unit: "%",      group: "plaq",  noRange: true, dv: { homme_adulte: 0.2, femme_adulte: 0.22, enfant: 0.24 } },
];

// ── Bibliothèque commentaires (commentaires_préparés.docx) ──
const SYSTEM_PROMPT = `Tu es un biologiste médical expert en hématologie dans un laboratoire d'analyses médicales.
Tu dois générer ou vérifier des commentaires NFS en français, style rapport de laboratoire officiel.

BIBLIOTHÈQUE DE COMMENTAIRES PRÉPARÉS (base obligatoire):

=== LIGNÉE ROUGE ===
- Anémie normocytaire normochrome. (Hb basse, VGM normal, TCMH/CCMH normale)
- Anémie microcytaire. (Hb basse avec VGM bas)
- Anémie microcytaire hypochrome. (Hb basse, VGM bas, TCMH et/ou CCMH basse)
- Anémie macrocytaire. (Hb basse avec VGM élevé)
- Anémie normocytaire hypochrome. (Hb basse, VGM normal, TCMH/CCMH basse)
- Microcytose. (VGM bas avec hémoglobine normale)
- Macrocytose. (VGM élevé avec hémoglobine normale)
- Polyglobulie. (Hémoglobine, hématocrite et/ou hématies augmentés)

=== LEUCOCYTES ===
- Leucocytose. (Leucocytes augmentés)
- Leucopénie. (Leucocytes diminués)
- Neutrophilie. (PN augmentés, leucocytes normaux)
- Neutropénie. (PN diminués)
- Lymphocytose. (Lymphocytes augmentés en valeur absolue)
- Lymphopénie. (Lymphocytes diminués en valeur absolue)
- Monocytose. (Monocytes augmentés en valeur absolue)
- Éosinophilie. (PE augmentés en valeur absolue)
- Basophilie. (PB augmentés en valeur absolue)
- Présence de granulocytes immatures.
- Leucocytose à polynucléaires neutrophiles.
- Leucocytose à prédominance lymphocytaire.
- Leucocytose à prédominance monocytaire.
- Leucocytose à polynucléaires éosinophiles.
- Leuco-neutropénie.
- Leuco-lymphopénie.

=== PLAQUETTES ===
- Thrombopénie. / Thrombopénie légère. / Thrombopénie sévère.
- Thrombocytose / Hyperplaquettose.

=== TERME SPÉCIAL ===
- Pancytopénie : trois lignées diminuées (Hb basse + leucocytes bas + plaquettes basses)

=== CAS NORMAL ===
- Numération formule sanguine normale.`;

function getStatus(key, value, profile) {
  const ranges = PROFILES[profile]?.ranges;
  if (!ranges || !ranges[key]) return "normal";
  const [min, max] = ranges[key];
  const v = parseFloat(value);
  if (isNaN(v)) return "normal";
  if (min !== null && v < min) return "low";
  if (max !== null && v > max) return "high";
  return "normal";
}

function getRangeStr(key, profile) {
  const ranges = PROFILES[profile]?.ranges;
  if (!ranges || !ranges[key]) return "—";
  const [min, max] = ranges[key];
  if (max === null) return `> ${min}`;
  if (min === 0) return `< ${max}`;
  return `${min}–${max}`;
}

// ── API Key screen ──
function ApiKeyScreen({ onConfirm }) {
  const [key, setKey] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const handle = () => {
    if (!key.trim().startsWith("sk-ant-")) {
      setError("Clé invalide. Elle doit commencer par sk-ant-...");
      return;
    }
    onConfirm(key.trim());
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f0f0f0", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#fff", border: "1px solid #ccc", borderRadius: 4, padding: 36, width: 420, boxShadow: "0 2px 12px #0001" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <span style={{ fontSize: 32 }}>🔬</span>
          <div>
            <div style={{ fontSize: 16, fontWeight: "bold", color: "#2a4a2e" }}>Analyseur NFS — IA</div>
            <div style={{ fontSize: 11, color: "#888" }}>Laboratoire d'analyses médicales</div>
          </div>
        </div>
        <div style={{ fontSize: 13, color: "#444", marginBottom: 18, lineHeight: 1.6 }}>
          Entrez votre clé API Anthropic pour activer la vérification et la suggestion de commentaires par l'IA.
        </div>
        <label style={{ fontSize: 11, fontWeight: "bold", color: "#555", display: "block", marginBottom: 6 }}>CLÉ API ANTHROPIC</label>
        <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          <input
            type={show ? "text" : "password"}
            value={key}
            onChange={e => { setKey(e.target.value); setError(""); }}
            placeholder="sk-ant-api03-..."
            style={{ flex: 1, border: "1px solid #ccc", borderRadius: 3, padding: "7px 10px", fontSize: 13 }}
            onKeyDown={e => e.key === "Enter" && handle()}
          />
          <button onClick={() => setShow(s => !s)} style={{ background: "#eee", border: "1px solid #ccc", borderRadius: 3, padding: "7px 12px", cursor: "pointer", fontSize: 12 }}>
            {show ? "Cacher" : "Voir"}
          </button>
        </div>
        {error && <div style={{ color: "#cc0000", fontSize: 12, marginBottom: 10 }}>⚠ {error}</div>}
        <button
          onClick={handle}
          style={{ width: "100%", background: "#4a7c4e", color: "#fff", border: "none", borderRadius: 3, padding: "10px", fontSize: 14, fontWeight: "bold", cursor: "pointer", marginTop: 8 }}
        >
          Accéder à l'application →
        </button>
        <div style={{ fontSize: 11, color: "#aaa", marginTop: 14, lineHeight: 1.5 }}>
          Votre clé est stockée uniquement dans votre navigateur (sessionStorage) et n'est jamais envoyée à d'autres serveurs.<br />
          Obtenez une clé sur <a href="https://console.anthropic.com" target="_blank" rel="noreferrer" style={{ color: "#4a7c4e" }}>console.anthropic.com</a>
        </div>
      </div>
    </div>
  );
}

// ── Main analyzer ──
function Analyzer({ apiKey, onLogout }) {
  const [profile, setProfile] = useState("homme_adulte");
  const [values, setValues] = useState(() => {
    const v = {};
    PARAMS.forEach(p => { v[p.key] = p.dv["homme_adulte"]; });
    return v;
  });
  const [comment, setComment] = useState("Numération formule sanguine normale.");
  const [aiResult, setAiResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleProfileChange = (p) => {
    setProfile(p);
    const v = {};
    PARAMS.forEach(param => { v[param.key] = param.dv[p]; });
    setValues(v);
    setAiResult(null);
  };

  const anomalies = [];
  PARAMS.forEach(p => {
    if (p.noRange) return;
    const s = getStatus(p.key, values[p.key], profile);
    if (s !== "normal") anomalies.push({ label: p.label, value: values[p.key], unit: p.unit, status: s });
  });

  const buildParamLines = () => PARAMS.map(p => {
    const s = p.noRange ? "normal" : getStatus(p.key, values[p.key], profile);
    const flag = s === "low" ? " [↓ BAS]" : s === "high" ? " [↑ ÉLEVÉ]" : "";
    const ref = !p.noRange ? ` (réf: ${getRangeStr(p.key, profile)})` : "";
    return `${p.label}: ${values[p.key]} ${p.unit}${ref}${flag}`;
  }).join("\n");

  const callAI = async (mode) => {
    setLoading(true);
    setAiResult(null);
    const paramLines = buildParamLines();
    const profileLabel = PROFILES[profile].label;

    let userPrompt = "";
    if (mode === "verify") {
      userPrompt = `Profil patient: ${profileLabel}\n\nRésultats NFS:\n${paramLines}\n\nCommentaire saisi par l'agent: "${comment}"\n\nVérifie ce commentaire. Réponds en 3 parties:\n1. ✅ VERDICT: Correct / Incomplet / Incorrect (une phrase)\n2. 📋 ANALYSE: Ce qui est bien dit, ce qui manque ou est inexact\n3. 💡 COMMENTAIRE CORRIGÉ: Le commentaire amélioré (style rapport de labo, 1-3 phrases max), en t'appuyant sur la bibliothèque de commentaires préparés`;
    } else {
      userPrompt = `Profil patient: ${profileLabel}\n\nRésultats NFS:\n${paramLines}\n\nGénère le commentaire médical officiel. Utilise la bibliothèque de commentaires préparés. Style: rapport de laboratoire, 1-3 phrases max. Réponds UNIQUEMENT avec le commentaire final.`;
    }

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true"
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: [{ role: "user", content: userPrompt }]
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      const text = data.content?.find(b => b.type === "text")?.text || "Erreur de réponse.";
      setAiResult({ mode, text });
    } catch (e) {
      setAiResult({ mode, text: `Erreur: ${e.message}` });
    }
    setLoading(false);
  };

  const groupColors = { rouge: "#c04040", blanc: "#2a5ea8", plaq: "#7a5a9a" };
  const groupLabels = { rouge: "LIGNÉE ROUGE", blanc: "GLOBULES BLANCS", plaq: "PLAQUETTES" };
  let lastGroup = null;

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f0f0f0", minHeight: "100vh", paddingBottom: 40 }}>
      {/* Header */}
      <div style={{ background: "#4a7c4e", color: "#fff", padding: "10px 18px", display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 22 }}>🔬</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: "bold" }}>Analyseur NFS avec Intelligence Artificielle</div>
          <div style={{ fontSize: 11, opacity: 0.85 }}>Vérification et suggestion de commentaires biologiques</div>
        </div>
        <button onClick={onLogout} style={{ background: "rgba(255,255,255,0.15)", color: "#fff", border: "1px solid rgba(255,255,255,0.4)", borderRadius: 3, padding: "4px 12px", cursor: "pointer", fontSize: 11 }}>
          🔑 Changer de clé
        </button>
      </div>

      {/* Profile bar */}
      <div style={{ background: "#e8e8e8", borderBottom: "1px solid #c8c8c8", padding: "6px 18px", display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 11, color: "#666" }}>Profil patient :</span>
        {Object.entries(PROFILES).map(([k, p]) => (
          <button key={k}
            onClick={() => handleProfileChange(k)}
            style={{ background: profile === k ? "#4a7c4e" : "#fff", color: profile === k ? "#fff" : "#444", border: "1px solid " + (profile === k ? "#3a6c3e" : "#bbb"), borderRadius: 3, padding: "3px 14px", cursor: "pointer", fontSize: 12, fontWeight: profile === k ? "bold" : "normal" }}
          >{p.label}</button>
        ))}
      </div>

      {/* Anomaly banner */}
      {anomalies.length > 0 ? (
        <div style={{ margin: "10px 18px 0", background: "#fff3f3", border: "1px solid #e0a0a0", padding: "8px 12px" }}>
          <span style={{ color: "#cc0000", fontWeight: "bold", fontSize: 12 }}>⚠ {anomalies.length} anomalie(s) détectée(s) : </span>
          <span style={{ fontSize: 11, color: "#555" }}>{anomalies.map(a => `${a.label} ${a.value} ${a.unit} (${a.status === "low" ? "↓" : "↑"})`).join("  •  ")}</span>
        </div>
      ) : (
        <div style={{ margin: "10px 18px 0", background: "#f3fff5", border: "1px solid #90c090", padding: "8px 12px" }}>
          <span style={{ color: "#2a6a2a", fontWeight: "bold", fontSize: 12 }}>✓ Tous les paramètres sont dans les intervalles de référence — NFS normale</span>
        </div>
      )}

      {/* Parameters table */}
      <div style={{ background: "#fff", border: "1px solid #ccc", margin: "10px 18px 0" }}>
        <div style={{ background: "#4a7c4e", color: "#fff", padding: "5px 10px", fontSize: 12, fontWeight: "bold" }}>
          RÉSULTATS NFS — {PROFILES[profile].label.toUpperCase()}
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["Paramètre", "Valeur", "Unité", "Intervalle de référence", "Statut"].map((h, i) => (
                <th key={h} style={{ background: "#d6e4d8", color: "#2a4a2e", padding: "4px 10px", fontSize: 11, fontWeight: "bold", borderBottom: "2px solid #a0bea4", textAlign: i === 0 ? "left" : "center" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PARAMS.map((p, i) => {
              const s = p.noRange ? "normal" : getStatus(p.key, values[p.key], profile);
              const showGroupHeader = p.group !== lastGroup;
              lastGroup = p.group;
              return (
                <>
                  {showGroupHeader && (
                    <tr key={`g-${p.group}`}>
                      <td colSpan={5} style={{ background: groupColors[p.group] + "22", color: groupColors[p.group], fontWeight: "bold", fontSize: 11, padding: "3px 10px", borderTop: "2px solid " + groupColors[p.group] + "66", letterSpacing: 0.8 }}>
                        {groupLabels[p.group]}
                      </td>
                    </tr>
                  )}
                  <tr key={p.key} style={{ background: s === "low" ? "#fff0f0" : s === "high" ? "#fffbf0" : i % 2 === 0 ? "#fff" : "#f7f7f7", borderBottom: "1px solid #e8e8e8" }}>
                    <td style={{ padding: "4px 10px", paddingLeft: p.label === "Soit" ? 24 : 10, fontSize: 12, color: p.label === "Soit" ? "#666" : "#222", fontStyle: p.label === "Soit" ? "italic" : "normal" }}>
                      {p.label === "Soit" ? "↳ Soit" : p.label}
                    </td>
                    <td style={{ textAlign: "center", padding: "4px 10px" }}>
                      <input
                        value={values[p.key]}
                        onChange={e => setValues(v => ({ ...v, [p.key]: e.target.value }))}
                        style={{ width: 90, textAlign: "center", border: "1px solid " + (s === "low" ? "#cc0000" : s === "high" ? "#b06000" : "#ccc"), borderRadius: 2, padding: "2px 4px", fontSize: 12, fontWeight: s !== "normal" ? "bold" : "normal", color: s === "low" ? "#cc0000" : s === "high" ? "#b06000" : "#222", background: s === "low" ? "#fff5f5" : s === "high" ? "#fffaf0" : "#fff" }}
                      />
                    </td>
                    <td style={{ textAlign: "center", padding: "4px 10px", fontSize: 11, color: "#666" }}>{p.unit}</td>
                    <td style={{ textAlign: "center", padding: "4px 10px", fontSize: 11, color: "#666" }}>{p.noRange ? "—" : getRangeStr(p.key, profile)}</td>
                    <td style={{ textAlign: "center", padding: "4px 10px" }}>
                      {s === "low"    && <span style={{ background: "#cc0000", color: "#fff", borderRadius: 2, padding: "1px 8px", fontSize: 11, fontWeight: "bold" }}>↓ BAS</span>}
                      {s === "high"   && <span style={{ background: "#b06000", color: "#fff", borderRadius: 2, padding: "1px 8px", fontSize: 11, fontWeight: "bold" }}>↑ ÉLEVÉ</span>}
                      {s === "normal" && !p.noRange && <span style={{ background: "#4a7c4e", color: "#fff", borderRadius: 2, padding: "1px 8px", fontSize: 11 }}>N</span>}
                      {p.noRange && <span style={{ color: "#ccc", fontSize: 11 }}>—</span>}
                    </td>
                  </tr>
                </>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Comment + AI */}
      <div style={{ background: "#fff", border: "1px solid #ccc", margin: "10px 18px 0" }}>
        <div style={{ background: "#2a5ea8", color: "#fff", padding: "5px 10px", fontSize: 12, fontWeight: "bold" }}>
          COMMENTAIRE BIOLOGIQUE — VÉRIFICATION ET SUGGESTION IA
        </div>
        <div style={{ padding: 14 }}>
          <div style={{ fontSize: 11, color: "#666", marginBottom: 6 }}>Commentaire saisi par l'agent :</div>
          <textarea
            rows={3}
            value={comment}
            onChange={e => setComment(e.target.value)}
            style={{ width: "100%", border: "1px solid #bbb", borderRadius: 2, padding: 8, fontFamily: "Arial", fontSize: 13, resize: "vertical" }}
            placeholder="Saisir le commentaire..."
          />
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <button
              disabled={loading || !comment.trim()}
              onClick={() => callAI("verify")}
              style={{ background: loading ? "#888" : "#2a5ea8", color: "#fff", border: "none", padding: "7px 20px", cursor: loading ? "not-allowed" : "pointer", fontSize: 12, fontWeight: "bold", borderRadius: 2 }}
            >
              {loading ? "⏳ Analyse en cours..." : "🔍 Vérifier le commentaire"}
            </button>
            <button
              disabled={loading}
              onClick={() => callAI("suggest")}
              style={{ background: loading ? "#888" : "#4a7c4e", color: "#fff", border: "none", padding: "7px 20px", cursor: loading ? "not-allowed" : "pointer", fontSize: 12, fontWeight: "bold", borderRadius: 2 }}
            >
              {loading ? "⏳ Génération..." : "✨ Suggérer un commentaire"}
            </button>
          </div>

          {aiResult && !loading && (
            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: 11, fontWeight: "bold", color: aiResult.mode === "verify" ? "#2a5ea8" : "#2a6a2a", marginBottom: 6 }}>
                {aiResult.mode === "verify" ? "🔍 Résultat de la vérification IA" : "✨ Commentaire suggéré par l'IA"}
              </div>
              <div style={{ background: aiResult.mode === "verify" ? "#f8f8ff" : "#f3fff5", border: "1px solid " + (aiResult.mode === "verify" ? "#c0c8e8" : "#90c090"), padding: 12, fontSize: 13, lineHeight: 1.7, whiteSpace: "pre-wrap", fontStyle: aiResult.mode === "suggest" ? "italic" : "normal", color: aiResult.mode === "suggest" ? "#1a4a1e" : "#222" }}>
                {aiResult.text}
              </div>
              {aiResult.mode === "suggest" && (
                <button onClick={() => setComment(aiResult.text)} style={{ background: "#4a7c4e", color: "#fff", border: "none", padding: "4px 14px", cursor: "pointer", fontSize: 11, borderRadius: 2, marginTop: 8 }}>
                  ↑ Utiliser ce commentaire
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <div style={{ margin: "8px 18px 0", fontSize: 10, color: "#aaa", textAlign: "right" }}>
        Intervalles basés sur les normes du laboratoire · Commentaires issus de la bibliothèque préparée · IA: Claude Sonnet
      </div>
    </div>
  );
}

// ── Root App ──
export default function App() {
  const [apiKey, setApiKey] = useState(() => sessionStorage.getItem("nfs_api_key") || "");

  const handleConfirm = (key) => {
    sessionStorage.setItem("nfs_api_key", key);
    setApiKey(key);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("nfs_api_key");
    setApiKey("");
  };

  if (!apiKey) return <ApiKeyScreen onConfirm={handleConfirm} />;
  return <Analyzer apiKey={apiKey} onLogout={handleLogout} />;
}
