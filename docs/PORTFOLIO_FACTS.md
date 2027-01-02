# PORTFOLIO_FACTS.md — single source of truth

Every claim on the site must trace to a line in this file. Every line here cites a source:
either the owner's fact sheet (`MASTERPROMPT §1`, the owner's own statement, treated as the LinkedIn data)
or a public repo + file, read on **2026-11-21** and again on **2026-12-26** (clones of the default branch at those dates).
On **2027-01-02** the repos were checked for changes since then: only documentation and two run logs changed, and no number used here.
"Owner, 2026-12-26" marks a statement Joshua made on that date.

Rule: **never invent a metric, user count, award, date, employer or skill.** Missing is fine; made up is not.
Unverified items live in [`OPEN_QUESTIONS.md`](OPEN_QUESTIONS.md), not on the site.

Status legend: ✅ verified in a repo · 📝 owner's fact sheet (no repo evidence expected) · ⚠️ changed vs fact sheet · ❌ excluded

---

## Identity

| Fact | Status | Source |
|---|---|---|
| Name: Joshua Herbert Japheth | 📝 ✅ | MASTERPROMPT §1; `aegis/LICENSE` ("© 2026 Joshua Herbert Japheth") |
| GitHub: `stredevirad` | ✅ | `gh api user` |
| LinkedIn: `linkedin.com/in/joshuaherbertjapheth` | 📝 | MASTERPROMPT §1 |
| Location: Kochi, Kerala, India (IST, UTC+5:30) | 📝 | MASTERPROMPT §1 |
| Public email: joshuajapheth14@gmail.com | 📝 ✅ | MASTERPROMPT §1; commit author email in `stredevirad/aegis` |
| Phone number, street address | ❌ never publish | MASTERPROMPT §1 |
| B.Tech, Artificial Intelligence & Data Science, Rajagiri School of Engineering & Technology (RSET), 2024–2028, CGPA 8.52 | 📝 | MASTERPROMPT §1 |
| Positioning: AI-focused, Python-first engineer — Python backends, LLM apps and merged open-source fixes | 📝 | MASTERPROMPT §1; owner, 2026-12-26 |
| Available from May 2027 for software and AI internships and roles | 📝 | Owner, 2026-12-26 |
| Brand idea: "AI that knows when to say *I don't know*" — evidence-grounded systems that abstain rather than guess | 📝 ✅ | MASTERPROMPT §1; `aegis/README.md` ("says plainly when it can't tell", "refuses to guess when the evidence is weak") |

## Experience

### Research Intern, CUSAT — 29 Apr – 12 Jun 2026, under Dr. Sudheep Elayidom 📝
Project: **Deep Learning Tutor** (`stredevirad/DeepLearningTutor`). Features below are **what the code does now** (repo read 2026-11-21), per the ⚠️ in the fact sheet:

