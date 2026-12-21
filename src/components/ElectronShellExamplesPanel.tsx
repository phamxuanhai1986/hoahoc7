import { getElectronConfigurationParts, getElectronShells, SubshellPart } from '../utils/chemistryEngine';

interface ShellRule {
  order: number;
  letter: 'K' | 'L' | 'M' | 'N';
  label: string;
  position: string;
  grade7Max: string;
  subshellBreakdown: string;
  generalMax: string;
  fillingRule: string;
  accentText: string;
  ringRadii: number[];
}

interface ElementShellExample {
  z: number;
  symbol: string;
  name: string;
  shells: number[];
  note: string;
}

interface SubshellQuickRow {
  z: number;
  symbol: string;
  name: string;
  outerSummary: string;
}

const SHELL_LETTERS = ['K', 'L', 'M', 'N'] as const;

const SHELL_RULES: ShellRule[] = [
  {
    order: 1,
    letter: 'K',
    label: 'Lớp 1 (Lớp K)',
    position: 'Trong cùng, gần hạt nhân nhất',
    grade7Max: 'Tối đa 2e',
    subshellBreakdown: 'Phân lớp: 1s (tối đa 2e)',
    generalMax: 'Tổng sức chứa: 2e',
    fillingRule: 'Luôn được điền đầu tiên (từ 1s¹ đến 1s²).',
    accentText: 'text-sky-700 dark:text-sky-300',
    ringRadii: [11],
  },
  {
    order: 2,
    letter: 'L',
    label: 'Lớp 2 (Lớp L)',
    position: 'Lớp thứ 2 tính từ hạt nhân ra',
    grade7Max: 'Tối đa 8e',
    subshellBreakdown: 'Phân lớp: 2s (2e), 2p (6e)',
    generalMax: 'Tổng sức chứa: 8e',
    fillingRule: 'Chỉ bắt đầu điền sau khi lớp 1 (1s²) đã đủ 2e.',
    accentText: 'text-emerald-700 dark:text-emerald-300',
    ringRadii: [9, 15],
  },
  {
    order: 3,
    letter: 'M',
    label: 'Lớp 3 (Lớp M)',
    position: 'Lớp thứ 3 tính từ hạt nhân ra',
    grade7Max: 'Tối đa 8e (20 nt đầu)',
    subshellBreakdown: 'Phân lớp: 3s (2e), 3p (6e); 3d (10e)',
    generalMax: 'Tổng sức chứa: 18e',
    fillingRule: 'Chỉ điền khi lớp 2 (2s² 2p⁶) đã đủ 8e.',
    accentText: 'text-amber-700 dark:text-amber-300',
    ringRadii: [8, 13, 18],
  },
  {
    order: 4,
    letter: 'N',
    label: 'Lớp 4 (Lớp N)',
    position: 'Lớp thứ 4 tính từ hạt nhân ra',
    grade7Max: '1 – 2e (ở K, Ca)',
    subshellBreakdown: 'Phân lớp: 4s (1–2e ở K, Ca)',
    generalMax: 'Tổng sức chứa: 32e',
    fillingRule: 'Bắt đầu điền 4s¹, 4s² sau khi 3s² 3p⁶ đạt 8e.',
    accentText: 'text-violet-700 dark:text-violet-300',
    ringRadii: [7, 11, 15, 19],
  },
];

const WORKED_ELEMENTS: ElementShellExample[] = [
  {
    z: 1,
    symbol: 'H',
    name: 'Hydrogen',
    shells: [1],
    note: '1 lớp e · 1e ngoài cùng',
  },
  {
    z: 6,
    symbol: 'C',
    name: 'Carbon',
    shells: [2, 4],
    note: '2 lớp e · 4e ngoài cùng',
  },
  {
    z: 8,
    symbol: 'O',
    name: 'Oxygen',
    shells: [2, 6],
    note: '2 lớp e · 6e ngoài cùng',
  },
  {
    z: 11,
    symbol: 'Na',
    name: 'Sodium',
    shells: [2, 8, 1],
    note: '3 lớp e · 1e ngoài cùng',
  },
  {
    z: 17,
    symbol: 'Cl',
    name: 'Chlorine',
    shells: [2, 8, 7],
    note: '3 lớp e · 7e ngoài cùng',
  },
  {
    z: 20,
    symbol: 'Ca',
    name: 'Calcium',
    shells: [2, 8, 8, 2],
    note: '4 lớp e · 2e ngoài cùng',
  },
];

