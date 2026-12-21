import { useState } from 'react';
import { Atom } from 'lucide-react';

export type ConceptDiagramId =
  | 'periodic-principles'
  | 'periodic-cell-anatomy'
  | 'period-group-grid'
  | 'element-zones-map'
  | 'atom-anatomy'
  | 'electron-shell-representation'
  | 'molecule-types'
  | 'bond-comparison'
  | 'valence-cross';

export interface SectionIllustration {
  imageUrl?: string;
  imageAlt?: string;
  caption: string;
  diagramId?: ConceptDiagramId;
}

function PeriodicPrinciplesDiagram() {
  return (
    <svg
      viewBox="0 0 420 265"
      className="w-full h-auto"
      role="img"
      aria-label="Sơ đồ 3 nguyên tắc sắp xếp bảng tuần hoàn: tăng dần điện tích hạt nhân Z, cùng số lớp electron xếp cùng hàng ngang chu kì, tính chất tương tự và cùng số electron ngoài cùng xếp cùng cột dọc nhóm"
    >
      <rect x="0" y="0" width="420" height="265" rx="10" className="fill-white dark:fill-slate-900" />
      <text x="16" y="23" className="fill-slate-900 dark:fill-white font-sans font-bold" fontSize="12">
        3 Nguyên tắc sắp xếp Bảng tuần hoàn các nguyên tố
      </text>

      {/* Principle 1 Bar */}
      <rect x="16" y="34" width="388" height="44" rx="8" className="fill-sky-50 dark:fill-sky-950/45 stroke-sky-200 dark:stroke-sky-800" strokeWidth="1.2" />
      <text x="26" y="51" className="fill-sky-800 dark:fill-sky-300 font-sans font-bold" fontSize="10.8">
        Nguyên tắc 1 · Tăng dần điện tích hạt nhân (số proton Z)
      </text>
      <text x="26" y="68" className="fill-slate-700 dark:fill-slate-300 font-mono font-semibold" fontSize="9.8">
        H (Z=1) → He (2) → Li (3) → ... → O (8) → ... → Og (118)
      </text>

      {/* Principle 2 Bar (Horizontal Row = Period) */}
      <rect x="16" y="88" width="388" height="76" rx="8" className="fill-emerald-50/75 dark:fill-emerald-950/35 stroke-emerald-200 dark:stroke-emerald-800" strokeWidth="1.2" />
      <text x="26" y="105" className="fill-emerald-800 dark:fill-emerald-300 font-sans font-bold" fontSize="10.5">
        Nguyên tắc 2 · Cùng số lớp e → Xếp cùng HÀNG NGANG (Chu kì)
      </text>
      <g transform="translate(26, 114)">
        {[
          { x: 0, z: '3', sym: 'Li', shells: '2 lớp (2,1)' },
          { x: 94, z: '6', sym: 'C', shells: '2 lớp (2,4)' },
          { x: 188, z: '8', sym: 'O', shells: '2 lớp (2,6)' },
          { x: 282, z: '10', sym: 'Ne', shells: '2 lớp (2,8)' },
        ].map((el) => (
          <g key={el.sym} transform={`translate(${el.x}, 0)`}>
            <rect width="84" height="40" rx="6" className="fill-white dark:fill-slate-900 stroke-emerald-300 dark:stroke-emerald-700" strokeWidth="1.2" />
            <text x="8" y="14" className="fill-slate-500 dark:fill-slate-400 font-mono" fontSize="9">
              Z={el.z}
            </text>
            <text x="58" y="16" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono font-bold" fontSize="12.5">
              {el.sym}
            </text>
            <text x="42" y="32" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono font-semibold" fontSize="9.2">
              {el.shells}
            </text>
          </g>
        ))}
      </g>

      {/* Principle 3 Bar (Vertical Column = Group) */}
      <rect x="16" y="174" width="388" height="79" rx="8" className="fill-amber-50/80 dark:fill-amber-950/35 stroke-amber-200 dark:stroke-amber-800" strokeWidth="1.2" />
      <text x="26" y="191" className="fill-amber-900 dark:fill-amber-300 font-sans font-bold" fontSize="10.5">
        Nguyên tắc 3 · Tính chất tương tự (cùng e cuối) → CỘT DỌC (Nhóm)
      </text>
      <g transform="translate(26, 200)">
        {[
          { x: 0, label: 'CK 2', sym: 'Li', shells: '2, 1' },
          { x: 95, label: 'CK 3', sym: 'Na', shells: '2, 8, 1' },
          { x: 190, label: 'CK 4', sym: 'K', shells: '2, 8, 8, 1' },
        ].map((el) => (
          <g key={el.sym} transform={`translate(${el.x}, 0)`}>
            <rect width="86" height="42" rx="6" className="fill-white dark:fill-slate-900 stroke-amber-300 dark:stroke-amber-700" strokeWidth="1.2" />
            <text x="43" y="16" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono font-bold" fontSize="11">
              {el.sym} ({el.label})
            </text>
            <text x="43" y="33" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 font-mono font-semibold" fontSize="9.5">
              {el.shells}
            </text>
          </g>
        ))}
        <rect x="285" y="0" width="83" height="42" rx="6" className="fill-amber-500/15 dark:fill-amber-500/20 stroke-amber-400 dark:stroke-amber-600" strokeWidth="1.2" />
        <text x="326.5" y="17" textAnchor="middle" className="fill-amber-950 dark:fill-amber-200 font-sans font-bold" fontSize="10.5">
          Nhóm IA
        </text>
        <text x="326.5" y="33" textAnchor="middle" className="fill-amber-900 dark:fill-amber-300 font-sans" fontSize="9.2">
          Đều có 1e cuối
        </text>
      </g>
    </svg>
  );
}

