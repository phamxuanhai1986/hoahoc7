import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  ALL_118_ELEMENTS,
  ElementSubcategory,
  FULL_CATEGORY_LABELS,
  FullChemicalElement,
  FullElementCategory,
  IUPAC_GROUPS,
  SUBCATEGORY_LABELS,
} from '../../data/periodicTableFullData';
import {
  getCategoryCounts,
  matchesElementFilter,
} from '../../utils/periodicTableUtils';

const MAIN_PERIODS = [1, 2, 3, 4, 5, 6, 7];
const COMPACT_GROUPS = [
  { num: 1, roman: 'IA' },
  { num: 2, roman: 'IIA' },
  { num: 13, roman: 'IIIA' },
  { num: 14, roman: 'IVA' },
  { num: 15, roman: 'VA' },
  { num: 16, roman: 'VIA' },
  { num: 17, roman: 'VIIA' },
  { num: 18, roman: 'VIIIA' },
];
const SHELL_NAMES = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];

const SUBCATEGORY_CELL_STYLES: Record<ElementSubcategory, string> = {
  'kim-loai-kiem':
    'bg-rose-50 dark:bg-rose-950/45 border-rose-200 dark:border-rose-800/70 text-rose-950 dark:text-rose-100 hover:bg-rose-100 dark:hover:bg-rose-900/60',
  'kim-loai-kiem-tho':
    'bg-orange-50 dark:bg-orange-950/45 border-orange-200 dark:border-orange-800/70 text-orange-950 dark:text-orange-100 hover:bg-orange-100 dark:hover:bg-orange-900/60',
  'kim-loai-chuyen-tiep':
    'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/70 text-amber-950 dark:text-amber-100 hover:bg-amber-100 dark:hover:bg-amber-900/55',
  'kim-loai-sau-chuyen-tiep':
    'bg-lime-50 dark:bg-lime-950/40 border-lime-200 dark:border-lime-800/70 text-lime-950 dark:text-lime-100 hover:bg-lime-100 dark:hover:bg-lime-900/55',
  'ho-lantan':
    'bg-teal-50 dark:bg-teal-950/45 border-teal-200 dark:border-teal-800/70 text-teal-950 dark:text-teal-100 hover:bg-teal-100 dark:hover:bg-teal-900/60',
  'ho-actini':
    'bg-cyan-50 dark:bg-cyan-950/45 border-cyan-200 dark:border-cyan-800/70 text-cyan-950 dark:text-cyan-100 hover:bg-cyan-100 dark:hover:bg-cyan-900/60',
  'a-kim':
    'bg-emerald-50 dark:bg-emerald-950/45 border-emerald-200 dark:border-emerald-800/70 text-emerald-950 dark:text-emerald-100 hover:bg-emerald-100 dark:hover:bg-emerald-900/60',
  'phi-kim':
    'bg-sky-50 dark:bg-sky-950/45 border-sky-200 dark:border-sky-800/70 text-sky-950 dark:text-sky-100 hover:bg-sky-100 dark:hover:bg-sky-900/60',
  halogen:
    'bg-indigo-50 dark:bg-indigo-950/45 border-indigo-200 dark:border-indigo-800/70 text-indigo-950 dark:text-indigo-100 hover:bg-indigo-100 dark:hover:bg-indigo-900/60',
  'khi-hiem':
    'bg-violet-50 dark:bg-violet-950/45 border-violet-200 dark:border-violet-800/70 text-violet-950 dark:text-violet-100 hover:bg-violet-100 dark:hover:bg-violet-900/60',
};

