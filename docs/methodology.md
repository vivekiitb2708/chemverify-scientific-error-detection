# Scientific methodology and boundaries

## Input, evidence, judgment

ChemVerify currently tests **structured claims**, not free-text literature or reasoning traces. Its three outcomes are `pass` for equality within the implemented rule, `error` for a detectable mismatch, and `review` for a malformed/unsupported input.

### Equations

The parser recognizes valid periodic-table symbols, stoichiometric atom subscripts, and nested parentheses, up to eight levels. Reaction sides use `+` between compounds; `->` or `→` separates sides. It compares element counts only. It intentionally rejects charge syntax and hydrates; it does not evaluate thermodynamic plausibility or kinetics. Balanced equations are *not* proof of chemical correctness. A balanced false product remains undetected.

### pH

`a(H+)` must be a positive dimensionless hydrogen ion activity. The input `0.001, 3` verifies `-log10(0.001)=3`. Ionic strength/activity coefficients and measurement calibration cannot be inferred from this input.

### Molarity

`n (mol), V (litres of solution), claimed concentration (mol/L)`. The equation uses `c=n/V` with volume strictly greater than zero and amount nonnegative. This does not validate source measurement accuracy.

### Gibbs

`ΔH (kJ/mol), T (K), ΔS (J/mol/K), claimed ΔG (kJ/mol)`. The calculation is `ΔG=ΔH−TΔS/1000`; assumes consistent reference conditions and positive absolute temperature. It is not a general predictor of kinetics or reaction safety.

### Numeric comparison

Pass if `abs(claimed - expected) <= max(0.005, 0.001 * abs(expected))`. This arbitrary demo tolerance is reproducible but is not a formal chemical precision/measurement uncertainty model. Negative values and scientific notation are permitted as appropriate, `NaN` and `Infinity` rejected.

### Dataset construction

The dataset contains 12 cases per family: 12 acid-base, 12 solutions, 12 thermodynamics and 12 atom-conservation. Exactly 15 deliberately incorrect claims are included. This is **not a statistical sample** of actual language model errors; no precision, recall or F1 is claimed for real-world model output. All expected flags are disclosed in `data/cases.json` and verified by tests. Deterministic outputs are for reproducibility, not a measure of AI intelligence.

### Threats to validity

- A value that coincidentally matches within tolerance may still have invalid reasoning.
- Unsupported chemistry input becomes `Needs review`, not an automatically fabricated scientific conclusion.
- Reference assumptions may not apply to experimental environments.
- Visible synthetic examples are vulnerable to leakage into model prompts.
- Accuracy on the synthetic set measures the rule engine against its own construction, not usefulness on naturally occurring AI failures.

## Better future evaluation

Collect independently authored, source-cited scientific claims, annotate each with a qualified reviewer, adjudicate disagreements, stratify by domain and error severity, and reserve holdout examples. Measure false positives/negatives and calibration separately from UI and parser coverage. Record provenance and benchmark version in each report.
