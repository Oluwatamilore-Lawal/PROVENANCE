/* ============================================================
   HEURISTIC BACKEND
   Inputs:  text, FEATURES, WEIGHTS
   Output:  { gemini, chatgpt, other, triggered: [{feature, score, weight, contribution}] }

   This is the only contract that backends/learned.js will need
   to satisfy in Path B (TF-IDF + logistic regression). Same input
   shape, same output shape. The orchestrator stays untouched.
   ============================================================ */

(function () {
  function score(text, opts) {
    const FEATURES = (opts && opts.features) || window.FEATURES;
    const WEIGHTS = (opts && opts.weights) || window.WEIGHTS || {};

    const totals = { gemini: 0, chatgpt: 0, other: 0 };
    const triggered = [];

    for (const f of FEATURES) {
      const raw = f.detect(text);
      if (Math.abs(raw) > 1e-6) {
        const weight = typeof WEIGHTS[f.id] === 'number' ? WEIGHTS[f.id] : 1.0;
        const contribution = raw * weight;
        totals[f.side] += contribution;
        triggered.push({
          id: f.id,
          name: f.name,
          label: f.label,
          side: f.side,
          score: raw,
          weight,
          contribution,
        });
      }
    }
    return { ...totals, triggered };
  }

  window.BACKENDS = window.BACKENDS || {};
  window.BACKENDS.heuristic = { score };
})();
