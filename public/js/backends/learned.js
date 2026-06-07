/* ============================================================
   LEARNED BACKEND — STUB FOR PATH B
   ----------------------------------------------------------
   In Path B this file will:
     1. Load pre-computed model weights (model.json), produced
        offline by scripts/train-learned.js.
     2. Featurize text into a vector (char/word n-grams + the
        existing heuristic features as auxiliary inputs).
     3. Run a softmax over class logits and return scores in the
        same shape as the heuristic backend:
            { gemini, chatgpt, other, triggered: [...] }

   The orchestrator (classifier.js) consumes only this output
   shape, so swapping backends is a one-line change in app.js:
       window.CLASSIFIER_BACKEND = 'learned';

   For now this throws — switching to it before Path B is built
   will surface a clear error.
   ============================================================ */

(function () {
  function score(_text, _opts) {
    throw new Error(
      'learned backend not yet implemented — set window.CLASSIFIER_BACKEND = "heuristic" or build Path B'
    );
  }
  window.BACKENDS = window.BACKENDS || {};
  window.BACKENDS.learned = { score };
})();
