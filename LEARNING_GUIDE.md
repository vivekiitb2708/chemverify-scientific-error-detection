# ChemVerify — learning and interview guide

## Mental model

The app uses one **deterministic reference engine** (`engine.js`). The website calls it when a user verifies a claim or browses the dataset; a Node.js command calls exactly the same engine to generate a reproducible JSON report. The Python CLI is a thin subprocess wrapper: it does *not* implement a different formula or hide a model call.

## Follow an example end-to-end

Enter `H2 + O2 -> H2O` into equation mode.

1. `parseSide` splits each side into compounds and leading coefficients.
2. `parseFormula` counts atomic symbols and subscripts in each compound.
3. Reactants: H=2, O=2. Products: H=2, O=1.
4. The comparison reports an O imbalance; it does not attempt to infer corrected products.
5. Enter `2H2 + O2 -> 2H2O`: both sides have H=4, O=2, so atom balance passes.

## Data & visualization

`data/cases.json` contains 48 reproducible inputs. Each has a domain, a check mode, an input and a truth flag stating whether an error was deliberately injected. The dashboard maps these cases to verification outcomes and renders a table and summary. Export produces a JSON report from the same checks. The chart must not be presented as real model performance.

## Interview questions

**How is this different from a general LLM judge?** The supported checks are explicit, repeatable scientific rules. A general LLM judge attempts broad semantic evaluation but may introduce its own mistakes. ChemVerify does not claim broad understanding.

**What does the reaction check miss?** Charge, hydrate notation, reaction mechanism, feasibility, actual reagent identity, physical states and whether products are correct. A balance pass is necessary in many reaction settings, but not sufficient.

**Why split a project into the UI and the engine?** Shared evaluation logic prevents test/web drift. The UI can change without altering the scientific rules.

**Why use numerical tolerance?** Floating point and reporting precision vary. A controlled tolerance is preferable to exact equality, though per-domain uncertainty and significant figures are needed for scientific use.

**How do you avoid falsely claiming model accuracy?** Label the dataset synthetic and separate injected outcome coverage from externally collected, annotated LLM responses.

**How would you turn this into a serious AI-evaluation tool?** Independently author and source error examples, audit inter-annotator agreement, add robust unit parsing, run documented model collections, and evaluate precision/recall on unseen data.

## Suggested independent contributions

- Add balanced reaction tests with nested parentheses and unsupported hydrate/charge syntax.
- Add unit conversion with explicit dimension metadata rather than unchecked number matching.
- Derive and justify a distinct absolute pH tolerance.
- Author 20 independently reviewed natural-language error examples with citations; retain human decision notes.
- Add a citation-backed factual-verification subsystem without allowing uncertain cases to be marked false automatically.

Record your own changes and experiments in commits and explain limitations openly.
