// Projects. Every claim cites its source; see docs/PORTFOLIO_FACTS.md.
// Read date for all repo-backed numbers: 2026-12-26.
import type { Claim, Project } from './types';

const READ = '2026-12-26';

const gh = (repo: string, path = '') => `https://github.com/${repo}${path}`;

// ---------- Aegis ----------
const aegisRepo = 'stredevirad/aegis';
const aegisResults = gh(aegisRepo, '#results-and-what-they-dont-show');

export const aegisHeadline: Claim = {
  value: '12 correct · 3 correctly abstained · 0 confidently wrong',
  label: 'on 15 synthetic incidents, which CI checks on every code push',
  source: { label: 'aegis/README.md · Results', href: aegisResults },
  asOf: READ,
  status: 'verified',
};

// ---------- KeralaFloodBench ----------
const keralaRepo = 'stredevirad/kerala-flood-gis-agent';

export const keralaHeadline: Claim = {
  value: '363 tool calls recovered',
  label: 'that the agent’s parser used to miss (321 native, 42 raw code), in one 52-run benchmark',
  source: { label: 'kerala-flood-gis-agent/REPORT.md · §6', href: gh(keralaRepo, '/blob/HEAD/REPORT.md') },
  asOf: READ,
  status: 'verified',
};

// ---------- Grammar Tax ----------
const grammarRepo = 'stredevirad/grammar-tax';

export const grammarHeadline: Claim = {
  value: '1.47× faster grammar mask',
  label: 'with bit-identical output, across 206 of 206 grammars',
  context: '+24% end-to-end throughput with grammar-first sampling, where the mask runs at every step',
  source: { label: 'grammar-tax/README.md · Results', href: gh(grammarRepo, '#results') },
  asOf: READ,
  status: 'verified',
};

// ---------- Deep Learning Tutor ----------
const tutorRepo = 'stredevirad/DeepLearningTutor';
const tutorPerf = gh(tutorRepo, '/blob/HEAD/docs/PERFORMANCE.md');

const tutorHeadline: Claim = {
  value: '6.3× faster sidebar clicks',
  label: 'from 1,157 ms to 184 ms in Chrome, by running only the open tab and skipping a per-click file scan',
  source: { label: 'DeepLearningTutor/docs/PERFORMANCE.md · §1', href: tutorPerf },
  asOf: READ,
  status: 'verified',
};

// ---------- LinguaGrid ----------
const linguagridRepo = 'stredevirad/linguagrid';

const linguagridHeadline: Claim = {
  value: '77% less peak memory',
  label: 'from 5,168 MB to 1,173 MB, by replacing a 3B-parameter model with two pretrained 200M ones (IndicTrans2, int8)',
  source: { label: 'linguagrid/evidence · madlad_tuning.txt and benchmark.md', href: gh(linguagridRepo, '/tree/HEAD/evidence') },
  asOf: READ,
  status: 'verified',
};

