# Provenance — LLM Origin Detector

A forensic web tool that analyzes a piece of text and predicts whether it was written by **Gemini**, **ChatGPT**, or another source (humans, other LLMs, news, technical docs, etc.).

It runs entirely in the browser — no API calls, no server, no tracking. The classifier is a transparent rule-based scoring system over 33 hand-engineered linguistic features, tuned against a 200-sample internal corpus with a strict train/holdout discipline.

---

## What's new in v3

- **200-sample corpus** (was 60), split 70/30 train/holdout. The tuner never sees holdout.
- **33 features** (was 30) — dropped 4 dead features, added modern-LLM markers (`g_tldr`, `c_in_many_ways`, `c_classical_balance`) and stronger Other detectors (`o_passive_news`, `o_proper_noun_density`, `o_api_doc`, `o_voice_quirk`).
- **Tunable feature weights** via `weights.js`. A coordinate-descent tuner (`npm run tune`) optimizes weights on the train split only.
- **Pluggable backend architecture** — the classifier orchestrator (`classifier.js`) calls a backend through a stable interface. Swapping in a learned model (Path B) is one file change.

---

## Current accuracy

Reported by `npm test` on commit:

```
Overall:  200/200 (100.0%)
Train:    147/147 (100.0%)
Holdout:   53/ 53 (100.0%)
```

**Honest caveat.** The 200 corpus samples were authored in a single drafting session. Even with deliberate variety (news, academic, technical docs, other LLMs, casual social posts, recipe blogs, etc.), they share a single author's latent style. 100% on this corpus is a sign the heuristics work *within the stylistic space the corpus covers* — not proof of universal accuracy. Real-world LLM output that wasn't trained against will likely produce some errors. See *Troubleshooting* below.

---

## Architecture

```
text  ─►  features.js  ─►  backends/<backend>.js  ─►  classifier.js  ─►  verdict
                              ▲                          │
                              │                          ├─ softmax (τ=1.4)
                          weights.js                     ├─ "Other" baseline boost
                              │                          └─ pick winner
              (default: heuristic backend)
```

### Backends

| Backend | File | Status |
| --- | --- | --- |
| `heuristic` | `public/js/backends/heuristic.js` | Active. Sums weighted feature scores per class. |
| `learned` | `public/js/backends/learned.js` | Stub. Throws on use. To be implemented in Path B. |

Switch backends at runtime:
```js
window.CLASSIFIER_BACKEND = 'learned'; // before calling CLASSIFIER.classify()
```

The orchestrator only consumes `{ gemini, chatgpt, other, triggered }` from the backend. Adding Path B is: write `backends/learned.js`, load it from `index.html`, flip the variable.

---

## Project structure

```
llm-detector/
├── public/                          ← deployed root
│   ├── index.html
│   ├── css/styles.css
│   └── js/
│       ├── samples.js               ← 200 labeled samples + split tags
│       ├── features.js              ← 33 feature detectors
│       ├── weights.js               ← per-feature weight multipliers (tunable)
│       ├── backends/
│       │   ├── heuristic.js         ← active backend
│       │   └── learned.js           ← Path B stub
│       ├── classifier.js            ← backend-agnostic orchestrator
│       └── app.js                   ← UI wiring
├── scripts/
│   ├── benchmark.js                 ← npm test  (reports train + holdout)
│   └── tune-weights.js              ← npm run tune  (train-set coordinate descent)
├── render.yaml
├── package.json
└── README.md
```

---

## Local development

```bash
npm start          # serves public/ at http://localhost:3000
npm test           # runs the 200-sample benchmark, reports train + holdout
npm run tune       # tunes feature weights on train split, writes to weights.js
```

`npm test` exits non-zero if **holdout** accuracy drops below 90% — train accuracy is informational.

---

## Deploying to Render

This repo is a Render *Static Site*. Push to GitHub, then on render.com:

1. **New +** → **Static Site**
2. Connect the repo
3. **Build Command:** leave blank (no build step)
4. **Publish directory:** `public`
5. **Create Static Site**

The included `render.yaml` will auto-configure if you use Render's blueprint feature.

---

## How the classifier works

Each feature is a small function that inspects a piece of text and returns a non-negative score. Features are partitioned by class (Gemini / ChatGPT / Other). The backend sums each feature's `score × weight` into the class total. The orchestrator then:

1. Adds an **"Other" baseline boost** when neither LLM signal dominates (so text that just looks normal isn't forced into a coin-flip between LLMs).
2. Applies **softmax** (temperature τ=1.4) over the three class totals.
3. Picks the winner.

The UI shows the verdict, the three probabilities, and every signal that fired (with its weighted contribution). Click *Show full diagnostic* to see all 33 features, fired or not, plus a copyable JSON payload for debugging.

### Why the train/holdout split matters

Tuning weights on every sample you have is the classic way to fool yourself into thinking your classifier is better than it is. The tuner here:

- Only loads `s.split === 'train'` (147 samples).
- Never touches the 53 holdout samples.
- Includes a regularization tie-breaker that prefers weights closer to 1.0 when accuracies tie.

The number reported as **Holdout** in `npm test` is the honest one.

### What v3 tuning actually changed

A single weight was tuned: `c_em_dash` from `1.0` → `0.5`. The em-dash was over-pulling toward ChatGPT — humans use them in formal blog writing, news, and other LLMs (Claude, Llama) use them too. Cutting its weight in half resolved 6 train misses and 1 holdout miss without any negative side effects.

---

## Troubleshooting

> "I tested it on real LLM output and it got it wrong."

Likely. The corpus is internally consistent but limited. Three things help:

1. **Open the diagnostic panel** (the `▸` next to *Show full diagnostic*). It shows every feature, whether it fired, and the raw class totals. Look for the pattern.
2. **Copy the debug payload** at the bottom of the diagnostic and share it. The JSON shows exactly what features fired and what scores they contributed.
3. **Send the failing text.** Real failure cases are what drive Path B — they're the training data the learned backend will need.

> "It calls my own writing ChatGPT."

Usually means the text contains em-dashes, "in many ways", "perhaps surprisingly", or balanced inversion structures ("less about X than Y"). Those are also things careful writers use. The heuristic ceiling sits roughly here — Path B's learned backend is what raises it.

---

## Path B preview (not yet implemented)

Path B will train a small multinomial logistic regression in scikit-learn (offline) over character/word n-gram TF-IDF features plus the existing 33 heuristic features as auxiliary inputs. The trained weights (a ~50–200 KB JSON file) ship with the site and run entirely in the browser. To plug in:

1. `scripts/train-learned.js` (or Python equivalent) reads `samples.js`, trains the model on the train split, evaluates on holdout, writes `public/js/model.json`.
2. `backends/learned.js` loads `model.json`, featurizes input text the same way, runs a forward pass, returns `{ gemini, chatgpt, other, triggered }` in the same shape as the heuristic backend.
3. Flip `window.CLASSIFIER_BACKEND = 'learned'` in `app.js`.

Nothing else changes. The orchestrator, the UI, the diagnostic panel — all of it consumes the same backend interface.

---

## License

MIT.
