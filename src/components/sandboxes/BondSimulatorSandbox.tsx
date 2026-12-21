import { useState } from 'react';

interface BondCase {
  id: string;
  formula: string;
  title: string;
  bondKind: 'Liên kết Ion' | 'Liên kết Cộng hóa trị';
  mechanism: string;
  leftAtom: { symbol: string; outerBefore: number; outerAfter: string; chargeAfter?: string };
  rightAtom: { symbol: string; outerBefore: number; outerAfter: string; chargeAfter?: string };
  beforeNote: string;
  afterNote: string;
  propertyNote: string;
}

const BOND_CASES: BondCase[] = [
  {
    id: 'nacl',
    formula: 'NaCl',
    title: 'Sodium chloride (Muối ăn)',
    bondKind: 'Liên kết Ion',
    mechanism: 'Kim loại Na nhường 1 electron lớp ngoài cùng cho phi kim Cl.',
    leftAtom: { symbol: 'Na', outerBefore: 1, outerAfter: '8e (lớp 2)', chargeAfter: 'Na⁺' },
    rightAtom: { symbol: 'Cl', outerBefore: 7, outerAfter: '8e (lớp 3)', chargeAfter: 'Cl⁻' },
    beforeNote: 'Na có 1e lớp ngoài cùng (dư 1e); Cl có 7e lớp ngoài cùng (thiếu 1e để đạt 8e).',
    afterNote: 'Na nhường 1e → ion dương Na⁺; Cl nhận 1e → ion âm Cl⁻. Lực hút tĩnh điện gắn kết hai ion tạo NaCl.',
    propertyNote: 'Thể rắn, nhiệt độ nóng chảy cao (801°C), tan trong nước tạo dung dịch dẫn điện.',
  },
  {
    id: 'mgo',
    formula: 'MgO',
    title: 'Magnesium oxide',
    bondKind: 'Liên kết Ion',
    mechanism: 'Kim loại Mg nhường 2 electron lớp ngoài cùng cho phi kim O.',
    leftAtom: { symbol: 'Mg', outerBefore: 2, outerAfter: '8e (lớp 2)', chargeAfter: 'Mg²⁺' },
    rightAtom: { symbol: 'O', outerBefore: 6, outerAfter: '8e (lớp 2)', chargeAfter: 'O²⁻' },
    beforeNote: 'Mg có 2e lớp ngoài cùng; O có 6e lớp ngoài cùng (thiếu 2e để đạt vỏ bền vững 8e).',
    afterNote: 'Mg nhường 2e → ion Mg²⁺; O nhận 2e → ion O²⁻. Hai ion trái dấu hút nhau cực mạnh tạo tinh thể MgO.',
    propertyNote: 'Chất rắn màu trắng, nhiệt độ nóng chảy rất cao (2852°C), dùng làm vật liệu chịu nhiệt.',
  },
  {
    id: 'h2o',
    formula: 'H₂O',
    title: 'Phân tử Nước',
    bondKind: 'Liên kết Cộng hóa trị',
    mechanism: 'Nguyên tử O góp chung electron với 2 nguyên tử H (tạo 2 cặp e dùng chung).',
    leftAtom: { symbol: '2H', outerBefore: 1, outerAfter: '2e (giống He)' },
    rightAtom: { symbol: 'O', outerBefore: 6, outerAfter: '8e (giống Ne)' },
    beforeNote: 'Mỗi nguyên tử H có 1e (cần thêm 1e); nguyên tử O có 6e lớp ngoài cùng (cần thêm 2e).',
    afterNote: 'Nguyên tử O dùng chung với mỗi nguyên tử H một cặp electron (H : O : H). Cả 3 nguyên tử đều đạt lớp vỏ bền vững!',
    propertyNote: 'Tồn tại ở thể lỏng ở điều kiện thường, nước nguyên chất không dẫn điện.',
  },
  {
    id: 'co2',
    formula: 'CO₂',
    title: 'Khí Carbon dioxide',
    bondKind: 'Liên kết Cộng hóa trị',
    mechanism: 'Nguyên tử C dùng chung 2 cặp electron với mỗi nguyên tử O (tổng 4 cặp e dùng chung).',
    leftAtom: { symbol: 'C', outerBefore: 4, outerAfter: '8e (giống Ne)' },
    rightAtom: { symbol: '2O', outerBefore: 6, outerAfter: '8e (giống Ne)' },
    beforeNote: 'Nguyên tử C có 4e lớp ngoài (cần thêm 4e); mỗi nguyên tử O có 6e lớp ngoài (cần thêm 2e).',
    afterNote: 'Nguyên tử C tạo liên kết đôi (2 cặp e dùng chung) với mỗi nguyên tử O: O = C = O. Tất cả đều đạt 8e bền vững.',
    propertyNote: 'Thể khí ở điều kiện thường, không duy trì sự cháy, dùng trong bình chữa cháy CO₂.',
  },
];