function PeriodicCellAnatomyDiagram() {
  return (
    <svg
      viewBox="0 0 420 215"
      className="w-full h-auto"
      role="img"
      aria-label="Sơ đồ cấu tạo một ô nguyên tố trong bảng tuần hoàn với ví dụ Sodium Na"
    >
      <rect x="0" y="0" width="420" height="215" rx="10" className="fill-white dark:fill-slate-900" />
      {/* Enlarged Element Tile */}
      <rect
        x="18"
        y="24"
        width="148"
        height="166"
        rx="12"
        className="fill-amber-50 dark:fill-amber-950/50 stroke-amber-400 dark:stroke-amber-700"
        strokeWidth="2"
      />
      {/* Z */}
      <text x="34" y="54" className="fill-sky-700 dark:fill-sky-400 font-mono font-bold" fontSize="20">
        11
      </text>
      {/* Symbol */}
      <text x="92" y="114" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono font-bold" fontSize="48">
        Na
      </text>
      {/* Name */}
      <text x="92" y="146" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 font-sans font-semibold" fontSize="16">
        Sodium
      </text>
      {/* Atomic mass */}
      <text x="92" y="174" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 font-mono font-bold" fontSize="16">
        23
      </text>

      {/* Leader lines + Clear Vietnamese Labels */}
      {/* 1. Z */}
      <line x1="64" y1="47" x2="188" y2="47" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.5" strokeDasharray="3 2" />
      <circle cx="64" cy="47" r="3.5" className="fill-sky-600 dark:fill-sky-400" />
      <text x="196" y="43" className="fill-slate-900 dark:fill-white font-sans font-bold" fontSize="12">
        1. Số hiệu nguyên tử (Z = 11)
      </text>
      <text x="196" y="59" className="fill-slate-600 dark:fill-slate-400 font-sans" fontSize="10.5">
        Cho biết số proton = số electron = 11
      </text>

      {/* 2. Symbol */}
      <line x1="138" y1="98" x2="188" y2="98" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.5" strokeDasharray="3 2" />
      <circle cx="138" cy="98" r="3.5" className="fill-slate-700 dark:fill-slate-300" />
      <text x="196" y="95" className="fill-slate-900 dark:fill-white font-sans font-bold" fontSize="12">
        2. Kí hiệu hóa học (Na)
      </text>
      <text x="196" y="110" className="fill-slate-600 dark:fill-slate-400 font-sans" fontSize="10.5">
        Chữ cái đầu viết hoa, chữ sau viết thường
      </text>

      {/* 3. Name */}
      <line x1="132" y1="141" x2="188" y2="141" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.5" strokeDasharray="3 2" />
      <circle cx="132" cy="141" r="3.5" className="fill-amber-600 dark:fill-amber-400" />
      <text x="196" y="145" className="fill-slate-900 dark:fill-white font-sans font-bold" fontSize="12">
        3. Tên nguyên tố (IUPAC)
      </text>

      {/* 4. Mass */}
      <line x1="112" y1="170" x2="188" y2="170" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.5" strokeDasharray="3 2" />
      <circle cx="112" cy="170" r="3.5" className="fill-emerald-600 dark:fill-emerald-400" />
      <text x="196" y="174" className="fill-slate-900 dark:fill-white font-sans font-bold" fontSize="12">
        4. Khối lượng nguyên tử (23 amu)
      </text>
    </svg>
  );
}

