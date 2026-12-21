import { useState } from 'react';
import { SAMPLE_MOLECULES } from '../../data/elementsData';
import {
  calculateMolecularMass,
  calculatePercentComposition,
} from '../../utils/chemistryEngine';

export function MoleculeMassSandbox() {
  const [selectedId, setSelectedId] = useState<string>(SAMPLE_MOLECULES[0].id);
  const molecule =
    SAMPLE_MOLECULES.find((m) => m.id === selectedId) ?? SAMPLE_MOLECULES[0];

  const totalMass = calculateMolecularMass(molecule.components);
  const percents = calculatePercentComposition(molecule.components);

  const flatAtoms = molecule.components.flatMap((comp) =>
    Array.from({ length: comp.count }).map((_, i) => ({
      key: `${comp.symbol}-${i}`,
      symbol: comp.symbol,
      color: comp.color,
    }))
  );

  return (
    <div className="space-y-5">
      {/* Selector buttons */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn phân tử phân tích">
        {SAMPLE_MOLECULES.map((m) => {
          const active = m.id === molecule.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedId(m.id)}
              className={`px-3.5 py-2 text-sm font-mono font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-brand border-brand text-white'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {m.formula}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Visual Molecule Atom Composition */}
        <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              Phân loại:{' '}
              <strong className="text-slate-900 dark:text-white">
                {molecule.type === 'don-chat' ? 'Đơn chất' : 'Hợp chất'}
              </strong>
            </span>
            <span className="font-mono text-slate-700 dark:text-slate-300">
              {flatAtoms.length} nguyên tử
            </span>
          </div>

          <div className="my-6 flex flex-wrap items-center justify-center gap-3">
            {flatAtoms.map((atom) => (
              <div
                key={atom.key}
                className="w-12 h-12 rounded-full text-white font-mono font-bold text-sm flex items-center justify-center shadow-sm"
                style={{ backgroundColor: atom.color }}
              >
                {atom.symbol}
              </div>
            ))}
          </div>

          <div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white">
              {molecule.name}{' '}
              <span className="font-mono text-brand">({molecule.formula})</span>
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
              {molecule.description}
            </p>
          </div>
        </div>

        {/* Calculation Breakdown */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-5">
          <div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
              Công thức tính khối lượng phân tử
            </div>
            <div className="p-3.5 bg-slate-50 dark:bg-slate-800/80 rounded-lg font-mono text-sm text-slate-800 dark:text-slate-100 overflow-x-auto">
              KLPT({molecule.formula}) ={' '}
              {molecule.components
                .map((c) => `${c.count} × ${c.atomicMass}`)
                .join(' + ')}{' '}
              = <strong className="text-brand text-base">{totalMass} amu</strong>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Thành phần phần trăm khối lượng các nguyên tố
            </div>
            {percents.map((item) => {
              const compColor =
                molecule.components.find((c) => c.symbol === item.symbol)?.color ??
                '#0284c7';
              return (
                <div key={item.symbol} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      <span className="font-mono font-bold">{item.symbol}</span> ({item.name})
                    </span>
                    <span className="font-mono text-slate-700 dark:text-slate-300 tabular-nums">
                      {item.massContribution} amu · <strong>{item.percentage}%</strong>
                    </span>
                  </div>
                  <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${item.percentage}%`,
                        backgroundColor: compColor,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
