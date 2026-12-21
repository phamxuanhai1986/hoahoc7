import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_118_ELEMENTS } from '../data/periodicTableFullData';
import {
  filterPeriodicElements,
  getCategoryCounts,
} from './periodicTableUtils';

test('periodic table contains all 118 elements with unique atomic numbers 1..118', () => {
  assert.equal(ALL_118_ELEMENTS.length, 118);

  const seenZ = new Set<number>();
  const seenSymbols = new Set<string>();
  const seenCoords = new Set<string>();

  for (let i = 0; i < ALL_118_ELEMENTS.length; i++) {
    const el = ALL_118_ELEMENTS[i];
    assert.equal(el.z, i + 1, `Expected Z=${i + 1} at index ${i}, got ${el.z}`);
    assert.equal(seenZ.has(el.z), false, `Duplicate Z=${el.z}`);
    assert.equal(seenSymbols.has(el.symbol), false, `Duplicate symbol=${el.symbol}`);
    seenZ.add(el.z);
    seenSymbols.add(el.symbol);

    const coordKey = `${el.gridRow}-${el.gridCol}`;
    assert.equal(
      seenCoords.has(coordKey),
      false,
      `Overlapping grid cell at ${coordKey} for ${el.symbol}`
    );
    seenCoords.add(coordKey);
  }
});

test('every element has mathematically accurate electron shells summing to Z and matching period', () => {
  for (const el of ALL_118_ELEMENTS) {
    const shellSum = el.shells.reduce((acc, n) => acc + n, 0);
    assert.equal(
      shellSum,
      el.z,
      `Shell sum mismatch for ${el.symbol} (Z=${el.z}): got ${shellSum} from [${el.shells.join(', ')}]`
    );
    // Note: Pd (Z=46) famously has ground-state shells [2,8,18,18] (4 occupied shells in Period 5)
    if (el.z === 46) {
      assert.equal(el.shells.length, 4);
    } else {
      assert.equal(
        el.shells.length,
        el.period,
        `Period vs shell count mismatch for ${el.symbol} (Z=${el.z}): period=${el.period}, shells=${el.shells.length}`
      );
    }
  }
});

test('periodic table filter supports Vietnamese names, symbols, atomic numbers, and categories', () => {
  const goldByVn = filterPeriodicElements({ category: 'all', query: 'Vàng' });
  assert.equal(goldByVn.some((e) => e.symbol === 'Au' && e.z === 79), true);

  const ironByZ = filterPeriodicElements({ category: 'all', query: '26' });
  assert.equal(ironByZ.some((e) => e.symbol === 'Fe'), true);

  const nobleGases = filterPeriodicElements({ category: 'khi-hiem', query: '' });
  assert.equal(nobleGases.length, 7); // He, Ne, Ar, Kr, Xe, Rn, Og

  const counts = getCategoryCounts();
  assert.equal(
    counts['kim-loai'] + counts['a-kim'] + counts['phi-kim'] + counts['khi-hiem'],
    118
  );
});
