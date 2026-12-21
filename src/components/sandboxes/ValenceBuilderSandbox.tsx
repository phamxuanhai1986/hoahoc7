import { useState } from 'react';
import { VALENCE_PARTNERS_A, VALENCE_PARTNERS_B } from '../../data/elementsData';
import {
  buildFormulaFromValence,
  calculateMolecularMass,
  calculatePercentComposition,
  toRomanValence,
} from '../../utils/chemistryEngine';

export function ValenceBuilderSandbox() {
  const [indexA, setIndexA] = useState<number>(8); // Al (III)
  const [indexB, setIndexB] = useState<number>(0); // O (II)

  const partnerA = VALENCE_PARTNERS_A[indexA] ?? VALENCE_PARTNERS_A[0];
  const partnerB = VALENCE_PARTNERS_B[indexB] ?? VALENCE_PARTNERS_B[0];

  const formulaResult = buildFormulaFromValence(
    partnerA.symbol,
    partnerA.valence,
    partnerB.symbol,
    partnerB.valence,
    partnerB.isGroup
  );

  const components = [
    {
      symbol: partnerA.symbol,
      name: partnerA.name,
      atomicMass: partnerA.atomicMass,
      count: formulaResult.x,
    },
    {
      symbol: partnerB.symbol,
      name: partnerB.name,
      atomicMass: partnerB.atomicMass,
      count: formulaResult.y,
    },
  ];

  const klpt = calculateMolecularMass(components);
  const percents = calculatePercentComposition(components);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left Selection Controls */}
      <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
        <div>
          <label
            htmlFor="valence-select-a"
            className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
          >
            1. Chọn nguyên tố A (đứng trước)
          </label>
          <select
            id="valence-select-a"
            value={indexA}
            onChange={(e) => setIndexA(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white font-medium"
          >
            {VALENCE_PARTNERS_A.map((item, idx) => (
              <option key={item.symbol + item.valence} value={idx}>
                {item.symbol} — {item.name} · KLNT {item.atomicMass} amu
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="valence-select-b"
            className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
          >
            2. Chọn nguyên tố / nhóm nguyên tử B
          </label>
          <select
            id="valence-select-b"
            value={indexB}
            onChange={(e) => setIndexB(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white font-medium"
          >
            {VALENCE_PARTNERS_B.map((item, idx) => (
              <option key={item.symbol + item.valence} value={idx}>
                {item.symbol} — {item.name} · KL {item.atomicMass} amu
              </option>
            ))}
          </select>
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 space-y-1.5">
          <div className="font-semibold text-slate-700 dark:text-slate-200">Gợi ý thử nhanh:</div>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Al + O', a: 8, b: 0 },
              { label: 'Ca + OH', a: 4, b: 3 },
              { label: 'Fe(III) + SO₄', a: 7, b: 5 },
              { label: 'C(IV) + O', a: 9, b: 0 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setIndexA(preset.a);
                  setIndexB(preset.b);
                }}
                className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-md font-medium transition-colors"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Result & Step-by-Step Proof */}
      <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Công thức hóa học lập được</div>
            <div
              className="text-4xl font-bold font-mono text-brand mt-1 tracking-tight"
              data-testid="valence-result-formula"
            >
              {formulaResult.unicodeFormula}
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-500 dark:text-slate-400">Khối lượng phân tử</div>
            <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white tabular-nums mt-1">
              {klpt} amu
            </div>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-start justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3.5 py-2.5">
            <span className="text-slate-600 dark:text-slate-400">Bước 1 · Quy tắc hóa trị</span>
            <span className="font-mono font-semibold text-slate-900 dark:text-white text-right">
              {toRomanValence(partnerA.valence)} × x = {toRomanValence(partnerB.valence)} × y
            </span>
          </div>
          <div className="flex items-start justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3.5 py-2.5">
            <span className="text-slate-600 dark:text-slate-400">Bước 2 · Tỉ lệ tối giản</span>
            <span className="font-mono font-semibold text-slate-900 dark:text-white text-right">
              {formulaResult.ratioText} ⇒ x = {formulaResult.x}, y = {formulaResult.y}
            </span>
          </div>
          <div className="flex items-start justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3.5 py-2.5">
            <span className="text-slate-600 dark:text-slate-400">Kiểm chứng</span>
            <span className="font-mono font-medium text-emerald-700 dark:text-emerald-400 text-right">
              {formulaResult.ruleEquation}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          {percents.map((p, idx) => (
            <div
              key={`${p.symbol}-${idx}`}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-3"
            >
              <div className="text-xs text-slate-500 dark:text-slate-400">Phần trăm {p.symbol}</div>
              <div className="text-base font-bold font-mono text-slate-900 dark:text-white tabular-nums">
                {p.percentage}%{' '}
                <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                  ({p.massContribution} amu)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
