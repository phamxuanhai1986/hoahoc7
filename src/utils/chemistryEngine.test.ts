import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getElectronShells,
  getElectronConfigurationParts,
  formatElectronConfiguration,
  buildFormulaFromValence,
  calculateMolecularMass,
  calculatePercentComposition,
  formatSubscriptFormula,
  checkExerciseInput,
  calculateQuizPoints,
  createMatchingDeck,
} from './chemistryEngine';

test('getElectronShells distributes electrons accurately for Z = 1..20', () => {
  assert.deepEqual(getElectronShells(1), [1]);
  assert.deepEqual(getElectronShells(2), [2]);
  assert.deepEqual(getElectronShells(6), [2, 4]);
  assert.deepEqual(getElectronShells(8), [2, 6]);
  assert.deepEqual(getElectronShells(11), [2, 8, 1]);
  assert.deepEqual(getElectronShells(17), [2, 8, 7]);
  assert.deepEqual(getElectronShells(18), [2, 8, 8]);
  assert.deepEqual(getElectronShells(20), [2, 8, 8, 2]);
});

test('getElectronConfigurationParts and formatElectronConfiguration produce accurate s/p notation for Z = 1..20', () => {
  assert.equal(formatElectronConfiguration(1), '1s¹');
  assert.equal(formatElectronConfiguration(2), '1s²');
  assert.equal(formatElectronConfiguration(3), '1s² 2s¹');
  assert.equal(formatElectronConfiguration(6), '1s² 2s² 2p²');
  assert.equal(formatElectronConfiguration(7), '1s² 2s² 2p³');
  assert.equal(formatElectronConfiguration(8), '1s² 2s² 2p⁴');
  assert.equal(formatElectronConfiguration(10), '1s² 2s² 2p⁶');
  assert.equal(formatElectronConfiguration(11), '1s² 2s² 2p⁶ 3s¹');
  assert.equal(formatElectronConfiguration(12), '1s² 2s² 2p⁶ 3s²');
  assert.equal(formatElectronConfiguration(17), '1s² 2s² 2p⁶ 3s² 3p⁵');
  assert.equal(formatElectronConfiguration(20), '1s² 2s² 2p⁶ 3s² 3p⁶ 4s²');

  const naParts = getElectronConfigurationParts(11);
  assert.deepEqual(naParts, [
    { shell: 1, subshell: 's', count: 2 },
    { shell: 2, subshell: 's', count: 2 },
    { shell: 2, subshell: 'p', count: 6 },
    { shell: 3, subshell: 's', count: 1 },
  ]);
});

test('buildFormulaFromValence applies valence rule and simplifies ratios', () => {
  const al2o3 = buildFormulaFromValence('Al', 3, 'O', 2);
  assert.equal(al2o3.plainFormula, 'Al2O3');
  assert.equal(al2o3.unicodeFormula, 'Al₂O₃');
  assert.equal(al2o3.x, 2);
  assert.equal(al2o3.y, 3);

  const cao = buildFormulaFromValence('Ca', 2, 'O', 2);
  assert.equal(cao.plainFormula, 'CaO');
  assert.equal(cao.x, 1);
  assert.equal(cao.y, 1);

  const co2 = buildFormulaFromValence('C', 4, 'O', 2);
  assert.equal(co2.plainFormula, 'CO2');
  assert.equal(co2.unicodeFormula, 'CO₂');

  const al2so43 = buildFormulaFromValence('Al', 3, 'SO4', 2, true);
  assert.equal(al2so43.plainFormula, 'Al2(SO4)3');
  assert.equal(al2so43.unicodeFormula, 'Al₂(SO₄)₃');

  const naoh = buildFormulaFromValence('Na', 1, 'OH', 1, true);
  assert.equal(naoh.plainFormula, 'NaOH');
});

test('calculateMolecularMass and calculatePercentComposition work accurately', () => {
  const water = [
    { symbol: 'H', name: 'Hydrogen', atomicMass: 1, count: 2 },
    { symbol: 'O', name: 'Oxygen', atomicMass: 16, count: 1 },
  ];
  assert.equal(calculateMolecularMass(water), 18);

  const composition = calculatePercentComposition(water);
  assert.equal(composition[0].percentage, 11.11);
  assert.equal(composition[1].percentage, 88.89);

  const caco3 = [
    { symbol: 'Ca', name: 'Calcium', atomicMass: 40, count: 1 },
    { symbol: 'C', name: 'Carbon', atomicMass: 12, count: 1 },
    { symbol: 'O', name: 'Oxygen', atomicMass: 16, count: 3 },
  ];
  assert.equal(calculateMolecularMass(caco3), 100);
  const caco3Comp = calculatePercentComposition(caco3);
  assert.equal(caco3Comp[0].percentage, 40);
  assert.equal(caco3Comp[1].percentage, 12);
  assert.equal(caco3Comp[2].percentage, 48);
});

test('formatSubscriptFormula and checkExerciseInput handle chemical formulas and decimals', () => {
  assert.equal(formatSubscriptFormula('H2SO4'), 'H₂SO₄');
  assert.equal(checkExerciseInput('Al₂O₃', ['Al2O3']), true);
  assert.equal(checkExerciseInput('  al2o3 ', ['Al2O3']), true);
  assert.equal(checkExerciseInput('44 amu', ['44']), true);
  assert.equal(checkExerciseInput('11,1%', ['11.11']), true);
  assert.equal(checkExerciseInput('NaCl', ['MgO']), false);
});

test('calculateQuizPoints rewards streaks and speed while resetting on miss', () => {
  const first = calculateQuizPoints(true, 0, 15);
  assert.equal(first.nextStreak, 1);
  assert.equal(first.multiplier, 1);
  assert.equal(first.pointsEarned, 130);

  const third = calculateQuizPoints(true, 2, 10);
  assert.equal(third.nextStreak, 3);
  assert.equal(third.multiplier, 2);
  assert.equal(third.pointsEarned, 240);

  const fifth = calculateQuizPoints(true, 4, 20);
  assert.equal(fifth.nextStreak, 5);
  assert.equal(fifth.multiplier, 3);
  assert.equal(fifth.pointsEarned, 420);

  const miss = calculateQuizPoints(false, 4, 10);
  assert.equal(miss.nextStreak, 0);
  assert.equal(miss.pointsEarned, 0);
});

test('createMatchingDeck returns paired symbol and detail cards', () => {
  const sample = [
    { symbol: 'H', name: 'Hydrogen', atomicMass: 1 },
    { symbol: 'O', name: 'Oxygen', atomicMass: 16 },
    { symbol: 'Na', name: 'Sodium', atomicMass: 23 },
    { symbol: 'Fe', name: 'Iron', atomicMass: 56 },
  ];
  const deck = createMatchingDeck(sample, 3, () => 0.4);
  assert.equal(deck.length, 6);
  const pairCounts = new Map<string, number>();
  for (const card of deck) {
    pairCounts.set(card.pairId, (pairCounts.get(card.pairId) ?? 0) + 1);
  }
  assert.equal(pairCounts.size, 3);
  for (const count of pairCounts.values()) {
    assert.equal(count, 2);
  }
});
