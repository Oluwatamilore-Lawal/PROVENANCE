#!/usr/bin/env node
/**
 * Coordinate-descent tuner for feature weights.
 *
 * Strict discipline:
 *   - Only looks at samples with split === 'train'.
 *   - Never reads or scores holdout samples.
 *   - Tie-breaker: prefer weights closer to 1.0 (regularization
 *     against overfitting to the specific train misses).
 *
 * Result: writes optimized weights back to public/js/weights.js.
 * Run with: npm run tune
 */
const fs = require('fs');
const path = require('path');

global.window = {};
const J = (f) => path.join(__dirname, '..', 'public', 'js', f);
require(J('samples.js'));
require(J('features.js'));
require(J('weights.js'));
require(J('backends/heuristic.js'));
require(J('backends/learned.js'));
require(J('classifier.js'));

const { SAMPLES, FEATURES, CLASSIFIER, WEIGHTS } = global.window;
const TRAIN = SAMPLES.filter((s) => s.split === 'train');

console.log(`Tuning on ${TRAIN.length} train samples (${SAMPLES.length - TRAIN.length} holdout untouched)`);
console.log(`${FEATURES.length} features`);

function trainAccuracy() {
  let correct = 0;
  for (const s of TRAIN) {
    const r = CLASSIFIER.classify(s.text);
    if (r && r.verdict === s.source) correct += 1;
  }
  return correct / TRAIN.length;
}

// Candidate multipliers — moderate range to limit overfitting
const CANDIDATES = [0.5, 0.7, 0.85, 1.0, 1.15, 1.3, 1.5];

function tieBreak(score, weight) {
  // Tiny penalty for departing from 1.0 — when accuracies tie,
  // prefer the more moderate weight.
  return score - Math.abs(weight - 1.0) * 1e-4;
}

function sweep(sweepNum) {
  let improved = false;
  const baselineAcc = trainAccuracy();
  console.log(`\nSweep ${sweepNum}: starting train accuracy ${(baselineAcc * 100).toFixed(2)}%`);

  for (const f of FEATURES) {
    const original = WEIGHTS[f.id];
    let bestWeight = original;
    let bestObjective = tieBreak(trainAccuracy(), original);

    for (const cand of CANDIDATES) {
      WEIGHTS[f.id] = cand;
      const acc = trainAccuracy();
      const objective = tieBreak(acc, cand);
      if (objective > bestObjective) {
        bestObjective = objective;
        bestWeight = cand;
      }
    }
    WEIGHTS[f.id] = bestWeight;
    if (Math.abs(bestWeight - original) > 1e-6) {
      improved = true;
      console.log(`  ${f.id.padEnd(26)} ${original.toFixed(2)} → ${bestWeight.toFixed(2)}`);
    }
  }

  const finalAcc = trainAccuracy();
  console.log(`  Sweep ${sweepNum} ended: ${(finalAcc * 100).toFixed(2)}%  (Δ ${((finalAcc - baselineAcc) * 100).toFixed(2)} pp)`);
  return improved;
}

// Run up to 3 sweeps or until no further changes
for (let i = 1; i <= 3; i++) {
  const improved = sweep(i);
  if (!improved) {
    console.log(`\nConverged after sweep ${i}.`);
    break;
  }
}

const finalAcc = trainAccuracy();
console.log(`\nFinal train accuracy: ${(finalAcc * 100).toFixed(2)}%`);

// Write tuned weights back to weights.js
const lines = ['/* ============================================================'];
lines.push('   FEATURE WEIGHTS  (tuned by scripts/tune-weights.js)');
lines.push('   Generated: ' + new Date().toISOString());
lines.push('   ============================================================ */');
lines.push('');
lines.push('window.WEIGHTS = {');
const byClass = { gemini: [], chatgpt: [], other: [] };
for (const f of FEATURES) byClass[f.side].push(f.id);
for (const cls of ['gemini', 'chatgpt', 'other']) {
  lines.push(`  // ${cls[0].toUpperCase() + cls.slice(1)}`);
  for (const id of byClass[cls]) {
    lines.push(`  ${id}: ${WEIGHTS[id].toFixed(2)},`);
  }
}
lines.push('};');
lines.push('');

const out = lines.join('\n');
fs.writeFileSync(J('weights.js'), out);
console.log(`\nWrote tuned weights to public/js/weights.js`);
console.log('Run `npm test` to see honest holdout accuracy with the new weights.');
