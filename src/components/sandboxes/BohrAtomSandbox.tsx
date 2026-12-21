import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { CATEGORY_LABELS, FIRST_20_ELEMENTS } from '../../data/elementsData';
import { getElectronConfigurationParts, getElectronShells } from '../../utils/chemistryEngine';
import { SubshellNotation } from '../ElectronShellExamplesPanel';

const SHELL_INFO = [
  { short: 'K', label: 'Lớp 1 (K)', max: 2 },
  { short: 'L', label: 'Lớp 2 (L)', max: 8 },
  { short: 'M', label: 'Lớp 3 (M)', max: 8 },
  { short: 'N', label: 'Lớp 4 (N)', max: 2 },
];
const PRESET_Z = [1, 6, 8, 11, 17, 20];

export function BohrAtomSandbox() {
  const [atomicNumber, setAtomicNumber] = useState<number>(8);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const element = FIRST_20_ELEMENTS[atomicNumber - 1] ?? FIRST_20_ELEMENTS[0];
  const shells = getElectronShells(element.z);
  const subshellParts = getElectronConfigurationParts(element.z);

  const center = 145;
  const radii = [42, 68, 94, 120];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left Interactive Visual Stage */}
      <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col items-center justify-between gap-3">
        <div className="w-full flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-medium text-slate-700 dark:text-slate-200">
            Sơ đồ cấu tạo nguyên tử theo các lớp electron (K, L, M, N)
          </span>
          <div className="flex items-center gap-2">
            <span className="font-mono tabular-nums text-slate-700 dark:text-slate-200 font-medium">
              Z = {element.z} · ({shells.join(', ')})
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              {isPaused ? (
                <>
                  <Play className="w-3 h-3" aria-hidden="true" />
                  Chuyển động
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3" aria-hidden="true" />
                  Đứng yên để đếm e
                </>
              )}
            </button>
          </div>
        </div>

        <svg
          viewBox="0 0 290 290"
          className="w-full max-w-[260px] h-auto"
          role="img"
          aria-label={`Mô hình nguyên tử ${element.name} với hạt nhân +${element.z} và ${shells.length} lớp electron phân bố ${shells.join(', ')}`}
        >
          {/* Orbit rings, shell labels & electrons */}
          {shells.map((electronCount, shellIdx) => {
            const r = radii[shellIdx];
            const isOuter = shellIdx === shells.length - 1;
            const animClass = isPaused
              ? ''
              : shellIdx % 3 === 0
                ? 'animate-orbit-slow'
                : shellIdx % 3 === 1
                  ? 'animate-orbit-med'
                  : 'animate-orbit-fast';

            // Place static ring label at 18deg so it never collides with symmetric electron positions (2, 4, 6, 8)
            const labelAngle = Math.PI / 10;
            const lx = center + r * Math.cos(labelAngle);
            const ly = center + r * Math.sin(labelAngle);

            return (
              <g key={`shell-${shellIdx}`}>
                <circle
                  cx={center}
                  cy={center}
                  r={r}
                  fill="none"
                  className={
                    isOuter
                      ? 'stroke-sky-500 dark:stroke-sky-400'
                      : 'stroke-slate-300 dark:stroke-slate-700'
                  }
                  strokeWidth={isOuter ? '1.8' : '1.4'}
                  strokeDasharray={isOuter ? 'none' : '4 3'}
                />
                {/* Shell name tag on ring */}
                <rect
                  x={lx - 8}
                  y={ly - 7}
                  width="16"
                  height="14"
                  rx="4"
                  className="fill-white dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700"
                  strokeWidth="1"
                />
                <text
                  x={lx}
                  y={ly + 3}
                  textAnchor="middle"
                  className={
                    isOuter
                      ? 'fill-sky-700 dark:fill-sky-300 font-mono font-bold'
                      : 'fill-slate-500 dark:fill-slate-400 font-mono font-semibold'
                  }
                  fontSize="9"
                >
                  {SHELL_INFO[shellIdx].short}
                </text>

                <g className={animClass}>
                  {Array.from({ length: electronCount }).map((_, eIdx) => {
                    const angle = (2 * Math.PI * eIdx) / electronCount - Math.PI / 2;
                    const cx = center + r * Math.cos(angle);
                    const cy = center + r * Math.sin(angle);
                    return (
                      <circle
                        key={`e-${shellIdx}-${eIdx}`}
                        cx={cx}
                        cy={cy}
                        r={isOuter ? 5.5 : 4.5}
                        fill={isOuter ? 'var(--accent-solid)' : '#64748b'}
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                    );
                  })}
                </g>
              </g>
            );
          })}

          {/* Nucleus */}
          <circle
            cx={center}
            cy={center}
            r={23}
            fill="#0f172a"
            stroke="#38bdf8"
            strokeWidth="2.5"
          />
          <text
            x={center}
            y={center + 4}
            textAnchor="middle"
            fill="#ffffff"
            fontSize="12.5"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            +{element.z}
          </text>
        </svg>

        {/* Legend + Presets */}
        <div className="w-full space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
            <span>Tâm (+{element.z}): Hạt nhân ({element.z}p, {element.neutrons}n)</span>
            <span aria-hidden="true">·</span>
            <span>Chấm xám: e lớp trong</span>
            <span aria-hidden="true">·</span>
            <span className="text-brand font-medium">Chấm xanh: e lớp ngoài cùng</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {PRESET_Z.map((z) => {
              const preset = FIRST_20_ELEMENTS[z - 1];
              const active = z === atomicNumber;
              return (
                <button
                  key={z}
                  type="button"
                  onClick={() => setAtomicNumber(z)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-brand text-white'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {preset.symbol} ({preset.z})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Control & Electron-Shell Breakdown Deck */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
        <div>
          <div className="flex items-baseline justify-between gap-3 mb-1">
            <h4 className="text-xl font-bold text-slate-900 dark:text-white">
              {element.name}{' '}
              <span className="font-mono text-brand">({element.symbol})</span>
            </h4>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {CATEGORY_LABELS[element.category]}
            </span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {element.summary}
          </p>
        </div>

        {/* Labeled Range Control */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <label htmlFor="proton-slider" className="font-medium text-slate-800 dark:text-slate-200">
              Số proton (Z) = Số electron
            </label>
            <span className="font-mono font-semibold text-brand tabular-nums">
              {element.z} hạt
            </span>
          </div>
          <input
            id="proton-slider"
            type="range"
            min={1}
            max={20}
            value={atomicNumber}
            onChange={(e) => setAtomicNumber(Number(e.target.value))}
            className="w-full accent-sky-600 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-xs text-slate-400 dark:text-slate-500 font-mono tabular-nums">
            <span>1 (H)</span>
            <span>10 (Ne)</span>
            <span>20 (Ca)</span>
          </div>
        </div>

        {/* Quantitative Metrics */}
        <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="p-2.5 bg-slate-50 dark:bg-slate-800/80 rounded-lg">
            <div className="text-xs text-slate-500 dark:text-slate-400">Hạt nhân</div>
            <div className="text-sm font-bold font-mono text-slate-900 dark:text-white tabular-nums mt-0.5">
              +{element.z} ({element.z}p, {element.neutrons}n)
            </div>
          </div>
          <div className="p-2.5 bg-slate-50 dark:bg-slate-800/80 rounded-lg">
            <div className="text-xs text-slate-500 dark:text-slate-400">Khối lượng nguyên tử</div>
            <div className="text-sm font-bold font-mono text-slate-900 dark:text-white tabular-nums mt-0.5">
              {element.atomicMass} amu
            </div>
          </div>
        </div>

        {/* Step-by-step Electron Shell Representation */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-800 dark:text-slate-100">
              Biểu diễn theo {shells.length} lớp electron
            </span>
            <span className="font-mono font-bold text-brand tabular-nums">
              ({shells.join(', ')})
            </span>
          </div>

          <div className="space-y-1.5">
            {shells.map((cnt, idx) => {
              const info = SHELL_INFO[idx];
              const isOuter = idx === shells.length - 1;
              const pct = Math.min(100, Math.round((cnt / info.max) * 100));
              return (
                <div key={info.short} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={
                        isOuter
                          ? 'font-semibold text-brand'
                          : 'text-slate-600 dark:text-slate-300'
                      }
                    >
                      {info.label}
                      {isOuter ? ' · Lớp ngoài cùng' : ''}
                    </span>
                    <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                      {cnt}/{info.max}e
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        isOuter ? 'bg-brand' : 'bg-slate-500 dark:bg-slate-400'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2.5 mt-1 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-slate-600 dark:text-slate-300">
              Cấu hình phân lớp (s, p):
            </span>
            <SubshellNotation parts={subshellParts} highlightOuterShell={shells.length} />
          </div>
        </div>
      </div>
    </div>
  );
}
