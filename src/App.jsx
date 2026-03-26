import { useState, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Outfit:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --parchment: #faf6f0;
    --parchment-dark: #f0e8dc;
    --forest: #1e3d2f;
    --forest-mid: #2d5a42;
    --forest-light: #3d7a5a;
    --forest-pale: #e8f2ec;
    --gold: #b07d2a;
    --gold-light: #d4a44c;
    --ink: #1a1a14;
    --ink-mid: #3d3d30;
    --ink-muted: #7a7a6a;
    --border: rgba(30,61,47,0.12);
    --shadow: rgba(30,61,47,0.08);
    --alert: #c04a2a;
    --alert-bg: #fdf0ec;
  }

  body {
    background: var(--parchment);
    color: var(--ink);
    font-family: 'Outfit', sans-serif;
    min-height: 100vh;
    line-height: 1.6;
  }

  .app {
    max-width: 960px;
    margin: 0 auto;
    padding: 56px 24px 100px;
  }

  .header {
    margin-bottom: 52px;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 24px;
    align-items: end;
    border-bottom: 2px solid var(--forest);
    padding-bottom: 28px;
  }

  .header-left {}

  .eyebrow {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--forest-light);
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .eyebrow::before {
    content: '';
    display: block;
    width: 20px;
    height: 2px;
    background: var(--forest-light);
  }

  .title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2.2rem, 5vw, 3.4rem);
    font-weight: 600;
    line-height: 1.1;
    color: var(--forest);
  }

  .title em {
    font-style: italic;
    color: var(--gold);
  }

  .header-badge {
    background: var(--forest);
    color: var(--parchment);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 8px 16px;
    border-radius: 4px;
    white-space: nowrap;
    align-self: flex-start;
  }

  .subtitle {
    margin-top: 12px;
    font-size: 15px;
    color: var(--ink-muted);
    max-width: 540px;
    font-weight: 300;
  }

  .panel {
    background: white;
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 36px;
    margin-bottom: 24px;
    box-shadow: 0 2px 12px var(--shadow);
  }

  .panel-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 18px;
    font-weight: 600;
    color: var(--forest);
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .panel-title-num {
    width: 26px;
    height: 26px;
    background: var(--forest);
    color: var(--parchment);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 600;
    font-family: 'Outfit', sans-serif;
    flex-shrink: 0;
  }

  .standards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 10px;
    margin-bottom: 16px;
  }

  .standard-option {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    border: 1px solid var(--border);
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.18s;
    background: var(--parchment);
    user-select: none;
  }

  .standard-option:hover {
    border-color: var(--forest-light);
    background: var(--forest-pale);
  }

  .standard-option.selected {
    border-color: var(--forest);
    background: var(--forest-pale);
  }

  .standard-option.selected .check {
    background: var(--forest);
    border-color: var(--forest);
  }

  .standard-option.selected .check::after {
    opacity: 1;
  }

  .check {
    width: 18px;
    height: 18px;
    border: 2px solid var(--border);
    border-radius: 4px;
    flex-shrink: 0;
    position: relative;
    transition: all 0.15s;
  }

  .check::after {
    content: '';
    position: absolute;
    top: 2px;
    left: 5px;
    width: 5px;
    height: 9px;
    border: 2px solid white;
    border-top: none;
    border-left: none;
    transform: rotate(45deg);
    opacity: 0;
    transition: opacity 0.15s;
  }

  .standard-label {
    font-size: 13px;
    font-weight: 500;
    color: var(--ink-mid);
    line-height: 1.3;
  }

  .custom-standards {
    margin-top: 12px;
  }

  .custom-standards textarea {
    width: 100%;
    background: var(--parchment);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 14px 16px;
    font-family: 'Outfit', sans-serif;
    font-size: 13px;
    font-weight: 300;
    color: var(--ink);
    resize: vertical;
    min-height: 80px;
    outline: none;
    transition: border-color 0.2s;
  }

  .custom-standards textarea:focus {
    border-color: var(--forest-light);
    box-shadow: 0 0 0 3px rgba(30,61,47,0.06);
  }

  .custom-standards textarea::placeholder {
    color: rgba(122,122,106,0.5);
  }

  .input-tabs {
    display: flex;
    gap: 0;
    margin-bottom: 20px;
    border: 1px solid var(--border);
    border-radius: 8px;
    overflow: hidden;
    width: fit-content;
  }

  .input-tab {
    padding: 10px 20px;
    font-family: 'Outfit', sans-serif;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    background: var(--parchment);
    border: none;
    color: var(--ink-muted);
    transition: all 0.15s;
  }

  .input-tab.active {
    background: var(--forest);
    color: var(--parchment);
  }

  .content-textarea {
    width: 100%;
    background: var(--parchment);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 16px;
    font-family: 'Outfit', sans-serif;
    font-size: 13px;
    font-weight: 300;
    color: var(--ink);
    resize: vertical;
    min-height: 200px;
    outline: none;
    transition: border-color 0.2s;
    line-height: 1.7;
  }

  .content-textarea:focus {
    border-color: var(--forest-light);
    box-shadow: 0 0 0 3px rgba(30,61,47,0.06);
  }

  .content-textarea::placeholder { color: rgba(122,122,106,0.4); }

  .upload-zone {
    border: 2px dashed var(--border);
    border-radius: 10px;
    padding: 48px 24px;
    text-align: center;
    cursor: pointer;
    transition: all 0.2s;
    background: var(--parchment);
    position: relative;
  }

  .upload-zone:hover, .upload-zone.drag-over {
    border-color: var(--forest-light);
    background: var(--forest-pale);
  }

  .upload-zone input {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
  }

  .upload-icon {
    font-size: 32px;
    margin-bottom: 12px;
  }

  .upload-text {
    font-size: 14px;
    font-weight: 500;
    color: var(--forest);
    margin-bottom: 4px;
  }

  .upload-sub {
    font-size: 12px;
    color: var(--ink-muted);
    font-weight: 300;
  }

  .file-loaded {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px 16px;
    background: var(--forest-pale);
    border: 1px solid var(--forest-light);
    border-radius: 8px;
    margin-top: 12px;
  }

  .file-name {
    font-size: 13px;
    font-weight: 500;
    color: var(--forest);
    flex: 1;
  }

  .file-clear {
    background: none;
    border: none;
    color: var(--ink-muted);
    cursor: pointer;
    font-size: 16px;
    padding: 2px 6px;
    border-radius: 4px;
    transition: all 0.15s;
  }

  .file-clear:hover { color: var(--alert); background: var(--alert-bg); }

  .char-count {
    text-align: right;
    font-size: 11px;
    color: var(--ink-muted);
    margin-top: 6px;
    font-weight: 300;
  }

  .analyze-btn {
    width: 100%;
    background: var(--forest);
    border: none;
    border-radius: 10px;
    padding: 17px 32px;
    color: var(--parchment);
    font-family: 'Outfit', sans-serif;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    letter-spacing: 0.04em;
    transition: all 0.22s;
    position: relative;
    overflow: hidden;
  }

  .analyze-btn::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 100%);
    opacity: 0;
    transition: opacity 0.2s;
  }

  .analyze-btn:hover::after { opacity: 1; }
  .analyze-btn:hover { background: var(--forest-mid); transform: translateY(-1px); box-shadow: 0 6px 20px rgba(30,61,47,0.25); }
  .analyze-btn:active { transform: translateY(0); }
  .analyze-btn:disabled { opacity: 0.45; cursor: not-allowed; transform: none; box-shadow: none; }

  .loading-panel {
    background: white;
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 60px 40px;
    text-align: center;
    box-shadow: 0 2px 12px var(--shadow);
  }

  .loading-bar-wrap {
    width: 200px;
    height: 3px;
    background: var(--parchment-dark);
    border-radius: 2px;
    margin: 0 auto 24px;
    overflow: hidden;
  }

  .loading-bar {
    height: 100%;
    background: var(--forest);
    border-radius: 2px;
    animation: loadSlide 1.8s ease-in-out infinite;
  }

  @keyframes loadSlide {
    0% { width: 0%; margin-left: 0; }
    50% { width: 60%; margin-left: 20%; }
    100% { width: 0%; margin-left: 100%; }
  }

  .loading-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px;
    font-weight: 600;
    color: var(--forest);
    margin-bottom: 6px;
  }

  .loading-sub {
    font-size: 13px;
    color: var(--ink-muted);
    font-weight: 300;
  }

  .results-container {
    animation: fadeIn 0.35s ease;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .results-header {
    background: var(--forest);
    border-radius: 12px 12px 0 0;
    padding: 28px 36px;
    color: var(--parchment);
  }

  .results-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px;
    font-weight: 600;
    margin-bottom: 8px;
  }

  .results-meta {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
  }

  .results-tag {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    background: rgba(255,255,255,0.12);
    padding: 4px 10px;
    border-radius: 4px;
  }

  .score-bar-section {
    background: white;
    border-left: 1px solid var(--border);
    border-right: 1px solid var(--border);
    padding: 28px 36px;
    border-bottom: 1px solid var(--border);
  }

  .score-row {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 12px;
  }

  .score-row:last-child { margin-bottom: 0; }

  .score-framework {
    font-size: 12px;
    font-weight: 600;
    color: var(--forest);
    width: 120px;
    flex-shrink: 0;
    letter-spacing: 0.04em;
  }

  .score-track {
    flex: 1;
    height: 8px;
    background: var(--parchment-dark);
    border-radius: 4px;
    overflow: hidden;
  }

  .score-fill {
    height: 100%;
    border-radius: 4px;
    background: var(--forest);
    transition: width 0.8s ease;
  }

  .score-fill.medium { background: var(--gold); }
  .score-fill.low { background: var(--alert); }

  .score-pct {
    font-size: 13px;
    font-weight: 600;
    color: var(--ink-mid);
    width: 40px;
    text-align: right;
    flex-shrink: 0;
  }

  .results-body {
    background: white;
    border: 1px solid var(--border);
    border-top: none;
    border-radius: 0 0 12px 12px;
    padding: 0 36px 36px;
  }

  .alignment-section {
    padding: 24px 0;
    border-bottom: 1px solid var(--border);
  }

  .alignment-section:last-child { border-bottom: none; }

  .framework-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }

  .framework-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 18px;
    font-weight: 600;
    color: var(--forest);
  }

  .coverage-badge {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding: 4px 10px;
    border-radius: 4px;
  }

  .coverage-badge.high { background: var(--forest-pale); color: var(--forest); }
  .coverage-badge.medium { background: #fef9ec; color: var(--gold); }
  .coverage-badge.low { background: var(--alert-bg); color: var(--alert); }

  .alignments-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .alignment-item {
    display: grid;
    grid-template-columns: auto 1fr auto;
    gap: 12px;
    align-items: start;
    padding: 14px 16px;
    border-radius: 8px;
    background: var(--parchment);
    border: 1px solid var(--border);
  }

  .alignment-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    margin-top: 5px;
    flex-shrink: 0;
  }

  .alignment-dot.aligned { background: var(--forest-light); }
  .alignment-dot.partial { background: var(--gold-light); }
  .alignment-dot.gap { background: var(--alert); }

  .alignment-content {}

  .alignment-standard {
    font-size: 12px;
    font-weight: 600;
    color: var(--forest);
    letter-spacing: 0.04em;
    margin-bottom: 3px;
  }

  .alignment-desc {
    font-size: 13px;
    color: var(--ink-mid);
    font-weight: 300;
    line-height: 1.55;
  }

  .alignment-status {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    white-space: nowrap;
    padding: 3px 8px;
    border-radius: 3px;
  }

  .alignment-status.aligned { background: var(--forest-pale); color: var(--forest); }
  .alignment-status.partial { background: #fef9ec; color: var(--gold); }
  .alignment-status.gap { background: var(--alert-bg); color: var(--alert); }

  .gaps-section {
    margin-top: 16px;
    padding: 16px;
    background: var(--alert-bg);
    border: 1px solid rgba(192,74,42,0.2);
    border-radius: 8px;
  }

  .gaps-title {
    font-size: 12px;
    font-weight: 600;
    color: var(--alert);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 8px;
  }

  .gap-item {
    font-size: 13px;
    color: var(--ink-mid);
    font-weight: 300;
    padding: 4px 0;
    padding-left: 14px;
    position: relative;
    line-height: 1.55;
  }

  .gap-item::before {
    content: '!';
    position: absolute;
    left: 0;
    color: var(--alert);
    font-weight: 700;
    font-size: 11px;
  }

  .summary-section {
    padding: 24px 0 0;
  }

  .summary-text {
    font-size: 14px;
    color: var(--ink-mid);
    font-weight: 300;
    line-height: 1.75;
    font-family: 'Cormorant Garamond', serif;
    font-size: 16px;
    font-weight: 400;
  }

  .action-bar {
    display: flex;
    gap: 12px;
    margin-top: 24px;
  }

  .btn-ghost {
    flex: 1;
    background: none;
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 13px 20px;
    color: var(--ink-muted);
    font-family: 'Outfit', sans-serif;
    font-size: 13px;
    cursor: pointer;
    transition: all 0.2s;
  }

  .btn-ghost:hover { border-color: var(--forest); color: var(--forest); }

  .btn-export {
    flex: 2;
    background: none;
    border: 1px solid var(--forest);
    border-radius: 10px;
    padding: 13px 20px;
    color: var(--forest);
    font-family: 'Outfit', sans-serif;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
  }

  .btn-export:hover { background: var(--forest-pale); }

  .error-msg {
    background: var(--alert-bg);
    border: 1px solid rgba(192,74,42,0.3);
    border-radius: 8px;
    padding: 14px 18px;
    color: var(--alert);
    font-size: 13px;
    margin-top: 14px;
  }

  .legend {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
    padding: 16px 0 0;
  }

  .legend-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: var(--ink-muted);
    font-weight: 400;
  }

  .legend-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }

  @media (max-width: 600px) {
    .header { grid-template-columns: 1fr; }
    .panel { padding: 24px; }
    .results-header { padding: 20px 24px; }
    .results-body { padding: 0 24px 24px; }
    .score-bar-section { padding: 20px 24px; }
    .alignment-item { grid-template-columns: auto 1fr; }
    .alignment-status { display: none; }
    .standards-grid { grid-template-columns: 1fr 1fr; }
  }