const LEGEND_ITEMS: Array<{ sub: ElementSubcategory; label: string; swatch: string }> = [
  { sub: 'kim-loai-kiem', label: 'Kim loại kiềm', swatch: 'bg-rose-200 dark:bg-rose-800' },
  { sub: 'kim-loai-kiem-tho', label: 'Kim loại kiềm thổ', swatch: 'bg-orange-200 dark:bg-orange-800' },
  { sub: 'kim-loai-chuyen-tiep', label: 'KL chuyển tiếp', swatch: 'bg-amber-200 dark:bg-amber-800' },
  { sub: 'kim-loai-sau-chuyen-tiep', label: 'KL sau chuyển tiếp', swatch: 'bg-lime-200 dark:bg-lime-800' },
  { sub: 'ho-lantan', label: 'Họ Lantan', swatch: 'bg-teal-200 dark:bg-teal-800' },
  { sub: 'ho-actini', label: 'Họ Actini', swatch: 'bg-cyan-200 dark:bg-cyan-800' },
  { sub: 'a-kim', label: 'Á kim', swatch: 'bg-emerald-200 dark:bg-emerald-800' },
  { sub: 'phi-kim', label: 'Phi kim', swatch: 'bg-sky-200 dark:bg-sky-800' },
  { sub: 'halogen', label: 'Halogen', swatch: 'bg-indigo-200 dark:bg-indigo-800' },
  { sub: 'khi-hiem', label: 'Khí hiếm', swatch: 'bg-violet-200 dark:bg-violet-800' },
];