function PeriodGroupGridDiagram() {
  return (
    <svg
      viewBox="0 0 420 215"
      className="w-full h-auto"
      role="img"
      aria-label="Sơ đồ minh họa Chu kì theo hàng ngang và Nhóm theo cột dọc"
    >
      <rect x="0" y="0" width="420" height="215" rx="10" className="fill-white dark:fill-slate-900" />

      {/* Top horizontal arrow for Period */}
      <text x="20" y="24" className="fill-sky-700 dark:fill-sky-400 font-sans font-bold" fontSize="11.5">
        CHU KÌ (Hàng ngang) = Số lớp electron giống nhau
      </text>
      <line x1="20" y1="33" x2="392" y2="33" className="stroke-sky-500" strokeWidth="1.8" />
      <polygon points="392,29 400,33 392,37" className="fill-sky-500" />

      {/* Column highlight for Group IA */}
      <rect x="20" y="45" width="96" height="154" rx="8" className="fill-amber-50/90 dark:fill-amber-950/40 stroke-amber-400 dark:stroke-amber-700" strokeWidth="1.5" />
      <text x="68" y="62" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 font-mono font-bold" fontSize="11">
        Nhóm IA (1e cuối)
      </text>

      {/* Row 1: Period 2 (Li, Be, C, O) */}
      <text x="128" y="62" className="fill-slate-500 dark:fill-slate-400 font-sans font-semibold" fontSize="10.5">
        Chu kì 2 → đều có 2 lớp electron
      </text>
      {[
        { x: 28, sym: 'Li', shells: '2, 1', highlight: true },
        { x: 128, sym: 'Be', shells: '2, 2', highlight: false },
        { x: 218, sym: 'C', shells: '2, 4', highlight: false },
        { x: 308, sym: 'O', shells: '2, 6', highlight: false },
      ].map((item) => (
        <g key={item.sym} transform={`translate(${item.x}, 70)`}>
          <rect
            width="80"
            height="44"
            rx="6"
            className={
              item.highlight
                ? 'fill-white dark:fill-slate-900 stroke-amber-500'
                : 'fill-sky-50/70 dark:fill-sky-950/40 stroke-sky-300 dark:stroke-sky-800'
            }
            strokeWidth="1.4"
          />
          <text x="40" y="20" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono font-bold" fontSize="14">
            {item.sym}
          </text>
          <text x="40" y="36" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-mono" fontSize="10.5">
            ({item.shells})
          </text>
        </g>
      ))}

      {/* Row 2: Period 3 (Na, Mg, Si, S) */}
      <text x="128" y="136" className="fill-slate-500 dark:fill-slate-400 font-sans font-semibold" fontSize="10.5">
        Chu kì 3 → đều có 3 lớp electron
      </text>
      {[
        { x: 28, sym: 'Na', shells: '2, 8, 1', highlight: true },
        { x: 128, sym: 'Mg', shells: '2, 8, 2', highlight: false },
        { x: 218, sym: 'Si', shells: '2, 8, 4', highlight: false },
        { x: 308, sym: 'S', shells: '2, 8, 6', highlight: false },
      ].map((item) => (
        <g key={item.sym} transform={`translate(${item.x}, 144)`}>
          <rect
            width="80"
            height="44"
            rx="6"
            className={
              item.highlight
                ? 'fill-white dark:fill-slate-900 stroke-amber-500'
                : 'fill-sky-50/70 dark:fill-sky-950/40 stroke-sky-300 dark:stroke-sky-800'
            }
            strokeWidth="1.4"
          />
          <text x="40" y="20" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono font-bold" fontSize="14">
            {item.sym}
          </text>
          <text x="40" y="36" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-mono" fontSize="10.5">
            ({item.shells})
          </text>
        </g>
      ))}
    </svg>
  );
}

