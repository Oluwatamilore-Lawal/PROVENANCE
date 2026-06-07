#!/usr/bin/env node
/**
 * Benchmark the classifier against the internal labeled corpus.
 * Reports train (used for tuning) and holdout (honest accuracy) splits.
 * Run with: npm test
 */
const path = require('path');

global.window = {};

const J = (f) => path.join(__dirname, '..', 'public', 'js', f);
require(J('samples.js'));
require(J('features.js'));
require(J('weights.js'));
require(J('backends/heuristic.js'));
require(J('backends/learned.js'));
require(J('classifier.js'));

const { SAMPLES, FEATURES, CLASSIFIER } = global.window;

function report(title, result) {
  console.log(`  ${title.padEnd(11)} ${result.correct}/${result.total} (${(result.accuracy * 100).toFixed(1)}%)`);
  for (const [cls, c] of Object.entries(result.perClass)) {
    const pct = c.total ? (c.correct / c.total * 100).toFixed(1) : 'n/a';
    console.log(`    ${cls.padEnd(8)} ${String(c.correct).padStart(3)}/${String(c.total).padStart(3)} (${pct}%)`);
  }
}

console.log('═'.repeat(64));
console.log('  PROVENANCE — Classifier Benchmark');
console.log('═'.repeat(64));
console.log(`  Backend:   ${global.window.CLASSIFIER_BACKEND || 'heuristic'}`);
console.log(`  Features:  ${FEATURES.length}`);
console.log(`  Samples:   ${SAMPLES.length}  (train=${SAMPLES.filter(s => s.split==='train').length}, holdout=${SAMPLES.filter(s => s.split==='holdout').length})`);
console.log('─'.repeat(64));

const all = CLASSIFIER.benchmark();
const train = CLASSIFIER.benchmark((s) => s.split === 'train');
const holdout = CLASSIFIER.benchmark((s) => s.split === 'holdout');

report('Overall:', all);
console.log('');
report('Train:', train);
console.log('');
report('Holdout:', holdout);

console.log('─'.repeat(64));
if (holdout.misses.length === 0) {
  console.log('  ✓ No holdout misclassifications.');
} else {
  console.log(`  ✗ ${holdout.misses.length} holdout miss(es):`);
  for (const m of holdout.misses) {
    console.log(`    ${m.id.padEnd(7)} expected=${m.expected.padEnd(8)} got=${m.got.padEnd(8)} conf=${(m.confidence * 100).toFixed(1)}%`);
  }
}
if (train.misses.length) {
  console.log(`  ⚠ ${train.misses.length} train miss(es):`);
  for (const m of train.misses) {
    console.log(`    ${m.id.padEnd(7)} expected=${m.expected.padEnd(8)} got=${m.got.padEnd(8)} conf=${(m.confidence * 100).toFixed(1)}%`);
  }
}
console.log('═'.repeat(64));

// Holdout is what matters — exit non-zero if it's below 90%
process.exit(holdout.accuracy < 0.9 ? 1 : 0);