export function PeriodicTableSandbox() {
  const [viewMode, setViewMode] = useState<'full' | 'first20'>('full');
  const [selected, setSelected] = useState<FullChemicalElement>(ALL_118_ELEMENTS[10]); // Na
  const [filter, setFilter] = useState<'all' | FullElementCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const elementLookup = useMemo(() => {
    const map = new Map<string, FullChemicalElement>();
    for (const el of ALL_118_ELEMENTS) {
      map.set(`${el.gridRow}-${el.gridCol}`, el);
    }
    return map;
  }, []);

  const visiblePool = useMemo(
    () => (viewMode === 'first20' ? ALL_118_ELEMENTS.slice(0, 20) : ALL_118_ELEMENTS),
    [viewMode]
  );

  const counts = useMemo(() => getCategoryCounts(visiblePool), [visiblePool]);

  const matchedCount = useMemo(
    () =>
      visiblePool.filter((el) =>
        matchesElementFilter(el, {
          category: filter,
          query: searchQuery,
          onlyFirst20: viewMode === 'first20',
        })
      ).length,
    [visiblePool, filter, searchQuery, viewMode]
  );

  const handleViewModeChange = (nextMode: 'full' | 'first20') => {
    setViewMode(nextMode);
    if (nextMode === 'first20' && selected.z > 20) {
      setSelected(ALL_118_ELEMENTS[10]); // Reset to Na when switching to first 20
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      const firstMatch = visiblePool.find((el) =>
        matchesElementFilter(el, {
          category: filter,
          query: searchQuery,
          onlyFirst20: viewMode === 'first20',
        })
      );
      if (firstMatch) {
        setSelected(firstMatch);
      }
    }
  };

  const renderElementCell = (el: FullChemicalElement, compact: boolean) => {
    const isMatched = matchesElementFilter(el, {
      category: filter,
      query: searchQuery,
      onlyFirst20: viewMode === 'first20',
    });
    const isSelected = selected.z === el.z;

    return (
      <button
        key={`el-${el.z}`}
        type="button"
        onClick={() => setSelected(el)}
        aria-label={`Nguyên tố ${el.name}, kí hiệu ${el.symbol}, số hiệu ${el.z}`}
        aria-pressed={isSelected}
        className={`rounded-md border text-left transition-all flex flex-col justify-between overflow-hidden ${
          compact ? 'h-16 p-1.5' : 'h-[58px] p-1'
        } ${SUBCATEGORY_CELL_STYLES[el.subcategory]} ${
          isSelected
            ? 'ring-2 ring-sky-600 dark:ring-sky-400 ring-offset-1 dark:ring-offset-slate-900 z-10'
            : ''
        } ${isMatched ? 'opacity-100' : 'opacity-20'}`}
      >
        <div className="flex items-center justify-between gap-0.5 leading-none">
          <span className="text-[10px] font-mono tabular-nums font-medium opacity-80">
            {el.z}
          </span>
          {compact && (
            <span className="text-[9px] font-mono tabular-nums opacity-70">
              {el.massDisplay}
            </span>
          )}
        </div>
        <span
          className={`font-bold font-mono leading-none tracking-tight ${
            compact ? 'text-base' : 'text-[14px]'
          }`}
        >
          {el.symbol}
        </span>
        <span
          className={`truncate leading-none opacity-80 ${
            compact ? 'text-[10px]' : 'text-[8.5px]'
          }`}
        >
          {compact ? el.name : el.massDisplay}
        </span>
      </button>
    );
  };

  return (
    <div className="space-y-4">
      {/* 3 Core Principles of Arranging the Periodic Table */}
      <div
        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-4"
        aria-label="Nguyên tắc sắp xếp bảng tuần hoàn"
      >
        <div className="text-xs font-semibold text-slate-900 dark:text-white mb-2.5">
          Nguyên tắc sắp xếp Bảng tuần hoàn các nguyên tố hóa học
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed">
          <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-3">
            <div className="font-semibold text-slate-900 dark:text-white">
              <span className="font-mono text-brand mr-1.5">01.</span>
              Tăng dần điện tích hạt nhân (Z)
            </div>
            <p className="text-slate-600 dark:text-slate-300 mt-1">
              Sắp xếp theo chiều tăng dần số proton từ Z = 1 (H) đến Z = 118 (Og), từ trái sang phải, từ trên xuống dưới.
            </p>
          </div>
          <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-3">
            <div className="font-semibold text-slate-900 dark:text-white">
              <span className="font-mono text-brand mr-1.5">02.</span>
              Cùng số lớp e → Hàng ngang (Chu kì)
            </div>
            <p className="text-slate-600 dark:text-slate-300 mt-1">
              Các nguyên tố có cùng số lớp electron trong nguyên tử được xếp thành một hàng ngang (7 chu kì).
            </p>
          </div>
          <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-3">
            <div className="font-semibold text-slate-900 dark:text-white">
              <span className="font-mono text-brand mr-1.5">03.</span>
              Tính chất tương tự → Cột dọc (Nhóm)
            </div>
            <p className="text-slate-600 dark:text-slate-300 mt-1">
              Các nguyên tố có tính chất hóa học tương tự (nhóm A cùng số e lớp ngoài cùng) xếp thành một cột dọc (18 nhóm).
            </p>
          </div>
        </div>
      </div>

      {/* Controls Bar: Mode Switch + Category Filter + Quick Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Mode toggle: Full 118 vs Grade 7 First 20 */}
          <div
            className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg"
            role="group"
            aria-label="Chế độ hiển thị bảng tuần hoàn"
          >
            <button
              type="button"
              onClick={() => handleViewModeChange('full')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'full'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Đầy đủ (118)
            </button>
            <button
              type="button"
              onClick={() => handleViewModeChange('first20')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'first20'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              20 nguyên tố lớp 7
            </button>
          </div>

          {/* Category Filter */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg"
            role="group"
            aria-label="Lọc loại nguyên tố"
          >
            {(
              [
                ['all', `Tất cả (${counts.all})`],
                ['kim-loai', `Kim loại (${counts['kim-loai']})`],
                ['a-kim', `Á kim (${counts['a-kim']})`],
                ['phi-kim', `Phi kim (${counts['phi-kim']})`],
                ['khi-hiem', `Khí hiếm (${counts['khi-hiem']})`],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  filter === value
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Inline Element Search */}
        <div className="relative w-full lg:w-64 shrink-0">
          <Search
            className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            aria-label="Tìm nguyên tố trong bảng tuần hoàn"
            placeholder="Tìm kí hiệu, tên, số Z (vd: Fe, Vàng)..."
            className="w-full pl-8 pr-8 py-1.5 text-xs bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Xóa từ khóa tìm nguyên tố"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Live Quick Readout Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400 pb-1">
        <div>
          Đang chọn:{' '}
          <strong className="text-slate-900 dark:text-white font-semibold">
            Ô {selected.z} · {selected.symbol} — {selected.name}
            {selected.vietnameseNote ? ` (${selected.vietnameseNote})` : ''}
          </strong>
          <span className="mx-1.5" aria-hidden="true">·</span>
          <span>
            Chu kì {selected.period}, Nhóm {selected.groupLabel}
          </span>
        </div>
        {(searchQuery.trim() || filter !== 'all') && (
          <div className="tabular-nums">
            Khớp <strong className="text-slate-900 dark:text-white">{matchedCount}</strong>/{visiblePool.length} nguyên tố
          </div>
        )}
      </div>

      {/* Periodic Table Grid */}
      {viewMode === 'full' ? (
        <div className="overflow-x-auto pb-2" data-testid="periodic-table-full">
          <div className="min-w-[940px]">
            {/* Group Header Row (1..18 + IA..VIIIA) */}
            <div className="grid grid-cols-[28px_repeat(18,minmax(0,1fr))] gap-1 mb-1 text-center font-mono">
              <div className="flex flex-col items-center justify-end pb-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                CK
              </div>
              {IUPAC_GROUPS.map((g) => (
                <div
                  key={`grp-${g.num}`}
                  className="py-1 flex flex-col items-center justify-center leading-tight"
                >
                  <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 tabular-nums">
                    {g.num}
                  </span>
                  <span className="text-[9px] text-slate-500 dark:text-slate-400">
                    {g.roman}
                  </span>
                </div>
              ))}
            </div>

            {/* Periods 1..7 */}
            {MAIN_PERIODS.map((period) => (
              <div
                key={`period-${period}`}
                className="grid grid-cols-[28px_repeat(18,minmax(0,1fr))] gap-1 mb-1"
              >
                <div className="flex items-center justify-center text-[11px] font-mono font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-md tabular-nums">
                  {period}
                </div>

                {Array.from({ length: 18 }).map((_, idx) => {
                  const col = idx + 1;

                  // Special Lanthanide / Actinide range bridges in Period 6 & 7 Col 3
                  if (period === 6 && col === 3) {
                    return (
                      <button
                        key="bridge-lanthanides"
                        type="button"
                        onClick={() => setSelected(ALL_118_ELEMENTS[56])} // La
                        aria-label="Chọn họ Lantan từ 57 đến 71"
                        className="h-[58px] p-1 rounded-md border border-dashed border-teal-400 dark:border-teal-700 bg-teal-50/70 dark:bg-teal-950/35 text-teal-900 dark:text-teal-200 hover:bg-teal-100 dark:hover:bg-teal-900/50 transition-colors flex flex-col items-center justify-center text-center"
                      >
                        <span className="text-[9px] font-mono font-bold leading-tight tabular-nums">
                          57–71
                        </span>
                        <span className="text-[8.5px] leading-tight opacity-85">
                          La–Lu
                        </span>
                      </button>
                    );
                  }

                  if (period === 7 && col === 3) {
                    return (
                      <button
                        key="bridge-actinides"
                        type="button"
                        onClick={() => setSelected(ALL_118_ELEMENTS[88])} // Ac
                        aria-label="Chọn họ Actini từ 89 đến 103"
                        className="h-[58px] p-1 rounded-md border border-dashed border-cyan-400 dark:border-cyan-700 bg-cyan-50/70 dark:bg-cyan-950/35 text-cyan-900 dark:text-cyan-200 hover:bg-cyan-100 dark:hover:bg-cyan-900/50 transition-colors flex flex-col items-center justify-center text-center"
                      >
                        <span className="text-[9px] font-mono font-bold leading-tight tabular-nums">
                          89–103
                        </span>
                        <span className="text-[8.5px] leading-tight opacity-85">
                          Ac–Lr
                        </span>
                      </button>
                    );
                  }

                  const el = elementLookup.get(`${period}-${col}`);
                  if (!el) {
                    return (
                      <div
                        key={`empty-${period}-${col}`}
                        className="h-[58px]"
                        aria-hidden="true"
                      />
                    );
                  }

                  return renderElementCell(el, false);
                })}
              </div>
            ))}

            {/* Lanthanide (Row 8) & Actinide (Row 9) f-block rows */}
            <div className="mt-3 pt-2.5 border-t border-slate-200 dark:border-slate-800 space-y-1">
              {[
                { row: 8, label: 'Họ Lantan (57–71)', periodLabel: '6*', accent: 'text-teal-800 dark:text-teal-300 bg-teal-50/70 dark:bg-teal-950/35 border-teal-200 dark:border-teal-800/70' },
                { row: 9, label: 'Họ Actini (89–103)', periodLabel: '7*', accent: 'text-cyan-800 dark:text-cyan-300 bg-cyan-50/70 dark:bg-cyan-950/35 border-cyan-200 dark:border-cyan-800/70' },
              ].map((series) => (
                <div
                  key={`series-${series.row}`}
                  className="grid grid-cols-[28px_repeat(18,minmax(0,1fr))] gap-1"
                >
                  <div className="flex items-center justify-center text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 rounded-md">
                    {series.periodLabel}
                  </div>
                  <div
                    className={`col-span-3 h-[58px] px-2 rounded-md border flex items-center justify-center text-[11px] font-semibold text-center leading-tight ${series.accent}`}
                  >
                    {series.label}
                  </div>
                  {Array.from({ length: 15 }).map((_, idx) => {
                    const col = idx + 4;
                    const el = elementLookup.get(`${series.row}-${col}`);
                    if (!el) {
                      return (
                        <div
                          key={`empty-f-${series.row}-${col}`}
                          className="h-[58px]"
                          aria-hidden="true"
                        />
                      );
                    }
                    return renderElementCell(el, false);
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Grade 7 Compact 20-Element View */
        <div className="overflow-x-auto pb-1" data-testid="periodic-table-compact">
          <div className="min-w-[540px]">
            <div className="grid grid-cols-[44px_repeat(8,minmax(0,1fr))] gap-1.5 mb-1.5 text-center text-xs font-mono text-slate-500 dark:text-slate-400">
              <div className="py-1">CK</div>
              {COMPACT_GROUPS.map((g) => (
                <div
                  key={`cg-${g.num}`}
                  className="py-1 font-semibold text-slate-700 dark:text-slate-300"
                >
                  {g.roman}
                </div>
              ))}
            </div>

            {[1, 2, 3, 4].map((period) => (
              <div
                key={`cperiod-${period}`}
                className="grid grid-cols-[44px_repeat(8,minmax(0,1fr))] gap-1.5 mb-1.5"
              >
                <div className="flex items-center justify-center text-xs font-mono font-semibold text-slate-500 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-lg">
                  {period}
                </div>
                {COMPACT_GROUPS.map((g) => {
                  const el = elementLookup.get(`${period}-${g.num}`);
                  if (!el || el.z > 20) {
                    return (
                      <div
                        key={`cempty-${period}-${g.num}`}
                        className="h-16"
                        aria-hidden="true"
                      />
                    );
                  }
                  return renderElementCell(el, true);
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Color Legend (Clean unboxed swatches with text labels) */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[11px] text-slate-600 dark:text-slate-400">
        {LEGEND_ITEMS.filter((item) =>
          visiblePool.some((el) => el.subcategory === item.sub)
        ).map((item) => (
          <div key={item.sub} className="inline-flex items-center gap-1.5">
            <span
              className={`w-3 h-3 rounded-sm border border-black/10 dark:border-white/15 shrink-0 ${item.swatch}`}
              aria-hidden="true"
            />
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      {/* Full-Width 3-Zone Element Inspector Card */}
      <div
        className="bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
        data-testid="element-inspector"
      >
        {/* Zone 1: Enlarged Textbook Element Tile */}
        <div className="lg:col-span-3 flex items-center gap-4">
          <div className="w-24 h-24 rounded-xl bg-slate-900 dark:bg-slate-800 border border-slate-700 text-white p-2.5 flex flex-col justify-between shrink-0">
            <div className="flex justify-between text-xs font-mono text-sky-300 tabular-nums">
              <span>{selected.z}</span>
              <span>{selected.period === 6 && selected.gridRow === 8 ? 'La' : selected.period === 7 && selected.gridRow === 9 ? 'Ac' : IUPAC_GROUPS[selected.groupNumber - 1]?.roman}</span>
            </div>
            <div className="text-3xl font-bold font-mono leading-none tracking-tight">
              {selected.symbol}
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 tabular-nums">
              <span className="truncate max-w-[46px]">{selected.name}</span>
              <span>{selected.massDisplay}</span>
            </div>
          </div>

          <div className="min-w-0">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Ô số {selected.z} · {FULL_CATEGORY_LABELS[selected.category]}
            </div>
            <h4 className="text-xl font-bold text-slate-900 dark:text-white leading-tight truncate">
              {selected.name}
            </h4>
            {selected.vietnameseNote && (
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                Tên Việt quen thuộc: {selected.vietnameseNote}
              </div>
            )}
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {SUBCATEGORY_LABELS[selected.subcategory]} · Thể {selected.state.toLowerCase()} (25°C)
            </div>
          </div>
        </div>

        {/* Zone 2: Description & Core Properties */}
        <div className="lg:col-span-5 space-y-3 lg:border-x lg:border-slate-200 dark:lg:border-slate-800 lg:px-5">
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {selected.summary}
          </p>
          <dl className="grid grid-cols-3 gap-3 text-xs pt-1">
            <div>
              <dt className="text-slate-500 dark:text-slate-400">Chu kì</dt>
              <dd className="font-semibold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                Chu kì {selected.period}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500 dark:text-slate-400">Nhóm</dt>
              <dd className="font-semibold text-slate-900 dark:text-white mt-0.5">
                {selected.groupLabel}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500 dark:text-slate-400">KLNT · Hóa trị</dt>
              <dd className="font-mono font-semibold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                {selected.massDisplay} amu · {selected.valences}
              </dd>
            </div>
          </dl>
        </div>

        {/* Zone 3: Electron Shells Distribution (K..Q) */}
        <div className="lg:col-span-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              Cấu trúc lớp vỏ electron ({selected.shells.length} lớp)
            </span>
            <span className="font-mono text-brand font-semibold tabular-nums">
              {selected.shells.join(' – ')}
            </span>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {SHELL_NAMES.map((shellName, idx) => {
              const eCount = selected.shells[idx] ?? 0;
              const isOccupied = eCount > 0;
              const isOutermost = idx === selected.shells.length - 1;
              return (
                <div
                  key={shellName}
                  className={`rounded-lg border py-1.5 px-1 text-center transition-colors ${
                    isOutermost
                      ? 'bg-brand-soft border-brand-soft text-brand'
                      : isOccupied
                      ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100'
                      : 'bg-slate-100/60 dark:bg-slate-900/40 border-slate-200/60 dark:border-slate-800/60 text-slate-400 dark:text-slate-600'
                  }`}
                >
                  <div className="text-[10px] font-mono opacity-75">{shellName}</div>
                  <div className="text-xs font-mono font-bold tabular-nums mt-0.5">
                    {isOccupied ? eCount : '—'}
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Lớp ngoài cùng ({SHELL_NAMES[selected.shells.length - 1]}) có{' '}
            <strong className="text-slate-800 dark:text-slate-200 tabular-nums">
              {selected.shells[selected.shells.length - 1]} electron
            </strong>{' '}
            · Tổng số p = số e = {selected.z}.
          </p>
        </div>
      </div>
    </div>
  );
}