function ElementZonesMapDiagram() {
  return (
    <svg
      viewBox="0 0 420 218"
      className="w-full h-auto"
      role="img"
      aria-label="Sơ đồ phân vùng Kim loại, Á kim, Phi kim và Khí hiếm trên bảng tuần hoàn"
    >
      <rect x="0" y="0" width="420" height="218" rx="10" className="fill-white dark:fill-slate-900" />
      <text x="20" y="22" className="fill-slate-800 dark:fill-slate-100 font-sans font-bold" fontSize="11.5">
        Bản đồ 4 vùng chính trong Bảng tuần hoàn 118 nguyên tố
      </text>

      {/* Clean horizontal legend row above the map (zero overlap) */}
      <g transform="translate(20, 32)" fontSize="9.8" className="font-sans">
        <rect x="0" y="0" width="9" height="9" rx="2" className="fill-amber-400" />
        <text x="13" y="8.5" className="fill-slate-700 dark:fill-slate-300">Kim loại (&gt;80%)</text>

        <rect x="104" y="0" width="9" height="9" rx="2" className="fill-emerald-500" />
        <text x="117" y="8.5" className="fill-slate-700 dark:fill-slate-300">Á kim</text>

        <rect x="164" y="0" width="9" height="9" rx="2" className="fill-sky-500" />
        <text x="177" y="8.5" className="fill-slate-700 dark:fill-slate-300">Phi kim (+ H)</text>

        <rect x="262" y="0" width="9" height="9" rx="2" className="fill-violet-500" />
        <text x="275" y="8.5" className="fill-slate-700 dark:fill-slate-300">Khí hiếm (VIIIA)</text>
      </g>

      {/* Miniature Periodic Table Shape shifted cleanly below legend */}
      <g transform="translate(0, 16)">
        {/* H (Phi kim top-left) */}
        <rect x="24" y="40" width="22" height="18" rx="3" className="fill-sky-500" />
        <text x="35" y="53" textAnchor="middle" fill="#fff" className="font-mono font-bold" fontSize="10">H</text>

        {/* Main Metals block */}
        <path
          d="M24 60 H68 V96 H266 V152 H24 Z"
          className="fill-amber-400/90 dark:fill-amber-500/80"
        />
        <text x="142" y="128" textAnchor="middle" className="fill-amber-950 font-sans font-bold" fontSize="12">
          KIM LOẠI (&gt; 80%)
        </text>

        {/* Metalloids staircase */}
        <path
          d="M268 60 H290 V78 H308 V96 H326 V114 H344 V132 H308 V114 H290 V96 H268 Z"
          className="fill-emerald-500"
        />

        {/* Nonmetals upper-right */}
        <path
          d="M292 60 H374 V132 H346 V112 H328 V94 H310 V76 H292 Z"
          className="fill-sky-500"
        />

        {/* Noble gases rightmost column */}
        <rect x="376" y="40" width="22" height="112" rx="3" className="fill-violet-500" />

        {/* Lanthanide & Actinide bottom strips */}
        <rect x="86" y="160" width="260" height="14" rx="3" className="fill-teal-500/90" />
        <text x="216" y="170" textAnchor="middle" fill="#fff" className="font-sans font-semibold" fontSize="8.5">
          Họ Lantan (57–71) — Kim loại đất hiếm
        </text>
        <rect x="86" y="178" width="260" height="14" rx="3" className="fill-cyan-600/90" />
        <text x="216" y="188" textAnchor="middle" fill="#fff" className="font-sans font-semibold" fontSize="8.5">
          Họ Actini (89–103) — Kim loại phóng xạ
        </text>
      </g>
    </svg>
  );
}