`;

const FRAMEWORKS = [
  { id: "ctae", label: "Georgia CTAE", description: "Career, Technical & Agricultural Education" },
  { id: "csta", label: "CSTA K-12", description: "Computer Science Standards" },
  { id: "ccss", label: "Common Core", description: "ELA & Mathematics Standards" },
  { id: "iste", label: "ISTE", description: "Educational Technology Standards" },
  { id: "ngss", label: "NGSS", description: "Next Generation Science Standards" },
  { id: "custom", label: "Custom", description: "Paste your own standards" },
];

export default function StandardsAlignmentChecker() {
  const [selectedFrameworks, setSelectedFrameworks] = useState([]);
  const [customStandards, setCustomStandards] = useState("");
  const [inputTab, setInputTab] = useState("paste");
  const [content, setContent] = useState("");
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  const toggleFramework = (id) => {
    setSelectedFrameworks((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const handleFile = async (file) => {
    if (!file) return;
    setFileName(file.name);
    const text = await file.text();
    setContent(text);
    setInputTab("paste");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const getFrameworksList = () => {
    const named = selectedFrameworks
      .filter((f) => f !== "custom")
      .map((f) => FRAMEWORKS.find((fw) => fw.id === f)?.label)
      .filter(Boolean);
    if (selectedFrameworks.includes("custom") && customStandards.trim()) {
      named.push(`Custom Standards: ${customStandards.trim()}`);
    }
    return named;
  };

  const analyze = async () => {
    setError(null);
    setResults(null);
    setLoading(true);

    const frameworksList = getFrameworksList();

    const prompt = `You are an expert instructional designer and curriculum specialist. Analyze the following lesson content and check its alignment to the specified educational standards frameworks.