export function BondSimulatorSandbox() {
  const [selectedId, setSelectedId] = useState<string>('nacl');
  const [phase, setPhase] = useState<'before' | 'after'>('after');

  const current = BOND_CASES.find((c) => c.id === selectedId) ?? BOND_CASES[0];
  const isIon = current.bondKind === 'Liên kết Ion';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn ví dụ liên kết">
          {BOND_CASES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                item.id === current.id
                  ? 'bg-brand border-brand text-white'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <span className="font-mono font-bold">{item.formula}</span> ·{' '}
              {item.bondKind === 'Liên kết Ion' ? 'Ion' : 'Cộng hóa trị'}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
          <button
            type="button"
            onClick={() => setPhase('before')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              phase === 'before'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            1. Trước khi liên kết
          </button>
          <button
            type="button"
            onClick={() => setPhase('after')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              phase === 'after'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            2. Sau khi tạo liên kết
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Visual Diagram */}
        <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-800 dark:text-slate-200">{current.bondKind}</span>
            <span>{phase === 'before' ? 'Trạng thái nguyên tử tự do' : 'Trạng thái đã liên kết bền vững'}</span>
          </div>

          <div className="my-6 flex items-center justify-center gap-4 sm:gap-8">
            {/* Left Particle */}
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-24 h-24 rounded-full border-2 flex flex-col items-center justify-center transition-all duration-300 ${
                  phase === 'after' && isIon
                    ? 'bg-amber-100 dark:bg-amber-950/60 border-amber-500 text-amber-950 dark:text-amber-200'
                    : 'bg-white dark:bg-slate-900 border-sky-400 text-slate-900 dark:text-white'
                }`}
              >
                <span className="text-xl font-bold font-mono">
                  {phase === 'after' && current.leftAtom.chargeAfter
                    ? current.leftAtom.chargeAfter
                    : current.leftAtom.symbol}
                </span>
                <span className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                  {phase === 'before'
                    ? `${current.leftAtom.outerBefore}e ngoài`
                    : current.leftAtom.outerAfter}
                </span>
              </div>
            </div>

            {/* Middle Interaction Indicator */}
            <div className="flex flex-col items-center text-center max-w-[140px]">
              {phase === 'before' ? (
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400 px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg">
                  Chưa liên kết
                </div>
              ) : isIon ? (
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                    Chuyển {current.leftAtom.outerBefore}e →
                  </div>
                  <div className="h-0.5 w-24 bg-amber-500" />
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    Lực hút tĩnh điện (+ / −)
                  </div>
                </div>
              ) : (
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-brand">Dùng chung cặp e</div>
                  <div className="flex items-center justify-center gap-1.5 py-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    Vỏ bền vững 2e / 8e
                  </div>
                </div>
              )}
            </div>

            {/* Right Particle */}
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-24 h-24 rounded-full border-2 flex flex-col items-center justify-center transition-all duration-300 ${
                  phase === 'after' && isIon
                    ? 'bg-emerald-100 dark:bg-emerald-950/60 border-emerald-600 text-emerald-950 dark:text-emerald-200'
                    : 'bg-white dark:bg-slate-900 border-emerald-500 text-slate-900 dark:text-white'
                }`}
              >
                <span className="text-xl font-bold font-mono">
                  {phase === 'after' && current.rightAtom.chargeAfter
                    ? current.rightAtom.chargeAfter
                    : current.rightAtom.symbol}
                </span>
                <span className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                  {phase === 'before'
                    ? `${current.rightAtom.outerBefore}e ngoài`
                    : current.rightAtom.outerAfter}
                </span>
              </div>
            </div>
          </div>

          <p className="text-sm text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-3.5 leading-relaxed">
            {phase === 'before' ? current.beforeNote : current.afterNote}
          </p>
        </div>

        {/* Concept Summary */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">{current.bondKind}</div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
              {current.title} <span className="font-mono text-brand">({current.formula})</span>
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              {current.mechanism}
            </p>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/80 rounded-lg space-y-1.5">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Tính chất đặc trưng của chất
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {current.propertyNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