function AtomAnatomyDiagram() {
  return (
    <svg
      viewBox="0 0 420 190"
      className="w-full h-auto"
      role="img"
      aria-label="Sơ đồ cấu tạo hạt nhân và vỏ electron nguyên tử Carbon"
    >
      <rect x="0" y="0" width="420" height="190" rx="10" className="fill-white dark:fill-slate-900" />
      <circle cx="115" cy="95" r="72" fill="none" className="stroke-sky-400" strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="115" cy="95" r="44" fill="none" className="stroke-sky-500" strokeWidth="1.6" />
      {/* Nucleus */}
      <circle cx="115" cy="95" r="20" className="fill-rose-500/20 stroke-rose-500" strokeWidth="2" />
      <text x="115" y="99" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 font-mono font-bold" fontSize="12">
        +6
      </text>
      {/* Electrons */}
      {[
        [115, 51],
        [115, 139],
        [43, 95],
        [187, 95],
        [115, 23],
        [115, 167],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="5" className="fill-sky-600 dark:fill-sky-400" />
      ))}

      {/* Annotations */}
      <text x="200" y="46" className="fill-slate-900 dark:fill-white font-sans font-bold" fontSize="11">
        Hạt nhân (+): Proton (p) &amp; Neutron (n)
      </text>
      <text x="200" y="63" className="fill-slate-600 dark:fill-slate-400 font-sans" fontSize="10.2">
        Tập trung hầu hết khối lượng nguyên tử
      </text>

      <text x="200" y="102" className="fill-slate-900 dark:fill-white font-sans font-bold" fontSize="11">
        Vỏ nguyên tử (-): Các lớp Electron (e)
      </text>
      <text x="200" y="119" className="fill-slate-600 dark:fill-slate-400 font-sans" fontSize="10.2">
        Lớp K tối đa 2e · Lớp L tối đa 8e
      </text>

      <rect x="200" y="138" width="208" height="32" rx="6" className="fill-sky-50 dark:fill-sky-950/50 stroke-sky-200 dark:stroke-sky-800" />
      <text x="304" y="158" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 font-mono font-bold" fontSize="10.5">
        Trung hòa điện: Số p = Số e
      </text>
    </svg>
  );
}