| Feature | Status | Source |
|---|---|---|
| Streamlit app; "design, train, understand and test small neural networks, without writing code" | ✅ | `README.md`; `app.py` |
| Simple NN (dense) + small CNN (1–3 conv blocks) for 28×28 images | ✅ | `README.md` §Train; `core/models.py` |
| Built-in datasets: Iris, Wine, Breast Cancer, Digits, MNIST, Fashion-MNIST; own CSV / ZIP-of-folders upload with safety checks | ✅ | `README.md` §Train; `core/data.py` |
| Live loss/accuracy curves during training | ✅ | `README.md`; `components/training_ui.py` |
| Stratified train/validation/test split; test set evaluated once after training; preprocessing fit on train rows only | ✅ | `README.md` §Train, §Tests |
| Confusion matrix, per-class precision/recall/F1 | ✅ | `README.md` §Understand; `components/visualizations.py` |
| Grad-CAM heatmaps (works under Keras 3) | ✅ | `core/gradcam.py`; `README.md` |
| AI tutor: Google Gemini (online) or Ollama (offline); English + Malayalam UI | ✅ | `backend/llm_api.py`, `backend/ollama_api.py`; `config/` translations |
| Agent mode (Gemini function calling) with five validated tools (`run_experiment`, `diagnose_training`, `compare_experiments`, `generate_code`, `explain_concept`) | ✅ | `agent_tools.py`; `README.md` §Ask |
| Knowledge base (RAG) over uploaded PDF/TXT: cosine similarity, BM25 fallback | ✅ | `core/rag.py` |
| Export: `.keras` model + standalone Python script reproducing the same split | ✅ | `core/codegen.py`; `README.md` |
| 478 tests (hermetic: network blocked, LLM calls faked), CI on GitHub Actions | ✅ | `README.md` §Tests; `.github/workflows/tests.yml` |
| Measured: MNIST CNN 98.7 % test accuracy, Fashion-MNIST 89.8 %, on a laptop CPU, 3 epochs | ✅ | `README.md` §Measured results (2026-11-12) |
| Sidebar switch with a trained model: 1,157 ms → 184 ms in Chrome (6.3×), by running only the open tab and switching off a per-run file scan | ✅ | `docs/PERFORMANCE.md` §1, §5 |
| Prediction for one image: 56 ms → 1.2 ms (98 % less) with `predict_on_batch` | ✅ | `docs/PERFORMANCE.md` §4 |
| Embedding memory for 500 passages: 62.4 MB → 1.8 MB (97 % less), shared float32 arrays + 768-number vectors; same top match on 20 of 20 test questions | ✅ | `docs/PERFORMANCE.md` §7 |
| CNN training on MNIST: 30.4 s → 24.8 s (18 % less), median of 5 interleaved runs, 32 batches per TensorFlow call | ✅ | `docs/PERFORMANCE.md` §7; `README.md` §Train |
| Optional MCP server that trains the built-in datasets as background jobs | ✅ | `README.md` §Remote training; `mcp_server.py` |
| Reworked after completing the NPTEL Deep Learning course | 📝 | MASTERPROMPT §1 |
| A "dashboard" | ✅ (as an API-usage panel + results views) | `README.md` §Ask ("API usage panel") |

Wording rule: describe it as an educational workbench that runs on a laptop CPU (the README says so). Do not call it production.

## Flagship projects (in this order)

### 1. LinguaGrid — `stredevirad/linguagrid` ✅ 📝 (added 2026-12-26)
- What: a desktop app that translates English ↔ Malayalam and English ↔ Hindi on a laptop CPU with the network off, and checks numbers, units, IDs, protected terms, negation and conditions. `README.md`
- **1st place, Offline AI Translation challenge, SolYield AI Hackathon 2026**, solo entry, built in 9 days. 📝 Owner, 2026-12-26 (the README dates the work 5–13 Dec 2026)
- Peak memory **5,168 MB → 1,173 MB (77 % less)**: MADLAD-400 3B int8 replaced by two pretrained IndicTrans2 200M models, int8. `evidence/madlad_tuning.txt`; `evidence/benchmark.md` §Memory
- **43 → 0 detected errors** on 64 sentences (16 in each of 4 directions; 16 + 5 + 16 + 6), compared with the raw model. The errors are the ones the app's own rule-based checks detect. `evidence/benchmark.md`
- Markers kept: `[0]` 68 of 84 (81 %) → `ZZ0ZZ` 81 of 84 (96 %), five formats tested, over Malayalam, Hindi and Tamil. `evidence/marker_survival_it2.txt`
- Short message, median: **82–170 ms** by direction (hi → en 82, ml → en 87, en → ml 153, en → hi 170), median of 3 runs, Intel Core Ultra 5 125H. `evidence/benchmark.md`
- 17 ambiguous terms, 17 clean-up rules. `README.md` §Architecture
- Rights: new work belongs to the organiser and no open-source licence is granted, so it is never called open source. `README.md` §Repository notice
- Authorship: built with AI coding assistants (Claude Code, Gemini CLI). `README.md` §Background IP & AI-use disclosure
- Full results and limits: `README.md` §Results, §Limitations.