LESSON CONTENT:
${content}

STANDARDS FRAMEWORKS TO CHECK:
${frameworksList.join("\n")}

Analyze the content carefully and return ONLY a valid JSON object (no markdown, no backticks) with this exact structure:

{
  "summary": "2-3 sentence overall assessment of the content's standards alignment",
  "frameworks": [
    {
      "name": "Framework name exactly as provided",
      "overallCoverage": "high|medium|low",
      "coveragePercent": 85,
      "alignments": [
        {
          "standardCode": "e.g. CSTA 2-AP-10 or CCSS.MATH.6.EE.A.1",
          "standardDescription": "Brief description of the standard",
          "status": "aligned|partial|gap",
          "notes": "1-2 sentences on how the content does or doesn't address this standard"
        }
      ],
      "gaps": [
        "Specific missing area or standard not addressed by the content"
      ]
    }
  ]
}

Be specific with standard codes where possible. Include 3-6 alignments per framework. Identify real gaps. Be honest about partial alignments.`;

    try {
      const response = await fetch("/api/generate-outline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const data = await response.json();
      const text = data.content?.map((b) => b.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setResults(parsed);
    } catch (err) {
      setError("Something went wrong analyzing your content. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const exportReport = () => {
    if (!results) return;
    const lines = [
      "STANDARDS ALIGNMENT REPORT",
      "==========================",
      "",
      `SUMMARY`,
      results.summary,
      "",
      ...results.frameworks.flatMap((fw) => [
        `${fw.name.toUpperCase()} — ${fw.overallCoverage.toUpperCase()} COVERAGE (${fw.coveragePercent}%)`,
        "-".repeat(50),
        ...fw.alignments.map(
          (a) => `[${a.status.toUpperCase()}] ${a.standardCode}: ${a.standardDescription}\n  → ${a.notes}`
        ),
        "",
        fw.gaps.length > 0 ? `GAPS:\n${fw.gaps.map((g) => `  ! ${g}`).join("\n")}` : "",
        "",
      ]),
      "---",
      "Generated with Standards Alignment Checker | kirashinnportfolio.netlify.app",
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "standards_alignment_report.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const isValid =
    selectedFrameworks.length > 0 &&
    content.trim().length > 50 &&
    (selectedFrameworks.includes("custom") ? customStandards.trim().length > 0 || selectedFrameworks.length > 1 : true);

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="header">
          <div className="header-left">
            <div className="eyebrow">AI-Powered Curriculum Tool</div>
            <h1 className="title">
              Standards <em>Alignment</em> Checker
            </h1>
            <p className="subtitle">
              Paste or upload your lesson content and instantly see how it maps to
              CTAE, CSTA, Common Core, ISTE, NGSS, or your own custom standards.
            </p>
          </div>
          <div className="header-badge">Instructional Design</div>
        </div>

        {!results && (
          <>
            <div className="panel">
              <div className="panel-title">
                <div className="panel-title-num">1</div>
                Select Standards Frameworks
              </div>
              <div className="standards-grid">
                {FRAMEWORKS.map((fw) => (
                  <div
                    key={fw.id}
                    className={`standard-option ${selectedFrameworks.includes(fw.id) ? "selected" : ""}`}
                    onClick={() => toggleFramework(fw.id)}
                  >
                    <div className="check" />
                    <div>
                      <div className="standard-label">{fw.label}</div>
                      <div style={{ fontSize: "11px", color: "var(--ink-muted)", fontWeight: 300, marginTop: "2px" }}>
                        {fw.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {selectedFrameworks.includes("custom") && (
                <div className="custom-standards">
                  <textarea
                    value={customStandards}
                    onChange={(e) => setCustomStandards(e.target.value)}
                    placeholder="Paste your custom standards here — e.g. 'Students will demonstrate proficiency in X, Y, Z...'"
                  />
                </div>
              )}
            </div>

            <div className="panel">
              <div className="panel-title">
                <div className="panel-title-num">2</div>
                Add Your Lesson Content
              </div>
              <div className="input-tabs">
                <button
                  className={`input-tab ${inputTab === "paste" ? "active" : ""}`}
                  onClick={() => setInputTab("paste")}
                >
                  Paste Text
                </button>
                <button
                  className={`input-tab ${inputTab === "upload" ? "active" : ""}`}
                  onClick={() => setInputTab("upload")}
                >
                  Upload File
                </button>
              </div>

              {inputTab === "paste" && (
                <>
                  <textarea
                    className="content-textarea"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Paste your lesson plan, curriculum content, learning objectives, or instructional materials here..."
                  />
                  <div className="char-count">{content.length} characters</div>
                </>
              )}

              {inputTab === "upload" && (
                <>
                  <div
                    className={`upload-zone ${dragOver ? "drag-over" : ""}`}
                    onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                  >
                    <input
                      type="file"
                      accept=".txt,.md,.docx,.pdf"
                      onChange={(e) => handleFile(e.target.files[0])}
                    />
                    <div className="upload-icon">📄</div>
                    <div className="upload-text">Drop a file or click to browse</div>
                    <div className="upload-sub">Supports .txt, .md files</div>
                  </div>
                  {fileName && (
                    <div className="file-loaded">
                      <span style={{ fontSize: "18px" }}>📎</span>
                      <span className="file-name">{fileName}</span>
                      <button
                        className="file-clear"
                        onClick={() => { setFileName(""); setContent(""); }}
                      >×</button>
                    </div>
                  )}
                </>
              )}
            </div>

            <button className="analyze-btn" onClick={analyze} disabled={!isValid || loading}>
              Analyze Standards Alignment →
            </button>
            {error && <div className="error-msg">{error}</div>}
          </>
        )}

        {loading && (
          <div className="loading-panel">
            <div className="loading-bar-wrap">
              <div className="loading-bar" />
            </div>
            <div className="loading-title">Analyzing alignment...</div>
            <div className="loading-sub">Mapping your content to selected standards frameworks</div>
          </div>
        )}

        {results && !loading && (
          <div className="results-container">
            <div className="results-header">
              <div className="results-title">Alignment Analysis Complete</div>
              <div className="results-meta">
                {results.frameworks.map((fw) => (
                  <span key={fw.name} className="results-tag">
                    {fw.name} — {fw.coveragePercent}%
                  </span>
                ))}
              </div>
            </div>

            <div className="score-bar-section">
              {results.frameworks.map((fw) => (
                <div key={fw.name} className="score-row">
                  <div className="score-framework">{fw.name}</div>
                  <div className="score-track">
                    <div
                      className={`score-fill ${fw.coveragePercent >= 70 ? "" : fw.coveragePercent >= 40 ? "medium" : "low"}`}
                      style={{ width: `${fw.coveragePercent}%` }}
                    />
                  </div>
                  <div className="score-pct">{fw.coveragePercent}%</div>
                </div>
              ))}
              <div className="legend">
                <div className="legend-item">
                  <div className="legend-dot" style={{ background: "var(--forest-light)" }} />
                  Aligned
                </div>
                <div className="legend-item">
                  <div className="legend-dot" style={{ background: "var(--gold-light)" }} />
                  Partial
                </div>
                <div className="legend-item">
                  <div className="legend-dot" style={{ background: "var(--alert)" }} />
                  Gap
                </div>
              </div>
            </div>

            <div className="results-body">
              {results.frameworks.map((fw) => (
                <div key={fw.name} className="alignment-section">
                  <div className="framework-header">
                    <div className="framework-name">{fw.name}</div>
                    <div className={`coverage-badge ${fw.overallCoverage}`}>
                      {fw.overallCoverage} coverage
                    </div>
                  </div>
                  <div className="alignments-list">
                    {fw.alignments.map((a, i) => (
                      <div key={i} className="alignment-item">
                        <div className={`alignment-dot ${a.status}`} />
                        <div className="alignment-content">
                          <div className="alignment-standard">{a.standardCode}</div>
                          <div className="alignment-desc">
                            <strong style={{ fontWeight: 500 }}>{a.standardDescription}</strong>
                            {" — "}
                            {a.notes}
                          </div>
                        </div>
                        <div className={`alignment-status ${a.status}`}>{a.status}</div>
                      </div>
                    ))}
                  </div>
                  {fw.gaps && fw.gaps.length > 0 && (
                    <div className="gaps-section">
                      <div className="gaps-title">⚠ Gaps Identified</div>
                      {fw.gaps.map((gap, i) => (
                        <div key={i} className="gap-item">{gap}</div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <div className="summary-section">
                <div className="section-label" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--forest-light)", marginBottom: "12px" }}>
                  Overall Assessment
                </div>
                <div className="summary-text">{results.summary}</div>
              </div>
            </div>

            <div className="action-bar">
              <button className="btn-ghost" onClick={() => setResults(null)}>
                ← New Analysis
              </button>
              <button className="btn-export" onClick={exportReport}>
                ↓ Export Report
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}