function MiniBohrExample({
  cx,
  cy,
  z,
  symbol,
  shells,
}: {
  cx: number;
  cy: number;
  z: number;
  symbol: string;
  shells: number[];
}) {
  const radii = [20, 32, 44];
  return (
    <g>
      {shells.map((count, sIdx) => {
        const r = radii[sIdx];
        const isOuter = sIdx === shells.length - 1;
        return (
          <g key={sIdx}>
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              className={isOuter ? 'stroke-sky-500' : 'stroke-slate-300 dark:stroke-slate-600'}
              strokeWidth="1.2"
              strokeDasharray={isOuter ? undefined : '3 2'}
            />
            {Array.from({ length: count }).map((_, eIdx) => {
              const angle = (2 * Math.PI * eIdx) / count - Math.PI / 2;
              const ex = cx + r * Math.cos(angle);
              const ey = cy + r * Math.sin(angle);
              return (
                <circle
                  key={eIdx}
                  cx={ex}
                  cy={ey}
                  r={isOuter ? 3.2 : 2.6}
                  className={isOuter ? 'fill-sky-600 dark:fill-sky-400' : 'fill-slate-500 dark:fill-slate-400'}
                />
              );
            })}
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="11" className="fill-slate-900 dark:fill-slate-700 stroke-sky-400" strokeWidth="1.4" />
      <text x={cx} y={cy + 3.5} textAnchor="middle" fill="#ffffff" className="font-mono font-bold" fontSize="8.5">
        +{z}
      </text>
      <text x={cx} y={cy + 62} textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono font-bold" fontSize="11">
        {symbol} (Z={z})
      </text>
      <text x={cx} y={cy + 76} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 font-mono font-semibold" fontSize="10">
        ({shells.join(', ')})
      </text>
    </g>
  );
}

function ElectronShellRepresentationDiagram() {
  return (
    <svg
      viewBox="0 0 420 260"
      className="w-full h-auto"
      role="img"
      aria-label="Sơ đồ cách biểu diễn nguyên tử theo các lớp electron K, L, M với ví dụ Oxygen, Sodium và Chlorine"
    >
      <rect x="0" y="0" width="420" height="260" rx="10" className="fill-white dark:fill-slate-900" />
      <text x="16" y="22" className="fill-slate-900 dark:fill-white font-sans font-bold" fontSize="11.8">
        Quy tắc điền lớp electron (từ trong ra ngoài · 20 nguyên tố đầu)
      </text>

      {/* Top capacity strip */}
      <g transform="translate(16, 32)">
        {[
          { x: 0, title: 'Lớp 1 (K)', cap: 'Tối đa 2e', bg: 'fill-sky-50 dark:fill-sky-950/45 stroke-sky-200 dark:stroke-sky-800', txt: 'fill-sky-800 dark:fill-sky-300' },
          { x: 99, title: 'Lớp 2 (L)', cap: 'Tối đa 8e', bg: 'fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-200 dark:stroke-emerald-800', txt: 'fill-emerald-800 dark:fill-emerald-300' },
          { x: 198, title: 'Lớp 3 (M)', cap: 'Tối đa 8e*', bg: 'fill-amber-50 dark:fill-amber-950/40 stroke-amber-200 dark:stroke-amber-800', txt: 'fill-amber-800 dark:fill-amber-300' },
          { x: 297, title: 'Lớp 4 (N)', cap: '1–2e (K, Ca)', bg: 'fill-violet-50 dark:fill-violet-950/40 stroke-violet-200 dark:stroke-violet-800', txt: 'fill-violet-800 dark:fill-violet-300' },
        ].map((item) => (
          <g key={item.title} transform={`translate(${item.x}, 0)`}>
            <rect width="91" height="40" rx="7" className={item.bg} strokeWidth="1.2" />
            <text x="45.5" y="16" textAnchor="middle" className="fill-slate-900 dark:fill-white font-sans font-bold" fontSize="10.2">
              {item.title}
            </text>
            <text x="45.5" y="32" textAnchor="middle" className={`${item.txt} font-mono font-semibold`} fontSize="9.5">
              {item.cap}
            </text>
          </g>
        ))}
      </g>

      {/* Divider label */}
      <text x="16" y="92" className="fill-slate-600 dark:fill-slate-400 font-sans font-semibold" fontSize="10.5">
        Ví dụ biểu diễn sơ đồ nguyên tử bằng các vòng tròn đồng tâm:
      </text>

      {/* 3 Mini Bohr Drawings */}
      <MiniBohrExample cx={76} cy={156} z={8} symbol="O" shells={[2, 6]} />
      <MiniBohrExample cx={210} cy={156} z={11} symbol="Na" shells={[2, 8, 1]} />
      <MiniBohrExample cx={344} cy={156} z={17} symbol="Cl" shells={[2, 8, 7]} />

      {/* Bottom note */}
      <text x="210" y="250" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 font-sans" fontSize="9.5">
        Tâm ghi điện tích hạt nhân (+Z) · Vòng xanh ngoài cùng là lớp electron ngoài cùng
      </text>
    </svg>
  );
}

function MoleculeTypesDiagram() {
  return (
    <svg
      viewBox="0 0 420 175"
      className="w-full h-auto"
      role="img"
      aria-label="So sánh Đơn chất và Hợp chất"
    >
      <rect x="0" y="0" width="420" height="175" rx="10" className="fill-white dark:fill-slate-900" />
      {/* Left: Đơn chất */}
      <rect x="14" y="16" width="188" height="143" rx="8" className="fill-sky-50/70 dark:fill-sky-950/35 stroke-sky-200 dark:stroke-sky-800" />
      <text x="108" y="38" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 font-sans font-bold" fontSize="12.5">
        ĐƠN CHẤT (1 nguyên tố)
      </text>
      <circle cx="84" cy="84" r="18" className="fill-rose-500" />
      <circle cx="132" cy="84" r="18" className="fill-rose-500" />
      <line x1="102" y1="80" x2="114" y2="80" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="3" />
      <line x1="102" y1="88" x2="114" y2="88" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="3" />
      <text x="84" y="88" textAnchor="middle" fill="#fff" className="font-mono font-bold" fontSize="12">O</text>
      <text x="132" y="88" textAnchor="middle" fill="#fff" className="font-mono font-bold" fontSize="12">O</text>
      <text x="108" y="126" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 font-mono font-bold" fontSize="12">
        O₂ (Khí Oxygen)
      </text>
      <text x="108" y="144" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-sans" fontSize="10">
        Chỉ gồm 1 loại nguyên tử O
      </text>

      {/* Right: Hợp chất */}
      <rect x="218" y="16" width="188" height="143" rx="8" className="fill-emerald-50/70 dark:fill-emerald-950/35 stroke-emerald-200 dark:stroke-emerald-800" />
      <text x="312" y="38" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 font-sans font-bold" fontSize="12.5">
        HỢP CHẤT (≥ 2 nguyên tố)
      </text>
      <line x1="292" y1="86" x2="312" y2="74" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="3" />
      <line x1="332" y1="86" x2="312" y2="74" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="3" />
      <circle cx="312" cy="72" r="17" className="fill-rose-500" />
      <circle cx="282" cy="96" r="13" className="fill-sky-600" />
      <circle cx="342" cy="96" r="13" className="fill-sky-600" />
      <text x="312" y="76" textAnchor="middle" fill="#fff" className="font-mono font-bold" fontSize="12">O</text>
      <text x="282" y="100" textAnchor="middle" fill="#fff" className="font-mono font-bold" fontSize="10">H</text>
      <text x="342" y="100" textAnchor="middle" fill="#fff" className="font-mono font-bold" fontSize="10">H</text>
      <text x="312" y="128" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 font-mono font-bold" fontSize="12">
        H₂O (Nước)
      </text>
      <text x="312" y="144" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-sans" fontSize="10">
        Gồm 2 nguyên tố H và O
      </text>
    </svg>
  );
}

function BondComparisonDiagram() {
  return (
    <svg
      viewBox="0 0 420 175"
      className="w-full h-auto"
      role="img"
      aria-label="So sánh Liên kết Ion và Liên kết Cộng hóa trị"
    >
      <rect x="0" y="0" width="420" height="175" rx="10" className="fill-white dark:fill-slate-900" />
      {/* Ion */}
      <rect x="14" y="16" width="188" height="143" rx="8" className="fill-amber-50/70 dark:fill-amber-950/35 stroke-amber-200 dark:stroke-amber-800" />
      <text x="108" y="38" textAnchor="middle" className="fill-amber-900 dark:fill-amber-300 font-sans font-bold" fontSize="12">
        LIÊN KẾT ION (Cho – Nhận e)
      </text>
      <circle cx="64" cy="88" r="20" className="fill-amber-500" />
      <text x="64" y="92" textAnchor="middle" fill="#fff" className="font-mono font-bold" fontSize="12">Na⁺</text>
      <path d="M88 76 Q108 62 128 76" fill="none" className="stroke-amber-700 dark:stroke-amber-300" strokeWidth="1.8" />
      <text x="108" y="64" textAnchor="middle" className="fill-amber-800 dark:fill-amber-200 font-mono font-bold" fontSize="10">
        nhường 1e →
      </text>
      <circle cx="152" cy="88" r="20" className="fill-emerald-600" />
      <text x="152" y="92" textAnchor="middle" fill="#fff" className="font-mono font-bold" fontSize="12">Cl⁻</text>
      <text x="108" y="136" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 font-sans" fontSize="10.5">
        Kim loại + Phi kim (NaCl, MgO)
      </text>

      {/* Covalent */}
      <rect x="218" y="16" width="188" height="143" rx="8" className="fill-sky-50/70 dark:fill-sky-950/35 stroke-sky-200 dark:stroke-sky-800" />
      <text x="312" y="38" textAnchor="middle" className="fill-sky-900 dark:fill-sky-300 font-sans font-bold" fontSize="12">
        CỘNG HÓA TRỊ (Dùng chung e)
      </text>
      <circle cx="286" cy="88" r="24" className="fill-sky-500/20 stroke-sky-600" strokeWidth="2" />
      <circle cx="338" cy="88" r="24" className="fill-sky-500/20 stroke-sky-600" strokeWidth="2" />
      <text x="276" y="92" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono font-bold" fontSize="12">H</text>
      <text x="348" y="92" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono font-bold" fontSize="12">Cl</text>
      <circle cx="312" cy="83" r="3.2" className="fill-sky-600 dark:fill-sky-300" />
      <circle cx="312" cy="93" r="3.2" className="fill-sky-600 dark:fill-sky-300" />
      <text x="312" y="136" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 font-sans" fontSize="10.5">
        Phi kim + Phi kim (H₂O, CO₂, HCl)
      </text>
    </svg>
  );
}

function ValenceCrossDiagram() {
  return (
    <svg
      viewBox="0 0 420 175"
      className="w-full h-auto"
      role="img"
      aria-label="Sơ đồ lập công thức hóa học Al2O3 theo quy tắc hóa trị"
    >
      <rect x="0" y="0" width="420" height="175" rx="10" className="fill-white dark:fill-slate-900" />
      <text x="20" y="26" className="fill-slate-900 dark:fill-white font-sans font-bold" fontSize="12">
        Quy tắc hóa trị: a × x = b × y (Ví dụ lập CTHH của Al và O)
      </text>

      {/* Step 1 */}
      <text x="56" y="64" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono font-bold" fontSize="14">III</text>
      <text x="56" y="96" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono font-bold" fontSize="24">Al</text>

      <text x="136" y="64" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 font-mono font-bold" fontSize="14">II</text>
      <text x="136" y="96" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono font-bold" fontSize="24">O</text>

      {/* Cross arrows */}
      <line x1="68" y1="70" x2="124" y2="114" className="stroke-amber-500" strokeWidth="2" />
      <line x1="124" y1="70" x2="68" y2="114" className="stroke-sky-500" strokeWidth="2" />

      <text x="56" y="132" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 font-mono font-bold" fontSize="14">x = 2</text>
      <text x="136" y="132" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono font-bold" fontSize="14">y = 3</text>

      {/* Arrow to final formula */}
      <line x1="184" y1="92" x2="226" y2="92" className="stroke-slate-400" strokeWidth="2" />
      <polygon points="226,87 235,92 226,97" className="fill-slate-400" />

      {/* Result box */}
      <rect x="248" y="54" width="150" height="84" rx="10" className="fill-sky-50 dark:fill-sky-950/50 stroke-sky-300 dark:stroke-sky-700" strokeWidth="1.6" />
      <text x="323" y="96" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 font-mono font-bold" fontSize="28">
        Al₂O₃
      </text>
      <text x="323" y="122" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono" fontSize="11">
        Kiểm tra: III × 2 = II × 3 (= 6)
      </text>
    </svg>
  );
}

function renderDiagram(diagramId: ConceptDiagramId) {
  switch (diagramId) {
    case 'periodic-principles':
      return <PeriodicPrinciplesDiagram />;
    case 'periodic-cell-anatomy':
      return <PeriodicCellAnatomyDiagram />;
    case 'period-group-grid':
      return <PeriodGroupGridDiagram />;
    case 'element-zones-map':
      return <ElementZonesMapDiagram />;
    case 'atom-anatomy':
      return <AtomAnatomyDiagram />;
    case 'electron-shell-representation':
      return <ElectronShellRepresentationDiagram />;
    case 'molecule-types':
      return <MoleculeTypesDiagram />;
    case 'bond-comparison':
      return <BondComparisonDiagram />;
    case 'valence-cross':
      return <ValenceCrossDiagram />;
  }
}

export function ConceptVisualFigure({
  illustration,
}: {
  illustration: SectionIllustration;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <figure className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col">
      {illustration.imageUrl && !imgError ? (
        <div className="relative aspect-[16/9] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <img
            src={illustration.imageUrl}
            alt={illustration.imageAlt ?? illustration.caption}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        </div>
      ) : illustration.imageUrl && imgError ? (
        <div className="aspect-[16/9] w-full bg-gradient-to-br from-slate-100 to-sky-50 dark:from-slate-800 dark:to-slate-900 flex flex-col items-center justify-center p-4 text-center text-slate-500 dark:text-slate-400">
          <Atom className="w-8 h-8 mb-2 opacity-70" aria-hidden="true" />
          <span className="text-xs font-medium">{illustration.imageAlt ?? illustration.caption}</span>
        </div>
      ) : null}

      {illustration.diagramId && (
        <div
          className={`p-2.5 bg-slate-50/70 dark:bg-slate-950/60 ${
            illustration.imageUrl ? 'border-t border-slate-200 dark:border-slate-800' : ''
          }`}
        >
          {renderDiagram(illustration.diagramId)}
        </div>
      )}

      <figcaption className="px-3.5 py-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
        {illustration.caption}
      </figcaption>
    </figure>
  );
}
