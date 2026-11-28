# Portfolio Evidence Registry (`data/evidence/`)

Every quantitative claim across `data/profile.json`, `data/projects/*.json`, case-study pages, and research pages must either:
1. Reference a verified JSON artifact stored in this directory via `"status": "verified"` and `"evidence": "data/evidence/<file>.json"`, **or**
2. Be explicitly marked `"status": "todo"` until verified benchmarks or official records are attached.

## Verification Policy
- Enforced automatically in CI via `node scripts/check-claims.mjs`.
- Zero fabricated numbers, DOIs, or unverified accuracy claims are permitted.
- Clinical/medical prototypes (`GlucoTwin AI` and `Medical Equipment Failure Predictor`) carry an explicit non-certified research prototype disclaimer.

## Registered Evidence Artifacts
- `tracerecover-benchmark.json` — 100 benchmark tasks, 300 paired evaluation runs, fault-injection recovery rates, 0% hallucination, McNemar test `p = 1.03e-25`, QLoRA dataset counts.
- `superr-selector-metrics.json` — 237,170 raw records (883 matches) refined to 193,988 validated IPL/T20I deliveries (819 matches), Rank #46 IPL Crunch '26.
- `urbanshield-validation.json` — 15/15 automated tests passing across Bengaluru MCDA + Dijkstra routing backend.
- `glucotwin-cohort.json` — 112,462 Shanghai T2DM CGM readings, 60-min and 120-min multi-horizon forecasting pipeline.
- `medical-equipment-prototype.json` — Engineering prototype status, SHAP + Isolation Forest architecture record.
- `waste-cnn-benchmark.json` — 2,527 TrashNet images, stratified 70:15:15 split, EfficientNet-B0 79.90% test accuracy & 79.73% weighted F1-score (SACSCJ 2026).
- `air2026-sumo-results.json` — AIR 2026 (Springer LNNS, accepted 15 Apr 2026) 5-intersection SUMO results: 4.25% queue reduction & 1.10% wait reduction for PPO, 3.46% queue reduction for self-healing PPO.