export const projects: Project[] = [
  {
    slug: 'linguagrid',
    title: 'LinguaGrid',
    kicker: 'Offline translation · challenge winner',
    tier: 'flagship',
    tags: ['ai', 'backend'],
    oneLiner:
      'A desktop app that translates English to and from Malayalam and Hindi with the network off, and checks that numbers, units and IDs survive.',
    whyHard:
      'Small translation models quietly change details. LinguaGrid catches that on a laptop CPU, in under half a second for a short message.',
    headline: linguagridHeadline,
    role: 'Solo project, built in 9 days',
    award: '1st place, SolYield AI translation',
    year: '2026',
    stack: ['Python', 'FastAPI', 'React', 'CTranslate2', 'IndicTrans2'],
    skills: ['python', 'fastapi', 'pytest', 'git'],
    repo: gh(linguagridRepo),
    cover: { seed: 23, motif: 'rings' },
    caseStudy: {
      problem:
        'A raw translation model changes the details that matter in solar work: “-2.5 kW” loses its minus sign, “INV-03” gains spaces, and a PV “string” becomes a cord. LinguaGrid protects those details, on a laptop with no network.',
      approach: [
        'Numbers, units, IDs and protected terms are swapped for markers before translation and put back after. I tested five marker formats to pick the one that survives best.',
        'Automatic checks compare each translation with its source: numbers, units, IDs, names, negation and conditions.',
        'A sentence that fails a check is retried, then repaired, and is flagged for review if no version passes.',
        'Domain rules pick the right sense of 17 ambiguous terms, so “string” becomes “PV string” in a solar text.',
        'The models run inside the app on the CPU, with no network calls.',
      ],
      architecture: {
        summary:
          'Text goes from the desktop window to a Python engine in memory. The engine picks the domain sense, hides values behind markers and translates with IndicTrans2 on the CPU. It then restores the values and checks the result against the source. A failed check sends the sentence back for a retry or a repair.',
        nodes: [
          { id: 'ui', label: 'Desktop window', sub: 'React · pywebview', x: 20, y: 30, kind: 'input' },
          { id: 'api', label: 'Python engine', sub: 'FastAPI, in memory', x: 270, y: 30 },
          { id: 'ctx', label: 'Domain context', sub: '17 ambiguous terms', x: 520, y: 30 },
          { id: 'mask', label: 'Value markers', sub: 'numbers · units · IDs', x: 770, y: 30, kind: 'core' },
          { id: 'model', label: 'IndicTrans2 200M', sub: 'CTranslate2 · int8 · CPU', x: 770, y: 175, kind: 'model' },
          { id: 'restore', label: 'Restore values', sub: '+ 17 clean-up rules', x: 520, y: 175 },
          { id: 'check', label: 'Automatic checks', sub: 'against the source', x: 270, y: 175, kind: 'core' },
          { id: 'out', label: 'Translation', sub: 'text · warnings · timing', x: 20, y: 175, kind: 'output' },
          { id: 'retry', label: 'Retry and repair', sub: 'then back to the model', x: 520, y: 320 },
        ],
        edges: [
          { from: 'ui', to: 'api' },
          { from: 'api', to: 'ctx' },
          { from: 'ctx', to: 'mask' },
          { from: 'mask', to: 'model' },
          { from: 'model', to: 'restore' },
          { from: 'restore', to: 'check' },
          { from: 'check', to: 'out' },
          { from: 'check', to: 'retry', dashed: true, label: 'failed' },
        ],
      },
      ownership: {
        mine: ['Solo entry: the model choice, the checks, the benchmarks and the desktop app.'],
        agents: 'Built with AI coding assistants (Claude Code and Gemini CLI), as the repo’s README states.',
      },
      results: [
        linguagridHeadline,
        {
          value: '43 → 0 detected errors',
          label: 'in numbers, units, names and negation on 64 test sentences, compared with the raw model',
          source: { label: 'linguagrid/evidence/benchmark.md', href: gh(linguagridRepo, '/blob/HEAD/evidence/benchmark.md') },
          asOf: READ,
          status: 'verified',
        },
        {
          value: '81% → 96% of markers survive',
          label: '68 → 81 of 84, by testing five marker formats',
          source: { label: 'linguagrid/evidence/marker_survival_it2.txt', href: gh(linguagridRepo, '/blob/HEAD/evidence/marker_survival_it2.txt') },
          asOf: READ,
          status: 'verified',
        },
        {
          value: '82–170 ms',
          label: 'median time for a short message on a laptop CPU, depending on the direction',
          source: { label: 'linguagrid/evidence/benchmark.md', href: gh(linguagridRepo, '/blob/HEAD/evidence/benchmark.md') },
          asOf: READ,
          status: 'verified',
        },
      ],
      caveats: [
        'Errors are the ones the app’s automatic checks detect, over 16 sentences in each of 4 directions.',
        'Memory is the peak for the whole process, measured on the same laptop for the old and new models.',
        'Timings are medians of three benchmark runs on an Intel Core Ultra 5 125H.',
      ],
      credits: [
        'Translation models: IndicTrans2 by AI4Bharat (MIT), converted for CTranslate2 by adalat-ai.',
        'Made for the SolYield AI Hackathon 2026. New work in the repository belongs to the organiser.',
      ],
    },
  },
  {
    slug: 'aegis',
    title: 'Aegis',
    kicker: 'Incident root-cause analysis',
    tier: 'flagship',
    tags: ['ai', 'backend'],
    oneLiner:
      'When a microservice breaks, Aegis names the service that caused it, shows the evidence — and says so plainly when it can’t tell.',
    whyHard:
      'Telemetry is noisy and incomplete. The hard part is never sounding more confident than the data: a deterministic engine decides, and the LLM may only explain or lower confidence.',
    headline: aegisHeadline,
    role: 'Solo project · design, architecture decisions, acceptance criteria, verification',
    year: '2026',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'TypeScript', 'React', 'Docker', 'OpenTelemetry'],
    skills: ['python', 'fastapi', 'postgresql', 'sql', 'docker', 'gh-actions', 'pytest', 'agents-eval', 'llm-apis', 'git', 'linux'],
    repo: gh(aegisRepo),
    cover: { seed: 7, motif: 'graph' },
    cardImage: {
      name: 'aegis-card',
      alt: 'Aegis verdict panel: “Not enough evidence — next check: find out which services frontend depends on”, and “No root cause is stated”.',
    },
    image: {
      name: 'aegis-abstention',
      alt: 'Aegis abstention screen: “Not enough evidence”, no root cause named, with the next checks to run and the coverage gaps that stopped it.',
      caption: 'An abstention: no root cause named — the next checks to run instead, and the coverage gaps that stopped it.',
    },
    gallery: [
      {
        name: 'aegis-verdict',
        alt: 'Aegis verdict screen: “Strongly supported: catalog — change-induced (feature flag)”, with six passed checks, each citing evidence IDs.',
        caption: 'A confirmed verdict. Every passed check cites the evidence behind it.',
      },
    ],
    caseStudy: {
      problem:
        'During an outage, on-call engineers have metrics, logs and traces from dozens of services and very little time. An AI assistant that guesses makes it worse: a confident wrong root cause sends the whole team down the wrong path.',
      approach: [
        'A deterministic root-cause engine tests each candidate service against explicit checks that can pass, fail or be “not evaluable”: baseline validity, failure propagation in traces, isolation, recent changes, agreement across metrics, logs and traces.',
        'It names a root cause only when those checks support it. Otherwise the verdict is “not enough evidence”, with the next checks to run.',
        'An optional LLM may pick among the engine’s candidates, explain them with citations and lower confidence — never raise it. That rule is enforced by a validator in code, not by a prompt.',
        'Telemetry reaches the model only inside a randomly delimited, explicitly untrusted data block, so instructions injected into logs are treated as data.',
        'Under the hood: tenant isolation with PostgreSQL row-level security, a job queue in PostgreSQL (SKIP LOCKED + leases), SSRF-safe egress, a hash-chained audit log, and a pure, clock-free analysis core.',
      ],
      architecture: {
        summary:
          'Alerts are ingested and queued in PostgreSQL. A worker collects metrics, logs and traces into a redacted snapshot, which a pure analysis core turns into an evidence graph with a verdict. An optional, bounded LLM can only explain or lower confidence. Results reach the React UI through the API, and every action is written to a hash-chained audit log.',
        nodes: [
          { id: 'alert', label: 'Alerts & webhooks', sub: 'Alertmanager', x: 20, y: 30, kind: 'input' },
          { id: 'ingest', label: 'Ingestion', sub: 'dedupe · grouping', x: 270, y: 30 },
          { id: 'queue', label: 'PostgreSQL queue', sub: 'SKIP LOCKED + leases', x: 520, y: 30, kind: 'store' },
          { id: 'worker', label: 'Worker', sub: 'investigation jobs', x: 770, y: 30 },
          { id: 'collect', label: 'Collectors', sub: 'Prometheus · Loki · Jaeger', x: 770, y: 175, kind: 'input' },
          { id: 'snap', label: 'Telemetry snapshot', sub: 'redacted', x: 520, y: 175 },
          { id: 'core', label: 'Pure RCA core', sub: 'pass · fail · not evaluable', x: 270, y: 175, kind: 'core' },
          { id: 'graph', label: 'Evidence graph', sub: 'verdict · checks · next checks', x: 20, y: 175, kind: 'output' },
          { id: 'llm', label: 'Bounded LLM', sub: 'select · explain · lower only', x: 20, y: 320, kind: 'model' },
          { id: 'api', label: 'FastAPI + React UI', sub: 'live progress (SSE)', x: 270, y: 320 },
          { id: 'rem', label: 'Remediation', sub: 'two-person approval', x: 520, y: 320 },
          { id: 'audit', label: 'Audit log', sub: 'hash-chained', x: 270, y: 465, kind: 'store' },
        ],
        edges: [
          { from: 'alert', to: 'ingest' },
          { from: 'ingest', to: 'queue' },
          { from: 'queue', to: 'worker' },
          { from: 'worker', to: 'collect' },
          { from: 'collect', to: 'snap' },
          { from: 'snap', to: 'core' },
          { from: 'core', to: 'graph' },
          { from: 'graph', to: 'llm', dashed: true, label: 'optional' },
          { from: 'graph', to: 'api' },
          { from: 'graph', to: 'rem' },
          { from: 'api', to: 'audit' },
        ],
      },
      ownership: {
        mine: [
          'Scope and the core rule: deterministic checks decide; the LLM may only explain or lower confidence.',
          'Architecture decisions, recorded as ADRs and reviewed with LLM-council sessions.',
          'Acceptance criteria and the verification ledger that every claim in the README points to.',
        ],
        agents: 'Claude Code wrote most of the implementation under those decisions (stated in the repo’s README).',
      },
      results: [
        aegisHeadline,
        {
          value: '366 backend tests',
          label: '137 of them against real PostgreSQL; plus mypy --strict, 81 frontend unit tests and 3 Playwright end-to-end tests, all in CI',
          source: { label: 'aegis/README.md · Results (CI)', href: gh(aegisRepo, '/actions/workflows/ci.yml') },
          asOf: READ,
          status: 'verified',
        },
        {
          value: 'v1.0.0 → v1.0.1',
          label: 'tagged releases with a one-command Docker demo',
          source: { label: 'GitHub releases', href: gh(aegisRepo, '/releases') },
          asOf: '2026-11-09',
          status: 'verified',
        },
        {
          value: 'Repeatable verdicts',
          label: 'the same telemetry snapshot always gives the same verdict: the analysis core uses no clock, I/O or randomness, and a test enforces it',
          source: { label: 'aegis/README.md · Under the hood', href: gh(aegisRepo, '#whats-interesting-under-the-hood') },
          asOf: READ,
          status: 'verified',
        },
      ],
      caveats: [
        'The 15 scenarios are synthetic and act as a regression gate: a change that breaks one fails the build.',
        'The LLM guardrail holds: the validator rejected every out-of-bounds answer from a 1B local model, and the rule-based verdict stood.',
      ],
    },
  },
  {
    slug: 'kerala-flood-bench',
    title: 'KeralaFloodBench',
    kicker: 'LLM GIS agent + benchmark',
    tier: 'flagship',
    tags: ['ai', 'gis'],
    oneLiner:
      'An AI agent that answers questions about the 2018 Kerala floods by writing and running real GIS code on satellite radar, elevation and map data.',
    whyHard:
      'Knowing the right expert settings and running the analysis are two different skills. I built a frozen benchmark that measures them separately.',
    headline: keralaHeadline,
    role: 'Solo project · built on the open-source GISclaw agent',
    year: '2026',
    stack: ['Python', 'GeoPandas', 'Rasterio', 'Shapely', 'Ollama', 'Sentinel-1', 'Copernicus DEM', 'OpenStreetMap'],
    skills: ['python', 'agents-eval', 'llm-apis', 'pytest', 'docker', 'git', 'gh-actions'],
    repo: gh(keralaRepo),
    cover: { seed: 18, motif: 'radar' },
    image: {
      name: 'kerala-flood-map',
      alt: 'Map of Ernakulam and Alappuzha districts from Sentinel-1 radar, 21 August 2018: detected flood in blue, permanent water in navy.',
      caption: 'Flood extent on 21 Aug 2018 from Sentinel-1 radar (threshold −14 dB). Contains modified Copernicus Sentinel-1 data (2018).',
    },
    gallery: [
      {
        name: 'kerala-histogram',
        alt: 'Histogram of radar backscatter with water and land peaks, and four threshold candidates marked; the chosen threshold is −14.0 dB.',
        caption: 'Choosing the water threshold: Otsu and Kittler–Illingworth sat on the land shoulder, so I read −14 dB from the valley and checked ±1 dB around it.',
      },
    ],
    caseStudy: {
      problem:
        'Questions like “how many hospitals in Alappuzha were flood-affected?” need a GIS analyst’s expert choices: the radar water threshold, the buffer distance, a point versus a polygon. An LLM agent needs that expertise and the skill to run the analysis, so I measure the two separately.',
      approach: [
        'An agent layer on top of GISclaw: a ReAct loop with a Python sandbox and geoprocessing tools, plus an AnswerChecker that rejects implausible answers (wrong unit, an area computed in degrees) and lets the agent retry.',
        'A domain pack serves each expert parameter with its value, unit and provenance through a domain_param tool.',
        'A frozen, hash-locked benchmark: 20 questions, plus 3 for development, with gold answers from an independent script that never imports the agent, and three arms — the model picks the settings, gets them inline, or fetches them from the pack.',
        'Sandbox isolation: the agent only ever sees the data layers, never the gold answers, rubric or pack files.',
      ],
      architecture: {
        summary:
          'A plain-English question goes to the agent, which calls GIS tools in a sandbox holding radar, elevation and map layers, and can fetch expert settings from a domain pack. Its answer file passes an AnswerChecker, then a scorer compares it with gold answers computed by an independent script. Every benchmark file is frozen by SHA-256 hashes. Every run is then diagnosed.',
        nodes: [
          { id: 'q', label: 'Question', sub: 'plain English', x: 20, y: 30, kind: 'input' },
          { id: 'agent', label: 'Agent', sub: 'ReAct loop on GISclaw', x: 270, y: 30, kind: 'core' },
          { id: 'tools', label: 'Tools', sub: 'geoprocess · execute', x: 520, y: 30 },
          { id: 'data', label: 'Sandbox data', sub: 'Sentinel-1 · DEM · OSM', x: 770, y: 30, kind: 'store' },
          { id: 'model', label: 'gpt-oss:20b', sub: 'local, via Ollama', x: 270, y: 175, kind: 'model' },
          { id: 'pack', label: 'Domain pack', sub: 'values + provenance', x: 520, y: 175, kind: 'store' },
          { id: 'answer', label: 'answer.json', sub: 'value · unit · params', x: 770, y: 175, kind: 'output' },
          { id: 'checker', label: 'AnswerChecker', sub: 'units · plausibility · retry', x: 770, y: 320, kind: 'core' },
          { id: 'scorer', label: 'Scorer', sub: 'frozen rubric', x: 520, y: 320, kind: 'core' },
          { id: 'gold', label: 'Gold answers', sub: 'independent script', x: 270, y: 320, kind: 'store' },
          { id: 'hash', label: 'SHA-256 freeze', sub: 'questions · gold · layers', x: 20, y: 320, kind: 'store' },
          { id: 'tax', label: 'Run diagnosis', sub: 'per run', x: 520, y: 465, kind: 'output' },
        ],
        edges: [
          { from: 'q', to: 'agent' },
          { from: 'agent', to: 'tools' },
          { from: 'tools', to: 'data' },
          { from: 'agent', to: 'model' },
          { from: 'tools', to: 'pack', label: 'domain_param' },
          { from: 'data', to: 'answer' },
          { from: 'answer', to: 'checker' },
          { from: 'checker', to: 'scorer' },
          { from: 'gold', to: 'scorer' },
          { from: 'hash', to: 'gold' },
          { from: 'scorer', to: 'tax' },
        ],
      },
      ownership: {
        mine: [
          'The benchmark design: questions, three arms and the frozen rubric.',
          'Validation of the gold answers and the radar threshold, including the sensitivity analysis.',
          'Diagnosis of every run, the reply-parser rewrite and the fixes to the inherited GISclaw code.',
        ],
        agents: 'Implemented with AI coding agents (Codex, Claude Code) under my direction; decisions, validation and fixes are logged in PROGRESS.md (stated in the repo’s README).',
      },
      results: [
        keralaHeadline,
        {
          value: '2 GIS bugs fixed',
          label: 'in the code inherited from GISclaw, each with a regression test: empty areas counted as 1 point, and a 0.57° slope read as ~89.95°',
          source: { label: 'kerala-flood-gis-agent/REPORT.md · §6', href: gh(keralaRepo, '/blob/HEAD/REPORT.md') },
          asOf: READ,
          status: 'verified',
        },
        {
          value: '20 locked questions',
          label: 'with answers from an independent script that never imports the agent; questions, answers and data layers are frozen with SHA-256 hashes',
          source: { label: 'kerala-flood-gis-agent/REPORT.md · §4', href: gh(keralaRepo, '/blob/HEAD/REPORT.md') },
          asOf: READ,
          status: 'verified',
        },
      ],
      caveats: [
        'The benchmark run used gpt-oss:20b on a local machine, through Ollama.',
        'The radar water threshold (−14 dB) was read from the histogram and tested at ±1 dB.',
        'Elevation comes from the Copernicus GLO-30 surface model.',
      ],
      credits: [
        'Built on GISclaw (open source, AGPL-3.0) — github.com/geumjin99/GISclaw.',
        'Contains modified Copernicus Sentinel-1 data (2018), via Microsoft Planetary Computer; JRC Global Surface Water (Pekel et al. 2016); Copernicus DEM GLO-30; © OpenStreetMap contributors (ODbL).',
      ],
    },
  },
  {
    slug: 'cold-chain-handshake',
    title: 'Cold Chain Handshake',
    kicker: 'Offline-first Android · hackathon winner',
    tier: 'flagship',
    tags: ['android'],
    oneLiner:
      'An Android app that keeps a vaccine shipment’s temperature history and chain of custody trustworthy — even when the network isn’t.',
    whyHard:
      'Phones go offline, loggers disconnect and handovers happen in a hurry. Every record has to stay verifiable: hash-chained logs, a QR handover and a PASS / FAIL verdict at delivery.',
    headline: {
      value: '1st place',
      label: 'THROTTLE — a 16-hour inter-college hackathon',
      context: 'Team of four · I owned the dispatch and handover layer',
      source: { label: 'Owner’s record' },
      asOf: '2026',
      status: 'owner-stated',
    },
    role: 'Team of four · I owned the dispatch and handover layer',
    team: 'Team project (4)',
    award: '1st place, THROTTLE',
    year: '2026',
    stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Supabase'],
    skills: ['kotlin', 'android', 'supabase', 'sql', 'git'],
    repo: gh('ColdChainHandshake/ColdChainHandshake'),
    cover: { seed: 42, motif: 'chain' },
    caseStudy: {
      problem:
        'Vaccines and insulin have to stay inside a narrow temperature range from depot to pharmacy. When a logger disconnects or the network drops, nobody can say what happened on the road — or whether the record was changed afterwards.',
      approach: [
        'Offline first: Room buffers every reading on the phone and syncs to Supabase when the network returns.',
        'A safety engine detects temperature breaches, escalates alerts from worker to supervisor to pharmacist, and quarantines the shipment.',
        'Telemetry is hash-chained, so the receiving pharmacist can check that nothing was altered on the way.',
        'Handover: QR pairing between phones, worker and pharmacist sign-off, and a PASS / FAIL verdict.',
      ],
      architecture: {
        summary:
          'A shipment is dispatched and paired to a logger by QR code. Simulated temperature readings are buffered in Room and synced to Supabase. A breach detector escalates alerts and can quarantine the shipment. Readings are hash-chained, and at delivery the handover step checks signatures and the chain to give a PASS or FAIL verdict. Highlighted nodes are the layer I owned.',
        nodes: [
          { id: 'dispatch', label: 'Dispatch', sub: 'create shipment', x: 20, y: 30, kind: 'input', owned: true },
          { id: 'pair', label: 'QR pairing', sub: 'logger ↔ shipment', x: 270, y: 30, owned: true },
          { id: 'stream', label: 'Temperature stream', sub: 'simulated logger', x: 520, y: 30, kind: 'input' },
          { id: 'room', label: 'Room', sub: 'offline-first buffer', x: 770, y: 30, kind: 'store' },
          { id: 'sync', label: 'Sync', sub: 'when the network returns', x: 770, y: 175 },
          { id: 'supa', label: 'Supabase', sub: 'Postgres + REST', x: 770, y: 320, kind: 'store' },
          { id: 'breach', label: 'Breach detector', sub: 'safe range checks', x: 520, y: 175, kind: 'core' },
          { id: 'esc', label: 'Alert escalation', sub: 'worker → supervisor → pharmacist', x: 270, y: 175, kind: 'core' },
          { id: 'quar', label: 'Quarantine', sub: 'hold the shipment', x: 20, y: 175, kind: 'output' },
          { id: 'hash', label: 'Hash chain', sub: 'tamper-evident log', x: 520, y: 320, kind: 'core' },
          { id: 'hand', label: 'Handover', sub: 'signatures · QR', x: 270, y: 320, kind: 'core', owned: true },
          { id: 'verdict', label: 'PASS / FAIL', sub: 'at delivery', x: 20, y: 320, kind: 'output', owned: true },
        ],
        edges: [
          { from: 'dispatch', to: 'pair' },
          { from: 'pair', to: 'stream' },
          { from: 'stream', to: 'room' },
          { from: 'room', to: 'sync' },
          { from: 'sync', to: 'supa' },
          { from: 'stream', to: 'breach' },
          { from: 'breach', to: 'esc' },
          { from: 'esc', to: 'quar' },
          { from: 'breach', to: 'hash', label: 'logged' },
          { from: 'hash', to: 'hand' },
          { from: 'hand', to: 'verdict' },
        ],
      },
      ownership: {
        mine: ['The dispatch and handover layer: creating shipments, QR pairing, and the handover flow that ends in the PASS / FAIL verdict.'],
        team: 'Built in 16 hours by a team of four; my teammates built the other layers.',
      },
      results: [
        {
          value: '1st place',
          label: 'THROTTLE, a 16-hour inter-college hackathon (team of four)',
          source: { label: 'Owner’s record' },
          asOf: '2026',
          status: 'owner-stated',
        },
        {
          value: 'Native Android',
          label: 'Kotlin + Jetpack Compose UI, Room for local storage, Supabase for sync',
          source: { label: 'ColdChainHandshake/app/build.gradle', href: gh('ColdChainHandshake/ColdChainHandshake', '/blob/HEAD/app/build.gradle') },
          asOf: READ,
          status: 'verified',
        },
      ],
      caveats: ['Built as a hackathon prototype, with a simulated temperature logger.'],
    },
  },
  {
    slug: 'deep-learning-tutor',
    title: 'Deep Learning Tutor',
    kicker: 'Research internship · CUSAT',
    tier: 'lab',
    tags: ['ai'],
    oneLiner:
      'A Streamlit workbench for learning deep learning by doing: train small networks, watch live curves, see Grad-CAM, and ask an AI tutor in English or Malayalam.',
    whyHard:
      'It teaches good habits by example: a held-out test set is used exactly once, after training. I also profiled the app and sped it up, so a sidebar click takes under 0.2 seconds.',
    headline: tutorHeadline,
    role: 'Research internship project at CUSAT, under Dr. Sudheep Elayidom',
    year: '2026',
    stack: ['Python', 'TensorFlow / Keras', 'Streamlit', 'Gemini', 'Ollama', 'scikit-learn', 'MCP'],
    skills: ['python', 'tensorflow', 'gradcam', 'llm-apis', 'agents-eval', 'pytest', 'gh-actions', 'git', 'scikit-learn', 'streamlit', 'rag', 'mcp'],
    repo: gh('stredevirad/DeepLearningTutor'),
    cover: { seed: 3, motif: 'grid' },
    image: {
      name: 'dlt-gradcam',
      alt: 'Deep Learning Tutor test tab: a handwritten 7, the 28×28 input the model sees, and a Grad-CAM heatmap over the stroke.',
      caption: 'Test tab: prediction plus a Grad-CAM heatmap of where the network looked.',
    },
    gallery: [
      {
        name: 'dlt-result',
        alt: 'Deep Learning Tutor result card after training on Iris, with validation and test accuracy shown side by side.',
        caption: 'Result card: validation and test accuracy side by side, with the size of the test set.',
      },
    ],
    caseStudy: {
      problem:
        'Students learning deep learning often copy notebooks they don’t understand or use toy demos that hide the details. This workbench shows every step, in English or Malayalam.',
      approach: [
        'Configure a dense network or a small CNN in the sidebar and train it on built-in datasets (Iris, Wine, Breast Cancer, Digits, MNIST, Fashion-MNIST) or your own CSV / ZIP of images, with upload safety checks.',
        'Three splits with one job each: train, validate (live curves, early stopping), and a test set evaluated exactly once, after training.',
        'Understand the run: confusion matrix, per-class precision / recall / F1, and Grad-CAM heatmaps for image predictions.',
        'An AI tutor (Google Gemini online or Ollama offline) in English or Malayalam, an agent mode with five validated tools, a knowledge base over your own PDFs, and an optional MCP server that trains models in the background.',
        'Export the trained model and a standalone Python script that reproduces the same split.',
      ],
      architecture: {
        summary:
          'The Streamlit UI drives a UI-independent core: data splitting and preprocessing, model builders, training and evaluation, Grad-CAM and export. Results feed an AI tutor backed by Gemini or Ollama, which can retrieve from a knowledge base and call validated tools in agent mode.',
        nodes: [
          { id: 'ui', label: 'Streamlit UI', sub: '4 tabs · English + Malayalam', x: 20, y: 30, kind: 'input' },
          { id: 'data', label: 'Data', sub: 'split · fit on train only', x: 270, y: 30 },
          { id: 'models', label: 'Models', sub: 'dense NN · small CNN', x: 520, y: 30 },
          { id: 'train', label: 'Training', sub: 'live curves · early stop', x: 770, y: 30, kind: 'core' },
          { id: 'eval', label: 'Evaluation', sub: 'test set once · per class', x: 770, y: 175, kind: 'output' },
          { id: 'gradcam', label: 'Grad-CAM', sub: 'where the model looked', x: 520, y: 175 },
          { id: 'export', label: 'Export', sub: '.keras + script', x: 270, y: 175, kind: 'output' },
          { id: 'rag', label: 'Knowledge base', sub: 'cosine + BM25', x: 20, y: 320, kind: 'store' },
          { id: 'tutor', label: 'AI tutor', sub: 'Gemini · Ollama', x: 270, y: 320, kind: 'model' },
          { id: 'agent', label: 'Agent mode', sub: '5 validated tools', x: 520, y: 320, kind: 'model' },
        ],
        edges: [
          { from: 'ui', to: 'data' },
          { from: 'data', to: 'models' },
          { from: 'models', to: 'train' },
          { from: 'train', to: 'eval' },
          { from: 'eval', to: 'gradcam' },
          { from: 'gradcam', to: 'export' },
          { from: 'eval', to: 'tutor' },
          { from: 'rag', to: 'tutor' },
          { from: 'tutor', to: 'agent' },
        ],
      },
      ownership: {
        mine: [
          'Built during my research internship at CUSAT (29 Apr – 12 Jun 2026) under Dr. Sudheep Elayidom.',
          'Reworked after I completed the NPTEL Deep Learning course: a test-once split, measured results and a performance rework.',
        ],
      },
      results: [
        tutorHeadline,
        {
          value: '97% less embedding memory',
          label: '62.4 MB → 1.8 MB for 500 passages, with shared float32 arrays and 768-number vectors; same top match on 20 of 20 test questions',
          source: { label: 'DeepLearningTutor/docs/PERFORMANCE.md · §7', href: tutorPerf },
          asOf: READ,
          status: 'verified',
        },
        {
          value: '98% less time per prediction',
          label: '56 ms → 1.2 ms per image, by calling predict_on_batch',
          source: { label: 'DeepLearningTutor/docs/PERFORMANCE.md · §4', href: tutorPerf },
          asOf: READ,
          status: 'verified',
        },
        {
          value: '18% shorter training',
          label: 'for the image model on MNIST (30.4 s → 24.8 s, median of 5 runs), by grouping 32 batches per TensorFlow call',
          source: { label: 'DeepLearningTutor/docs/PERFORMANCE.md · §7', href: tutorPerf },
          asOf: READ,
          status: 'verified',
        },
        {
          value: '98.7%',
          label: 'MNIST test accuracy for the small CNN (3 epochs on a laptop CPU); Fashion-MNIST 89.8%',
          source: { label: 'DeepLearningTutor/README.md · Measured results', href: gh('stredevirad/DeepLearningTutor', '#measured-results') },
          asOf: '2026-11-12',
          status: 'verified',
        },
        {
          value: '2.7×',
          label: 'Grad-CAM heat lands on the digit’s pixels a median 2.7× more than chance (300 MNIST validation digits)',
          source: { label: 'DeepLearningTutor/README.md · Measured results', href: gh('stredevirad/DeepLearningTutor', '#measured-results') },
          asOf: '2026-11-12',
          status: 'verified',
        },
        {
          value: '478 tests',
          label: 'hermetic: network blocked, every Gemini and Ollama call faked; run in GitHub Actions',
          source: { label: 'DeepLearningTutor/README.md · Tests', href: gh('stredevirad/DeepLearningTutor', '#tests') },
          asOf: READ,
          status: 'verified',
        },
      ],
      caveats: [
        'An educational tool with small models, so everything trains on a laptop CPU.',
        'Timings are before-and-after runs on the same laptop.',
      ],
    },
  },
  {
    slug: 'grammar-tax',
    title: 'Grammar Tax',
    kicker: 'Performance study · llama.cpp',
    tier: 'lab',
    tags: ['ai'],
    oneLiner:
      'A study I designed and measured: what grammar-constrained (JSON-schema) sampling costs in llama.cpp on a CPU, and how much three small patches remove.',
    whyHard:
      'The cost hides inside the sampler, not the model. I built a record/replay benchmark to isolate it, and proved the patched masks bit-identical before trusting any speed-up.',
    headline: grammarHeadline,
    role: 'A study I designed and measured',
    year: '2026',
    stack: ['C++', 'Python', 'llama.cpp', 'perf', 'callgrind'],
    skills: ['python', 'linux', 'agents-eval', 'git'],
    repo: gh(grammarRepo),
    cover: { seed: 11, motif: 'wave' },
    image: {
      name: 'grammar-cdf',
      alt: 'Cumulative distribution of per-token grammar cost on a log scale: the patched series sits clearly left of the baseline.',
      caption: 'Per-token grammar cost, baseline vs patched (log scale).',
    },
    gallery: [
      {
        name: 'grammar-speedup',
        alt: 'Chart of per-grammar speed-up of the mask for all 206 grammars, every one above 1×.',
        caption: 'Per-grammar speed-up: all 206 grammars faster (1.03× to 1.89×).',
      },
    ],
    caseStudy: {
      problem:
        'At every generation step, llama.cpp’s grammar sampler checks the whole vocabulary — 151,936 tokens for Qwen2.5 — against the grammar. On a CPU that mask cost a median of ~27 ms per token, about as much as running the 0.5B model itself.',
      approach: [
        'A record/replay benchmark that isolates mask computation from model inference: 206 grammars (8 built-in + 198 JSONSchemaBench schemas), 23,448 replayed tokens.',
        'Profiling with callgrind and perf found a large share of mask instructions in per-token heap allocation.',
        'Three small patches: one decode buffer per call, an ASCII match table, and reuse of per-stack reject lists.',
        'Correctness first: masks compared bit for bit on every recorded step, plus differential random-walk tests including partial-UTF-8 edge cases.',
        'Statistics: five interleaved runs, paired per grammar, bootstrap 95% confidence intervals — and every rejected idea documented with numbers.',
      ],
      architecture: {
        summary:
          'Constrained generations are recorded into traces, then replayed against the vocabulary without the model. Upstream llama.cpp at a pinned commit and the patched build are compared bit for bit on every step, then timed in interleaved A/B runs with bootstrap confidence intervals.',
        nodes: [
          { id: 'rec', label: 'grammar_record', sub: 'record constrained runs', x: 20, y: 30, kind: 'input' },
          { id: 'traces', label: 'Traces', sub: '44,650 steps · 2 vocabs', x: 270, y: 30, kind: 'store' },
          { id: 'replay', label: 'grammar_replay', sub: 'mask only, no model', x: 520, y: 30, kind: 'core' },
          { id: 'masks', label: 'Mask hashes', sub: '+ timings', x: 770, y: 30, kind: 'output' },
          { id: 'base', label: 'Upstream llama.cpp', sub: 'pinned commit', x: 270, y: 175, kind: 'store' },
          { id: 'patch', label: 'Patches 0001–0003', sub: '+72 / −23 lines', x: 520, y: 175, kind: 'core' },
          { id: 'check', label: 'Bit-exact check', sub: 'every recorded step', x: 770, y: 175, kind: 'output' },
          { id: 'ab', label: 'Interleaved A/B', sub: '5 paired runs · bootstrap CI', x: 520, y: 320, kind: 'core' },
          { id: 'result', label: '1.47× mask', sub: 'bit-identical output', x: 770, y: 320, kind: 'output' },
        ],
        edges: [
          { from: 'rec', to: 'traces' },
          { from: 'traces', to: 'replay' },
          { from: 'replay', to: 'masks' },
          { from: 'base', to: 'patch' },
          { from: 'patch', to: 'replay' },
          { from: 'masks', to: 'check' },
          { from: 'patch', to: 'ab' },
          { from: 'ab', to: 'result' },
          { from: 'check', to: 'result' },
        ],
      },
      ownership: {
        mine: ['The question, the benchmark design, the acceptance bar (bit-identical masks) and the statistics.'],
        agents: 'The code was written with an AI assistant (Claude); the repo discloses this, and says it must be disclosed in any upstream submission.',
      },
      results: [
        grammarHeadline,
        {
          value: '−32.7%',
          label: 'median per-token mask cost (27.3 ms → 18.5 ms); p99 −17.9%',
          source: { label: 'grammar-tax/README.md · Results', href: gh(grammarRepo, '#results') },
          asOf: READ,
          status: 'verified',
        },
        {
          value: 'Bit-identical',
          label: 'masks on every one of 44,650 trace steps (2 vocabularies) plus 17,167 random-walk steps',
          source: { label: 'grammar-tax/README.md · Results', href: gh(grammarRepo, '#results') },
          asOf: READ,
          status: 'verified',
        },
      ],
      caveats: [
        'The 1.47× is for computing the grammar mask.',
        'Measured on a 4-vCPU Xeon VM, in five interleaved runs.',
      ],
    },
  },
  {
    slug: 'csv-doctor',
    title: 'CSV Doctor',
    kicker: 'Data quality · command line',
    tier: 'lab',
    tags: [],
    oneLiner: 'A Python tool that flags missing values, duplicates and uneven rows before you import a CSV.',
    whyHard: 'Compare the sample files in the repository to see what changed in the cleaned copy and what still needs a decision.',
    role: 'Independent project with AI assistance',
    stack: ['Python', 'pytest'],
    skills: ['python'],
    repo: gh('stredevirad/csv-doctor', '/tree/main/examples'),
    cover: { seed: 73, motif: 'grid' },
  },
  {
    slug: 'ai-resume-builder',
    title: 'AI Resume Builder Assistant',
    kicker: 'Course project · team',
    tier: 'archive',
    tags: ['ai', 'backend'],
    oneLiner: 'A chat assistant that builds a resume around the job you’re applying for.',
    whyHard:
      'Its ATS-style score is deterministic and explainable — no LLM produces it — and its suggestions never ask you to invent experience.',
    role: 'Team course project',
    team: 'Team project',
    year: '2026',
    stack: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'LaTeX'],
    skills: ['python', 'fastapi', 'llm-apis', 'git'],
    repo: gh('stredevirad/ai-resume-builder-assistant'),
    cover: { seed: 5, motif: 'grid' },
  },
  {
    slug: 'rulelens',
    title: 'RuleLens',
    kicker: 'Data mining · course project · team',
    tier: 'archive',
    tags: [],
    oneLiner: 'Mines buying patterns from retail transactions with Apriori and FP-Growth, both written from scratch.',
    whyHard:
      'It compares the conventional rule set with the smaller, support-preserving closed-itemset representation — and measures the difference.',
    role: 'Team course project',
    team: 'Team project',
    year: '2026',
    stack: ['Python', 'Streamlit'],
    skills: ['python', 'streamlit'],
    cover: { seed: 51, motif: 'graph' },
  },
  {
    slug: 'webrank',
    title: 'WebRank',
    kicker: 'Web structure mining · course project · team',
    tier: 'archive',
    tags: ['backend'],
    oneLiner: 'Ranks web pages by link structure — PageRank, HITS and community detection over a DuckDB warehouse.',
    whyHard:
      'Every algorithm is cross-checked against NetworkX, and scalability is benchmarked up to the 5-million-edge web-Google graph.',
    role: 'Team course project',
    team: 'Team project',
    year: '2026',
    stack: ['Python', 'DuckDB', 'SQL', 'Streamlit'],
    skills: ['python', 'sql', 'streamlit'],
    cover: { seed: 77, motif: 'rings' },
  },
  {
    slug: 'tern',
    title: 'Tern',
    kicker: 'In-memory database server',
    tier: 'lab',
    tags: ['backend'],
    oneLiner: 'A Redis-inspired in-memory database server.',
    status: 'In progress',
    role: 'Work in progress',
    stack: [],
    skills: [],
    cover: { seed: 29, motif: 'rings' },
  },
  {
    slug: 'urbantherm',
    title: 'UrbanTherm',
    kicker: 'GIS mapathon entry',
    tier: 'archive',
    tags: ['gis'],
    oneLiner: 'An urban heat map built from Landsat 8 satellite data.',
    award: '4th place, NeST Digital GIS Mapathon',
    role: 'Mapathon entry',
    stack: [],
    skills: [],
    cover: { seed: 64, motif: 'radar' },
  },
];

export const flagships = projects.filter((p) => p.tier === 'flagship');
export const caseStudies = projects.filter((p) => p.caseStudy);
export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const filterChips = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI & Agents' },
  { id: 'backend', label: 'Backend' },
  { id: 'android', label: 'Android' },
  { id: 'gis', label: 'GIS' },
] as const;
export type FilterId = (typeof filterChips)[number]['id'];