### 2. Aegis — `stredevirad/aegis` ✅
- What: evidence-grounded incident investigation and root-cause analysis for microservices; "says plainly when it can't tell" and "refuses to guess when the evidence is weak". `README.md` L1–5
- Core rule: a **deterministic RCA engine decides** with tri-state checks (pass / fail / not evaluable); an optional LLM may select, explain and **lower** confidence, never raise it — enforced by a validator (`backend/aegis/llm/validate.py`, ADR-009). `README.md` §The rule that matters
- Stack: Python 3.12+, FastAPI, PostgreSQL (row-level security, `SKIP LOCKED` job queue), React 19 + TypeScript frontend, Docker Compose, OpenTelemetry/Prometheus/Loki/Jaeger collectors. `README.md` §Architecture, §Project layout
- Tests (current, ⚠️ differ from fact sheet's 360/134/78): **366 backend tests, 0 skipped, 137 against real PostgreSQL**; ruff + **mypy --strict**; **81 frontend unit tests**; **3 Playwright E2E tests** against the one-command stack; gitleaks over full history — all in CI. `README.md` §Results, commit `d9650e9` ("366 backend, 137 on PostgreSQL")
- Release: **v1.0.0** (2026-11-09, "portfolio release") and **v1.0.1** (2026-11-09). `gh release list -R stredevirad/aegis`
- One-command Docker demo: `scripts/demo-up.sh`. `README.md` §Quickstart
- **Scenario count behind "0 confident-wrong" — FOUND:** synthetic regression benchmark of **15 scenarios** (`eval/scenarios/s01…s15`): **12 correct, 3 appropriate abstentions, 0 confident-wrong**; plus **8 held-out real captures: 0 confident-wrong (6 abstained, 2 partially correct)**. `README.md` §Results
  - Site wording since 2026-12-26: "12 correct · 3 correctly abstained · 0 confidently wrong" on 15 **synthetic** incidents, described as a regression gate. The held-out captures and the full reading of these numbers are in `aegis/README.md` §Results (and what they don't show).
- Same snapshot, same verdict: `analyze()` uses no clock, I/O or randomness, enforced by an AST test. `README.md` §What's interesting under the hood
- Under the hood (each claim cited in the README): fail-closed multi-tenancy (`FORCE ROW LEVEL SECURITY`), PostgreSQL job queue with leases, SSRF-safe egress (62 tests), hash-chained audit log, OIDC + PKCE, pure clock-free RCA core enforced by an AST test, human-gated remediation (API only).
- Research history: error-focused querying made investigations **2.3× faster** (137 s vs 312 s), 59 % less evidence noise. `README.md` §Research history. Retired from the site on 2026-12-26: it describes the research prototype.
- Limitations stated by the repo: DEMO MODE only, no production deployment; no live LLM output accepted so far (1B local model always rejected by the validator). `README.md` §Limitations
- Authorship (repo's own disclosure): "The owner designed and directed Aegis: the scope, the architecture decisions (ADRs and LLM-council reviews) and the acceptance criteria. Claude Code wrote most of the implementation under those decisions." `README.md` §Built with AI assistance → "What I owned" must say design, architecture decisions, acceptance criteria, verification.
- Visuals: `docs/media/rca-verdict.png`, `docs/media/abstention.png`, `docs/media/demo.gif` (owner's own).

### 3. Kerala Flood GIS Agent / KeralaFloodBench — `stredevirad/kerala-flood-gis-agent` ✅
- What: an LLM agent that answers plain-English questions about the August 2018 Kerala floods by writing and running real GIS code on Sentinel-1 radar, elevation and OpenStreetMap data, and checks its own answers (AnswerChecker). `README.md` L1–4, `REPORT.md` §2
- Built on **GISclaw** (AGPL-3.0, credited). `README.md` §Credits
- Benchmark: frozen, hash-locked; 23 questions (12 parameter, 8 controls, 3 dev); 3 arms (noparam / inline / pack); 52-run matrix; gold answers from an independent script. `REPORT.md` §4
- **First benchmark run (repeat 1, `matrix_gptoss_v1`), model gpt-oss:20b (local, Ollama): 12 / 52 runs correct.** `README.md` headline table; `REPORT.md` §7
  - Key finding: **39 of the 40 incorrect runs** contain a tool call the toolkit rejects before any GIS runs — **tool-protocol confusion**, not missing domain knowledge. `README.md` §Key findings
  - Arm differences are **not statistically meaningful** (p = 1.00).
  - Site wording since 2026-12-26: leads with **363 tool calls recovered** in the 52-run benchmark (321 native tool calls rendered + 42 raw-code calls recovered; `REPORT.md` §6, F8), then the two fixes and the 20 locked questions (`REPORT.md` §4: 12 parameter + 8 controls, plus 3 for development). The scores and the failure analysis are in the project's `README.md` and `REPORT.md` §7–8.
  - A second repeat was stopped at 35/52 and is **not used**. `README.md`
- Found and fixed **two upstream GISclaw bugs**, each with a regression test (F1 empty-polygon count = 1; F2 slope on geographic DEM ≈ 89.95° for a 0.57° ramp). `README.md`, `REPORT.md` §6
- Model floor check: gpt-oss:20b 2/6 (borderline pass) vs gemini-3.5-flash-lite 1/6, qwen3.5:9b 0/6, qwen2.5-coder:7b 0/6. `README.md`
- Stack: Python, GeoPandas, Shapely, Rasterio, NumPy, Ollama; data Sentinel-1 RTC (Microsoft Planetary Computer), JRC Global Surface Water, Copernicus DEM GLO-30, OpenStreetMap. `REPORT.md` §3
- Authorship: "Implemented with AI coding agents (Codex, Claude Code) under my direction; design decisions, validation and fixes are logged in PROGRESS.md." `README.md` §Credits
- Visuals: `docs/screenshots/*.png` (GISclaw desktop UI with Kerala data — owner's run).

### 4. Cold Chain Handshake — `ColdChainHandshake/ColdChainHandshake` ✅ 📝
- What: offline-first native Android prototype for pharmaceutical (vaccine) cold-chain tracking: simulated temperature telemetry, local buffering + auto sync, breach detection, multi-level alert escalation, quarantine, hash-chained telemetry integrity, QR shipment pairing, worker + pharmacist handover with PASS/FAIL verdict. `README.md`; code under `app/src/main/java/com/coldchain/handshake/` (`safety/BreachDetector.kt`, `safety/AlertEscalationEngine.kt`, `crypto/HashChainService.kt`, `handover/HandoverOrchestrator.kt`, `ui/components/QRScannerDialog.kt`)
- Stack: Kotlin, Jetpack Compose (Material 3), Room, Supabase (postgrest-kt). `app/build.gradle`
- **Team project (team of four). Joshua owned the dispatch and handover layer.** 📝 MASTERPROMPT §1
- **1st place, THROTTLE** — 16-hour inter-college hackathon. 📝 MASTERPROMPT §1 (no repo evidence; owner's statement)

## Open source (checked 2027-01-02)

Merged pull requests, from the public GitHub search for merged pull requests by `stredevirad` outside his own projects: **49 in 18 projects**. The first was merged on 2026-09-09, the other 48 since 2026-12-11.
The site's list and both counts come from `src/content/opensource.ts`. Each line was checked against the pull request's commits.

| Project | Pull requests |
|---|---|
| CVE Binary Tool (`ossf/cve-bin-tool`) | [#6462](https://github.com/ossf/cve-bin-tool/pull/6462) (Alpine minirootfs 3.25.1: 84 of 84 regular files unpacked instead of 11), [#6460](https://github.com/ossf/cve-bin-tool/pull/6460) (Debian 12: 18 products with known CVEs instead of 16), [#6238](https://github.com/ossf/cve-bin-tool/pull/6238) (composer.lock read as UTF-8), [#7032](https://github.com/ossf/cve-bin-tool/pull/7032) (`--package-list` and `--input-file` with `--no-scan`), [#6902](https://github.com/ossf/cve-bin-tool/pull/6902), [#6945](https://github.com/ossf/cve-bin-tool/pull/6945), [#6992](https://github.com/ossf/cve-bin-tool/pull/6992), [#6925](https://github.com/ossf/cve-bin-tool/pull/6925), [#7023](https://github.com/ossf/cve-bin-tool/pull/7023) (229 pages: 38 minutes, shown as 10 before), [#6920](https://github.com/ossf/cve-bin-tool/pull/6920), [#6913](https://github.com/ossf/cve-bin-tool/pull/6913), [#6922](https://github.com/ossf/cve-bin-tool/pull/6922), [#6941](https://github.com/ossf/cve-bin-tool/pull/6941), [#6994](https://github.com/ossf/cve-bin-tool/pull/6994), [#6944](https://github.com/ossf/cve-bin-tool/pull/6944), [#6929](https://github.com/ossf/cve-bin-tool/pull/6929), [#6942](https://github.com/ossf/cve-bin-tool/pull/6942) |
| libtorrent (`arvidn/libtorrent`) | [#9463](https://github.com/arvidn/libtorrent/pull/9463) |
| PyBaMM (`pybamm-team/PyBaMM`) | [#6227](https://github.com/pybamm-team/PyBaMM/pull/6227) |
| pvlib (`pvlib/pvlib-python`) | [#2999](https://github.com/pvlib/pvlib-python/pull/2999) |
| Open-MSS (`Open-MSS/MSS`) | [#3417](https://github.com/Open-MSS/MSS/pull/3417), [#3425](https://github.com/Open-MSS/MSS/pull/3425), [#3430](https://github.com/Open-MSS/MSS/pull/3430), [#3435](https://github.com/Open-MSS/MSS/pull/3435), [#3436](https://github.com/Open-MSS/MSS/pull/3436), [#3439](https://github.com/Open-MSS/MSS/pull/3439), [#3440](https://github.com/Open-MSS/MSS/pull/3440), [#3450](https://github.com/Open-MSS/MSS/pull/3450), [#3462](https://github.com/Open-MSS/MSS/pull/3462) |
| toqito (`vprusso/toqito`) | [#2217](https://github.com/vprusso/toqito/pull/2217), [#2219](https://github.com/vprusso/toqito/pull/2219), [#2221](https://github.com/vprusso/toqito/pull/2221), [#2107](https://github.com/vprusso/toqito/pull/2107) |
| RADIS (`radis/radis`) | [#1085](https://github.com/radis/radis/pull/1085) (threshold 300 nm), [#1105](https://github.com/radis/radis/pull/1105) |
| Sentence Transformers (`huggingface/sentence-transformers`) | [#4788](https://github.com/huggingface/sentence-transformers/pull/4788), [#4789](https://github.com/huggingface/sentence-transformers/pull/4789) |
| FastMCP (`PrefectHQ/fastmcp`) | [#7987](https://github.com/PrefectHQ/fastmcp/pull/7987) |
| mitmproxy (`mitmproxy/mitmproxy`) | [#8739](https://github.com/mitmproxy/mitmproxy/pull/8739) |
| pikepdf (`pikepdf/pikepdf`) | [#800](https://github.com/pikepdf/pikepdf/pull/800) |
| Artemis (`CERT-Polska/Artemis`) | [#3786](https://github.com/CERT-Polska/Artemis/pull/3786) |
| Unstructured (`Unstructured-IO/unstructured`) | [#5099](https://github.com/Unstructured-IO/unstructured/pull/5099) |
| Visdom (`fossasia/visdom`) | [#2565](https://github.com/fossasia/visdom/pull/2565), [#2670](https://github.com/fossasia/visdom/pull/2670) |
| Tortoise ORM (`tortoise/tortoise-orm`) | [#2553](https://github.com/tortoise/tortoise-orm/pull/2553) |
| lib4sbom (`anthonyharrison/lib4sbom`) | [#141](https://github.com/anthonyharrison/lib4sbom/pull/141) (2,020 files, 20 of them SBOMs: 12.5 s → 0.95 s, measured in the pull request), [#145](https://github.com/anthonyharrison/lib4sbom/pull/145) (Juice Shop example from CycloneDX/bom-examples: 1,115 components instead of 976) |
| libpysal (`pysal/libpysal`) | [#979](https://github.com/pysal/libpysal/pull/979) |
| WikiLynx (`flamboyantpenguin/wikilynx`) | [#69](https://github.com/flamboyantpenguin/wikilynx/pull/69) (merged 2026-09-09) |

- Also reported: [astropy #21065](https://github.com/astropy/astropy/issues/21065), 8.1.0rc1 failing to write `int8` table columns to FITS. Opened 2026-12-08, closed 2026-12-16 by [#21101](https://github.com/astropy/astropy/pull/21101) from an Astropy member (8 days).
- Security advisories of CVE Binary Tool that credit `stredevirad` as the reporter: [GHSA-qxfc-c6mj-crpq](https://github.com/ossf/cve-bin-tool/security/advisories/GHSA-qxfc-c6mj-crpq) (moderate, published 2027-01-02) and [GHSA-pxpm-x4x2-62h8](https://github.com/ossf/cve-bin-tool/security/advisories/GHSA-pxpm-x4x2-62h8) (low, published 2027-01-01).

## Secondary / lab projects

- CSV Doctor (checked 2026-12-21). [Source and authorship disclosure](https://github.com/stredevirad/csv-doctor/tree/bbcb7c2377e5a74bcf544867de20b3ce5ca7d765) and [synthetic inputs, reports and cleaned copies](https://github.com/stredevirad/csv-doctor/tree/bbcb7c2377e5a74bcf544867de20b3ce5ca7d765/examples) demonstrate missing values, duplicate detection and uneven rows. Cleaning is opt-in.

| Project | Facts | Source |
|---|---|---|
| **Deep Learning Tutor** | see Experience | — |
| **Grammar Tax** (`stredevirad/grammar-tax`) ✅ | A study I designed and measured: cost of grammar-constrained (GBNF) sampling in llama.cpp on CPU. Record/replay benchmark (206 grammars incl. 198 JSONSchemaBench schemas; 23,448 replayed tokens). 3 small C++ patches → **1.47× faster full-vocab mask** (geomean, 95 % CI 1.455–1.486; 5 paired runs), median per-token mask cost **−32.7 %**, p99 **−17.9 %**, **206 of 206** grammars faster, masks **bit-identical** on 44,650 trace steps. End-to-end: **~+1.5 %** tokens/s on the default path, **+24.2 %** where the mask runs every step. **Never claim "merged" or "1.47× faster inference".** Site wording since 2026-12-26: 1.47× is always the grammar **mask**, and +24 % is always **grammar-first** sampling; the default-path figure and the upstream status are in `grammar-tax/README.md` §Results, §Status. Written with an AI assistant (Claude), disclosed. | `README.md` §Results, §Status; `RESUME.md` "Do not claim" |
| **Tern** 📝 | Redis-inspired in-memory database server — **in progress**, labelled "In progress". No public repo → no link. | MASTERPROMPT §1 |
| **UrbanTherm** 📝 | NeST Digital GIS Mapathon — **4th place of 100+ teams**. An urban heat map built from Landsat 8 satellite data. No public repo → no link. | MASTERPROMPT §1; owner, 2026-12-26 |
| **AI Resume Builder Assistant** (`stredevirad/ai-resume-builder-assistant`) ✅ | Course project, team project (archive tier). Conversational resume builder: Next.js 16 / React 19 / TS frontend, Python FastAPI backend, multi-provider LLM registry with failover (Groq, NVIDIA NIM, Ollama), **deterministic, explainable ATS-style score (no LLM produces the score)**, LaTeX → PDF across 10 templates. | `README.md` |
| **RuleLens** ✅ (local `D:\DM lab project`, not on GitHub) | Data Mining Lab course project (archive tier, team project). Apriori and FP-Growth implemented from scratch, closed frequent itemsets, association rules by support/confidence/lift, Streamlit app. No public repo → no link. | `D:\DM lab project\README.md` |
| **WebRank** ✅ (local `D:\DM course project`, not on GitHub) | Data Warehousing & Data Mining course project (archive tier, team project). ETL into DuckDB warehouse; PageRank, HITS, centrality, Louvain communities; validated against NetworkX; Streamlit dashboard. No public repo → no link. | `D:\DM course project\README.md` |
| (one private repo) | **Private. Never link, name or describe** (name kept out of this public file on purpose). | MASTERPROMPT §1 |

## Achievements and certifications 📝 (owner's fact sheet)

| Achievement | Counter value allowed |
|---|---|
| **SolYield AI Hackathon 2026 — 1st place**, Offline AI Translation challenge, solo (LinguaGrid). Owner, 2026-12-26 | "1st" |
| **V-Guard Big Idea 2026 — Special Jury Award**; one of **17 finalist teams out of 1,000+** (with teammates Rohith and Dane) | "17 of 1,000+" |
| **THROTTLE — 1st place** (Cold Chain Handshake; 16-hour inter-college hackathon, team of four) | "1st" |
| **NeST Digital GIS Mapathon — 4th of 100+ teams** (UrbanTherm). Team count: owner, 2026-12-26 | "4th" |
| **NPTEL Cloud Computing (IIT Kharagpur) — 91 %, Elite + Gold, top 5 %** | "91%" |
| **NPTEL Deep Learning (IIT Ropar) — 79 %, Elite + Silver** | "79%" |

## Skills (grouped, no bars/percentages; Python leads every list) 📝

- **Languages:** Python (primary), Java, Kotlin, SQL — (TypeScript used in Aegis frontend + this site ✅, but not a fact-sheet skill: may appear as a project stack tag only)
- **Mobile:** Android (Jetpack Compose, Room)
- **AI/ML:** TensorFlow/Keras, Grad-CAM, LLM APIs (Gemini, Ollama), agents and evaluation, RAG, MCP servers, scikit-learn (the last three: Deep Learning Tutor)
- **Backend/Data:** FastAPI, PostgreSQL, Supabase, Streamlit (Deep Learning Tutor, RuleLens, WebRank)
- **Tools:** Git, Docker, GitHub Actions, Pytest, Linux
- **Cloud/GIS:** Google Cloud, Earth Engine, QGIS

## Hard exclusions ❌ (owner's corrections — never add back)

- AtomQuest, ExaThon / VoltProof, gIGNITE, TELIPORT: unfinished or dropped — **not achievements, not shown**. (Note: `stredevirad/voltproof-exathon-2026` is public; it is deliberately **not** listed on the site.)
- NPTEL Modern C++ top 2 % — a friend's result, not Joshua's.
- C++ is **not** a headline skill (grammar-tax is C++ but appears as a performance *study*, and C++ is not in the skills list).
- "Kirito" only inside the hidden easter egg — never in visible copy, titles, meta, sitemap, PDF, README.
- No invented metrics, testimonials, "clients", visitor counters or fake GitHub stats.
- Other public repos not in the fact sheet (`student-search`, `activity-points-management-system`, `wikilynx` fork, `joshua-ai-sphere`, `GameJam`, older portfolios) are not featured. The pull request merged into the original WikiLynx is in the open source list.

## Council (Phase 0) amendments

See [`COUNCIL_PHASE0.md`](COUNCIL_PHASE0.md). Amendments folded in here (they override the 2026-11-21 wording above).
**Updated by the owner on 2026-12-26:** amendments 2, 3, 4, 6 and 9 now read as below, and rule 3 in `CLAUDE.md` is the short form.

1. **Claims ledger.** Every number on the site is a typed claim `{ value, label, source, asOf, status: 'verified' | 'owner-stated', context? }` in `src/content/`. `asOf` for repo numbers = the date read (now **2026-12-26**).
2. **Aegis.** "12 correct · 3 correctly abstained · 0 confidently wrong — on 15 synthetic incidents, which CI checks on every code push". Always "synthetic", described as a regression gate. The held-out captures and the full results are in `aegis/README.md` §Results. Test counts are static facts in the case study, never animated counters.
3. **KeralaFloodBench.** Lead: "363 tool calls recovered that the agent's parser used to miss (321 native, 42 raw code), in one 52-run benchmark". Then "2 GIS bugs fixed in the code inherited from GISclaw" and "20 locked questions". The scores and the failure analysis are in `kerala-flood-gis-agent/README.md` and `REPORT.md`.
4. **Grammar Tax.** "1.47× faster grammar mask, bit-identical output", with "+24% end-to-end throughput with grammar-first sampling, where the mask runs at every step". The default-path figure and the upstream status are in `grammar-tax/README.md`. C++ appears only in this case study's stack, never in Skills.
5. **AI-assistance disclosure.** Home page, "How I work": "I design, specify and verify. AI coding agents write much of the implementation; acceptance criteria, strict types, tests and CI decide what ships." Per case study, only what the repo states: Aegis ("Claude Code wrote most of the implementation"), KeralaFloodBench ("implemented with AI coding agents — Codex, Claude Code — under my direction"), Grammar Tax ("written with an AI assistant (Claude)"). Deep Learning Tutor and Cold Chain repos make no statement → the site makes none (→ OPEN_QUESTIONS). This portfolio's own footer + README: "Designed and directed by Joshua; built with Claude Code."
6. **Hero.** Name; "AI & Python engineer · B.Tech AI & Data Science, RSET (2024–2028)"; brand line + gloss "Systems that show their evidence — or refuse to guess when it's thin."; "Available from May 2027 for software and AI internships and roles."; Resume / GitHub / Email.
7. **Glosses** (plain English, used once near first mention): RSET = Rajagiri School of Engineering & Technology, Kochi · CUSAT = Cochin University of Science and Technology · THROTTLE = 16-hour inter-college hackathon · NPTEL = India's national online-course programme run by the IITs (proctored exam) · V-Guard Big Idea = innovation challenge run by V-Guard Industries.
   - CUSAT expansion and NPTEL/V-Guard glosses are general public knowledge about the institutions, not claims about Joshua.
8. **Awards lead with scale:** "1 of 17 finalist teams from 1,000+ — Special Jury Award, V-Guard Big Idea 2026".
9. **Status labels:** Tern = "In progress"; UrbanTherm = "An urban heat map built from Landsat 8 satellite data." (owner, 2026-12-26), 4th place, NeST Digital GIS Mapathon.
10. **Credits:** KeralaFloodBench is "built on GISclaw (open source, AGPL-3.0)" with a link to `github.com/geumjin99/GISclaw`; Cold Chain Handshake credits "team of four" (teammate names → OPEN_QUESTIONS).
11. **Production build ships without source maps.** The easter-egg nickname is in a lazy JS chunk and lightly encoded; treat it as discoverable, never as secret.

## Case-study details (verified 2026-11-21 against the repo clones)

Smaller numbers used inside case studies, each checked against the source file before publishing.

| Detail on the site | Source |
|---|---|
| Grammar Tax: Qwen2.5 vocabulary 151,936 tokens; mask cost median ~27 ms per token, "about as much as running the 0.5B model itself" | `grammar-tax/README.md` L7–8, L46 |
| Grammar Tax: median mask cost 27.3 ms → 18.5 ms; per-grammar speed-up 1.03× to 1.89×; 17,167 random-walk steps bit-identical | `grammar-tax/README.md` L53–58 |
| Grammar Tax: patches 0001–0003 = +34/−14, +12/−2, +26/−7 lines → "+72 / −23" | `grammar-tax/README.md` L72–76 |
| Grammar Tax: measured on a 4-vCPU Xeon VM, five interleaved runs | `grammar-tax/README.md` L128 |
| Deep Learning Tutor: Grad-CAM heat on the digit's pixels a median 2.7× more than chance on 300 MNIST validation digits | `DeepLearningTutor/README.md` L209–210 |
| KeralaFloodBench: benchmark files frozen with SHA-256 hashes; JRC Global Surface Water (Pekel et al. 2016) | `kerala-flood-gis-agent/REPORT.md` L84, L41 |
| Cold Chain Handshake: escalation worker → supervisor → pharmacist | `ColdChainHandshake/README.md` L66–82 |
| WebRank: scalability benchmarked up to the 5-million-edge web-Google graph | `D:\DM course project\README.md` L7–8 |
