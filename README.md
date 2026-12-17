# ChemVerify — Scientific Error Detection Engine

Independent chemistry AI-evaluation portfolio prototype. A browser-based deterministic verifier for structured scientific claims. No dependencies or API keys.

## Run
Open `index.html` in a browser, or run `python -m http.server 8000` and visit localhost:8000.

## Tests
Run `node tests/test.js` (Node.js 18+). Ten authored regression cases, not an independently validated benchmark.

## Supported checks
- Atom conservation in simple neutral chemical equations.
- pH from hydrogen ion activity.
- Molarity from amount and volume.
- Gibbs free energy from enthalpy, absolute temperature and entropy.

Numeric tolerance: maximum of 0.005 absolute and 0.1% relative. Inputs must be structured; unsupported inputs return Needs review. Formula tokens are not validated against a periodic table. Passing a check does not imply chemical feasibility or factual correctness. No general LLM hallucination detection, molar mass validation, or expert-reviewed dataset yet.

## Deploy
Select Settings > Pages > Deploy from a branch > main > /(root).

## Roadmap
Periodic table validation, nested formula parser, Python API, cited factual claims, expert-annotated benchmark and precision/recall reporting.