const QUICK_SUBSHELL_TABLE: SubshellQuickRow[] = [
  { z: 1, symbol: 'H', name: 'Hydrogen', outerSummary: '1e (1s¹)' },
  { z: 2, symbol: 'He', name: 'Helium', outerSummary: '2e (1s² · bền vững)' },
  { z: 3, symbol: 'Li', name: 'Lithium', outerSummary: '1e (2s¹)' },
  { z: 6, symbol: 'C', name: 'Carbon', outerSummary: '4e (2s² 2p²)' },
  { z: 7, symbol: 'N', name: 'Nitrogen', outerSummary: '5e (2s² 2p³)' },
  { z: 8, symbol: 'O', name: 'Oxygen', outerSummary: '6e (2s² 2p⁴)' },
  { z: 10, symbol: 'Ne', name: 'Neon', outerSummary: '8e (2s² 2p⁶ · bền vững)' },
  { z: 11, symbol: 'Na', name: 'Sodium', outerSummary: '1e (3s¹)' },
  { z: 12, symbol: 'Mg', name: 'Magnesium', outerSummary: '2e (3s²)' },
  { z: 13, symbol: 'Al', name: 'Aluminium', outerSummary: '3e (3s² 3p¹)' },
  { z: 17, symbol: 'Cl', name: 'Chlorine', outerSummary: '7e (3s² 3p⁵)' },
  { z: 20, symbol: 'Ca', name: 'Calcium', outerSummary: '2e (4s²)' },
];

function getRadiiForShellCount(count: number): number[] {
  if (count === 1) return [44];
  if (count === 2) return [34, 58];
  if (count === 3) return [28, 48, 68];
  return [25, 41, 57, 73];
}

export function SubshellNotation({
  parts,
  highlightOuterShell,
}: {
  parts: SubshellPart[];
  highlightOuterShell?: number;
}) {
  return (
    <span className="font-mono tabular-nums inline-flex flex-wrap items-baseline gap-x-1.5">
      {parts.map((part) => {
        const isOuter = highlightOuterShell !== undefined && part.shell === highlightOuterShell;
        return (
          <span
            key={`${part.shell}${part.subshell}`}
            className={
              isOuter
                ? 'font-bold text-amber-700 dark:text-amber-400'
                : 'font-semibold text-slate-900 dark:text-slate-100'
            }
          >
            {part.shell}
            {part.subshell}
            <sup className="text-[0.72em] leading-none">{part.count}</sup>
          </span>
        );
      })}
    </span>
  );
}

function ElementShellDiagram({ item }: { item: ElementShellExample }) {
  const cx = 90;
  const cy = 90;
  const radii = getRadiiForShellCount(item.shells.length);

  return (
    <svg
      viewBox="0 0 180 180"
      className="w-36 h-36 mx-auto shrink-0"
      role="img"
      aria-label={`Sơ đồ các lớp electron của nguyên tử ${item.name} (${item.symbol}), điện tích hạt nhân +${item.z}, phân bố (${item.shells.join(', ')})`}
    >
      {item.shells.map((eCount, shellIdx) => {
        const r = radii[shellIdx];
        const isOuter = shellIdx === item.shells.length - 1;
        return (
          <g key={shellIdx}>
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              className={
                isOuter
                  ? 'stroke-amber-500 dark:stroke-amber-400'
                  : 'stroke-slate-300 dark:stroke-slate-600'
              }
              strokeWidth={isOuter ? 1.6 : 1.2}
              strokeDasharray={isOuter ? undefined : '3 2.5'}
            />
            {Array.from({ length: eCount }).map((_, eIdx) => {
              const angle = (2 * Math.PI * eIdx) / eCount - Math.PI / 2;
              const ex = cx + r * Math.cos(angle);
              const ey = cy + r * Math.sin(angle);
              return (
                <circle
                  key={eIdx}
                  cx={ex}
                  cy={ey}
                  r={isOuter ? 4.3 : 3.5}
                  className={
                    isOuter
                      ? 'fill-amber-500 dark:fill-amber-400 stroke-white dark:stroke-slate-900'
                      : 'fill-sky-600 dark:fill-sky-400 stroke-white dark:stroke-slate-900'
                  }
                  strokeWidth="1.1"
                />
              );
            })}
          </g>
        );
      })}

      {/* Center Nucleus */}
      <circle
        cx={cx}
        cy={cy}
        r={15}
        className="fill-slate-900 dark:fill-slate-700 stroke-sky-400 dark:stroke-sky-300"
        strokeWidth="1.6"
      />
      <text
        x={cx}
        y={cy + 4}
        textAnchor="middle"
        fill="#ffffff"
        className="font-mono font-bold"
        fontSize="10.5"
      >
        +{item.z}
      </text>
    </svg>
  );
}

