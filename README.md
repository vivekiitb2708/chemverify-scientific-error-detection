# ChemVerify — Scientific Error Detection Engine

[![Validation](https://github.com/vivekiitb2708/chemverify/actions/workflows/tests.yml/badge.svg)](https://github.com/vivekiitb2708/chemverify/actions/workflows/tests.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-75c66b.svg)](LICENSE) [![Live Demo](https://img.shields.io/badge/Live-Demo-c6ff78?style=for-the-badge&labelColor=101a2b)](https://vivekiitb2708.github.io/chemverify/)

**An interactive, transparent chemistry verification workbench.** ChemVerify detects reproducible numerical inconsistencies and chemical atom-conservation errors using explicit rules rather than a generative model. Developed as an independent, AI-assisted educational portfolio prototype in the scientific AI evaluation domain.

## 🌐 Interactive dashboard

**[Launch ChemVerify →](https://vivekiitb2708.github.io/chemverify/)** (available after GitHub Pages is enabled)

- Animated dark-mode scientific dashboard, responsive across desktop and mobile.
- **Verification workbench:** run a structured chemistry claim and receive a rule, diagnosis, computed value and tolerance.
- **48 disclosed synthetic cases**, spanning four verification families, with 15 deliberately incorrect claims.
- **Case explorer:** filter by scientific domain and error outcome, then load a case into the verifier.
- **Exportable JSON:** download results derived from the deterministic engine, not measured language-model predictions.
- Runs entirely client-side. No API keys, remote model calls or third-party JavaScript packages.

## Checks supported today

| Area | Input format | What the engine checks | Key limitation |
|---|---|---|---|
| Atom conservation | `2H2 + O2 -> 2H2O` | Element totals on either side | Neutral formulas only; balance does not imply feasibility |
| Acid–base | `0.001, 3` | `pH = −log10(a(H+))` | Takes **dimensionless activity**, not directly arbitrary molarity |
| Molar concentration | `0.5, 2, 0.25` | `c = n / V`, mol/L | Litres of solution assumed |
| Gibbs free energy | `-10, 300, 20, -16` | `ΔG = ΔH − TΔS` | ΔH in kJ/mol; T in K; ΔS in J/(mol·K) |

The absolute comparison tolerance for numerical checks is `max(0.005, 0.001 * abs(expected))`. This is a software-demo convention, **not** a general chemistry uncertainty model or certified analytical tolerance.

### Run locally

```bash
# From the repository root
python -m http.server 8000
# Open http://localhost:8000/
```

You can alternatively open `/web/` from a static server. **Do not open `index.html` directly via `file://`**: the browser fetches a local JSON dataset, which may be blocked by browser security rules.

### Tests and evaluation report

Requirements: Node.js 22+ for the JavaScript engine and Python 3.10+ for the small CLI wrapper. No pip or npm install required.

```bash
node tests/test.js
python evaluator.py --output report.json
```

Expected synthetic report: **48** cases, **33** passes, **15** errors, **0** manual-review cases. These values result from **injected examples**, not performance measurements of any model.

## Repository architecture

```text
chemverify/
├── index.html                 # Root entry point for GitHub Pages
├── engine.js                  # Reference deterministic verification engine
├── web/
│   ├── index.html             # Alternate app entry point
│   ├── style.css              # Responsive animated visual system
│   └── app.js                 # Dashboard, filters and report export
├── data/
│   ├── cases.json             # 48 disclosed synthetic claims
│   └── examples.json          # Five small manual smoke-test examples
├── scripts/report.js          # CLI report generation using same JS engine
├── evaluator.py               # Python wrapper for reproducible CLI export
├── tests/test.js              # Regression and dataset consistency checks
├── docs/methodology.md        # Rules, assumptions, current limits
├── LEARNING_GUIDE.md          # Code walkthrough and interview questions
├── .github/workflows/tests.yml# GitHub Actions CI on Windows and Ubuntu
└── LICENSE                   # MIT
```

### Technical flow

```mermaid
flowchart LR
 A[Structured chemistry claim] --> B[JS parser and validation]
 B --> C{Check family}
 C --> D[Atom conservation]
 C --> E[pH, molarity, Gibbs]
 D --> F[Pass / Error / Review]
 E --> F
 F --> G[Web diagnosis and case explorer]
 F --> H[CLI JSON report]
 H --> I[GitHub Actions checks]
```

## Scientific integrity and current scope

1. Checks recognize selected **structured inputs** only. They do not ingest arbitrary research papers or unstructured model answers.
2. Supported chemical formulas include parenthesized groups (e.g., `Ca(OH)2`) and valid chemical element symbols. Ionic charges, hydrate-dot notation, state labels, isotopes, electron balancing, reaction mechanisms and redox/charge conservation are **not** supported.
3. Passing an atom count does not determine whether a reaction is chemically possible, safe or correctly specified.
4. The case dataset is public, **synthetic and template-derived**, with disclosed ground-truth labels. It is **not** an independently reviewed scientific benchmark, a hidden test, or an evaluation of actual LLM outputs.
5. Rule checks rely on correct problem framing, units and stated assumptions. ChemVerify is not for medical, industrial safety or professional laboratory decisions.

For full assumptions and limitations see [methodology](docs/methodology.md). For an explanation of the implementation and how to extend it, see [learning guide](LEARNING_GUIDE.md).

## Why this differs from ChemLab

[ChemLab / Chemistry STEM Reasoning Benchmark](https://github.com/vivekiitb2708/chemistry-stem-reasoning-benchmark) scores *given numerical answers against a dataset*. ChemVerify investigates *specific verifiable error mechanisms inside a structured chemical claim*. They are complementary portfolio projects, not duplicate benchmarks.

## Next development milestones

- Curated human-reviewed mistakes from real AI answers, with citation and annotation guidelines.
- Unit normalization and dimensional-analysis checks.
- Ionic formulas and charge conservation, hydration and reaction syntax.
- Uncertainty propagation, significant figures and chemistry-specific tolerances.
- FastAPI/RDKit integration only where appropriate to the scientifically validated claim types.
- Actual model evaluations with clearly recorded models, prompts, sampling parameters and assessment methodology.

## License

MIT — see [LICENSE](LICENSE).
