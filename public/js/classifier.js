/* ============================================================
   CLASSIFIER ORCHESTRATOR
   ----------------------------------------------------------
   Backend-agnostic. Pulls raw class scores from whichever
   backend is configured (default: heuristic), then applies
   softmax + the "other" baseline boost, picks the winner,
   and returns the structured verdict.

   To swap backends:  window.CLASSIFIER_BACKEND = 'learned';
   ============================================================ */

(function () {
  const TAU = 1.4;
  const MIN_CHARS = 20;
  const OTHER_BASELINE_THRESHOLD = 1.6;

  function softmax(scores, tau) {
    const scaled = scores.map((s) => s / tau);
    const maxS = Math.max(...scaled);
    const exps = scaled.map((s) => Math.exp(s - maxS));
    const sum = exps.reduce((a, b) => a + b, 0);
    return exps.map((e) => e / sum);
  }

  function getBackend() {
    const name = window.CLASSIFIER_BACKEND || 'heuristic';
    const backend = window.BACKENDS && window.BACKENDS[name];
    if (!backend) {
      throw new Error('Unknown backend: ' + name);
    }
    return { name, backend };
  }

  function classify(text, opts) {
    if (!text || text.trim().length < MIN_CHARS) return null;

    const { name: backendName, backend } = getBackend();

    // 1. Raw scores from the backend
    const raw = backend.score(text, opts);
    const totals = { gemini: raw.gemini, chatgpt: raw.chatgpt, other: raw.other };

    // 2. "Other" baseline when no LLM signal dominates.
    const dominantLLM = Math.max(totals.gemini, totals.chatgpt);
    const otherBaseline = Math.max(0, OTHER_BASELINE_THRESHOLD - dominantLLM);
    const otherWithBaseline = totals.other + otherBaseline;

    // 3. Softmax over [gemini, chatgpt, other]
    const probs = softmax([totals.gemini, totals.chatgpt, otherWithBaseline], TAU);

    // 4. Winner
    const labels = ['gemini', 'chatgpt', 'other'];
    let winnerIdx = 0;
    for (let i = 1; i < probs.length; i++) {
      if (probs[i] > probs[winnerIdx]) winnerIdx = i;
    }

    // 5. Triggered evidence sorted by contribution to the verdict
    const triggered = (raw.triggered || []).slice().sort(
      (a, b) => (b.contribution || b.score) - (a.contribution || a.score)
    );

    return {
      verdict: labels[winnerIdx],
      confidence: probs[winnerIdx],
      backend: backendName,
      probabilities: {
        gemini: probs[0],
        chatgpt: probs[1],
        other: probs[2],
      },
      rawScores: {
        gemini: totals.gemini,
        chatgpt: totals.chatgpt,
        other: otherWithBaseline,
        otherBaseline,
      },
      triggered,
    };
  }

  // Benchmark over a sample set, optionally filtered by split.
  function benchmark(filter) {
    if (!window.SAMPLES || !window.SAMPLES.length) return null;
    const samples = filter
      ? window.SAMPLES.filter(filter)
      : window.SAMPLES;

    const counts = {
      gemini: { correct: 0, total: 0 },
      chatgpt: { correct: 0, total: 0 },
      other: { correct: 0, total: 0 },
    };
    const misses = [];
    let correct = 0;
    for (const s of samples) {
      const r = classify(s.text);
      if (!r) continue;
      counts[s.source].total += 1;
      if (r.verdict === s.source) {
        counts[s.source].correct += 1;
        correct += 1;
      } else {
        misses.push({ id: s.id, expected: s.source, got: r.verdict, confidence: r.confidence });
      }
    }
    return {
      total: samples.length,
      correct,
      accuracy: correct / samples.length,
      perClass: counts,
      misses,
    };
  }

  window.CLASSIFIER = { classify, benchmark };
})();