export function ElectronShellExamplesPanel() {
  return (
    <div className="mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 space-y-6">
      {/* Part A: Sequential Per-Shell Breakdown K -> L -> M -> N */}
      <div className="space-y-3">
        <div>
          <h5 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
            Thứ tự và sức chứa cụ thể các lớp electron (từ trong ra ngoài)
          </h5>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
            Các electron luôn xếp lần lượt từ lớp trong cùng (gần hạt nhân nhất) ra các lớp ngoài theo thứ tự{' '}
            <span className="font-mono font-semibold text-slate-900 dark:text-white">
              Lớp 1 (K) → Lớp 2 (L) → Lớp 3 (M) → Lớp 4 (N)
            </span>
            , trong mỗi lớp chia tiếp thành các phân lớp{' '}
            <span className="font-mono font-semibold text-slate-900 dark:text-white">s, p</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SHELL_RULES.map((shell) => (
            <div
              key={shell.letter}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 flex flex-col justify-between gap-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                    Thứ tự #{shell.order}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                    {shell.label}
                  </div>
                </div>
                <svg
                  viewBox="0 0 44 44"
                  className="w-10 h-10 shrink-0"
                  aria-hidden="true"
                >
                  {shell.ringRadii.map((r, idx) => {
                    const isActive = idx === shell.ringRadii.length - 1;
                    return (
                      <circle
                        key={r}
                        cx="22"
                        cy="22"
                        r={r}
                        fill="none"
                        className={
                          isActive
                            ? 'stroke-sky-600 dark:stroke-sky-400'
                            : 'stroke-slate-300 dark:stroke-slate-700'
                        }
                        strokeWidth={isActive ? 1.8 : 1.1}
                      />
                    );
                  })}
                  <circle cx="22" cy="22" r="3.5" className="fill-slate-800 dark:fill-slate-300" />
                </svg>
              </div>

              <div className="space-y-1.5 text-xs leading-relaxed">
                <div className={`font-mono font-bold tabular-nums ${shell.accentText}`}>
                  {shell.grade7Max}
                </div>
                <div className="text-[11px] font-mono text-slate-700 dark:text-slate-300 tabular-nums">
                  {shell.subshellBreakdown}
                </div>
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  {shell.generalMax}
                </div>
                <p className="text-slate-600 dark:text-slate-300 pt-1 border-t border-slate-100 dark:border-slate-800">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Vị trí: </span>
                  {shell.position}.
                </p>
                <p className="text-slate-600 dark:text-slate-300">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Cách điền: </span>
                  {shell.fillingRule}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Part B: Worked Visual Element Examples spanning 1 to 4 shells with s/p notation */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h5 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
              Ví dụ biểu diễn sơ đồ lớp và cấu hình phân lớp (1s, 2s, 2p...) của một số nguyên tố
            </h5>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              Quan sát đồng thời sơ đồ vòng tròn, phân bố từng lớp (K, L, M, N) và cách viết gọn theo phân lớp electron.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-300 shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-600 dark:bg-sky-400" aria-hidden="true" />
              Electron lớp trong
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 dark:bg-amber-400" aria-hidden="true" />
              Electron lớp ngoài cùng
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {WORKED_ELEMENTS.map((item) => {
            const configParts = getElectronConfigurationParts(item.z);
            const outerShellNum = item.shells.length;

            return (
              <div
                key={item.symbol}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col gap-3"
              >
                {/* Element Card Header */}
                <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-mono text-base font-bold text-slate-900 dark:text-white">
                      {item.symbol}
                    </span>
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      {item.name}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-semibold text-brand tabular-nums">
                    Z = {item.z} · ({item.shells.join(', ')})
                  </span>
                </div>

                {/* Concentric Bohr Diagram */}
                <ElementShellDiagram item={item} />

                {/* Subshell Notation Strip (e.g. 1s¹, 1s² 2s² 2p⁴) */}
                <div className="rounded-lg bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 px-3 py-2 flex flex-col gap-0.5">
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Cấu hình electron (phân lớp s, p):
                  </span>
                  <div className="text-xs sm:text-[13px]">
                    <SubshellNotation parts={configParts} highlightOuterShell={outerShellNum} />
                  </div>
                </div>

                {/* Explicit Sequential Per-Shell List */}
                <div className="space-y-1 text-xs border-t border-slate-100 dark:border-slate-800 pt-2.5">
                  {item.shells.map((eCount, idx) => {
                    const shellNum = idx + 1;
                    const isOuter = shellNum === outerShellNum;
                    const shellParts = configParts.filter((p) => p.shell === shellNum);
                    return (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-2 tabular-nums"
                      >
                        <span className="text-slate-600 dark:text-slate-300">
                          Lớp {shellNum} ({SHELL_LETTERS[idx]})
                          <span className="text-slate-400 dark:text-slate-500"> · </span>
                          <SubshellNotation parts={shellParts} />
                        </span>
                        <span
                          className={`font-mono font-bold shrink-0 ${
                            isOuter
                              ? 'text-amber-700 dark:text-amber-400'
                              : 'text-slate-900 dark:text-white'
                          }`}
                        >
                          {eCount}e
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-auto text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800 tabular-nums">
                  {item.note}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Part C: Concise Guide & Reference Table for s/p Subshell Configuration */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="space-y-1.5">
          <h5 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
            Cách viết biểu diễn theo phân lớp electron (dạng 1s¹, 1s² 2s² 2p⁴...)
          </h5>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Trong mỗi lớp electron, các electron còn được xếp vào các phân lớp theo thứ tự mức năng lượng:{' '}
            <span className="font-mono font-semibold text-slate-900 dark:text-white">
              1s → 2s → 2p → 3s → 3p → 4s
            </span>
            . Quy ước đọc một kí hiệu như{' '}
            <span className="font-mono font-bold text-brand">
              2p<sup className="text-[0.75em]">4</sup>
            </span>
            : số <strong className="text-slate-900 dark:text-white">2</strong> là lớp thứ 2 (lớp L), chữ{' '}
            <strong className="text-slate-900 dark:text-white">p</strong> là tên phân lớp (phân lớp{' '}
            <span className="font-mono font-semibold">s</span> tối đa 2e, phân lớp{' '}
            <span className="font-mono font-semibold">p</span> tối đa 6e), còn số mũ{' '}
            <strong className="text-slate-900 dark:text-white">4</strong> là số electron có trong phân lớp đó.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                <th className="py-2 pr-3 font-semibold whitespace-nowrap">Nguyên tố</th>
                <th className="py-2 px-3 font-semibold whitespace-nowrap">Z</th>
                <th className="py-2 px-3 font-semibold whitespace-nowrap">Theo lớp (K, L, M, N)</th>
                <th className="py-2 px-3 font-semibold whitespace-nowrap">Theo phân lớp (s, p)</th>
                <th className="py-2 pl-3 font-semibold whitespace-nowrap">Lớp ngoài cùng</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {QUICK_SUBSHELL_TABLE.map((row) => {
                const shells = getElectronShells(row.z);
                const parts = getElectronConfigurationParts(row.z);
                return (
                  <tr key={row.symbol} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                    <td className="py-2 pr-3 whitespace-nowrap">
                      <span className="font-mono font-bold text-slate-900 dark:text-white">
                        {row.symbol}
                      </span>{' '}
                      <span className="text-slate-600 dark:text-slate-300">({row.name})</span>
                    </td>
                    <td className="py-2 px-3 font-mono font-semibold text-slate-700 dark:text-slate-200 tabular-nums whitespace-nowrap">
                      {row.z}
                    </td>
                    <td className="py-2 px-3 font-mono text-brand font-semibold tabular-nums whitespace-nowrap">
                      ({shells.join(', ')})
                    </td>
                    <td className="py-2 px-3 whitespace-nowrap">
                      <SubshellNotation parts={parts} highlightOuterShell={shells.length} />
                    </td>
                    <td className="py-2 pl-3 text-slate-600 dark:text-slate-300 font-mono text-xs whitespace-nowrap">
                      {row.outerSummary}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
