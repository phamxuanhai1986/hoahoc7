export interface FormulaPart {
  symbol: string;
  subscript: number;
  isGroup?: boolean;
}

export interface ValenceFormulaResult {
  x: number;
  y: number;
  plainFormula: string;
  unicodeFormula: string;
  parts: FormulaPart[];
  ratioText: string;
  ruleEquation: string;
}

export interface MoleculeComponent {
  symbol: string;
  name: string;
  atomicMass: number;
  count: number;
}

export interface PercentCompositionItem {
  symbol: string;
  name: string;
  massContribution: number;
  percentage: number;
}

export interface MatchingCard {
  id: string;
  pairId: string;
  kind: 'symbol' | 'detail';
  label: string;
  sublabel?: string;
}

const SUBSCRIPT_MAP: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
};

const REVERSE_SUBSCRIPT_MAP: Record<string, string> = Object.fromEntries(
  Object.entries(SUBSCRIPT_MAP).map(([digit, sub]) => [sub, digit])
);

const ROMAN_VALENCES: Record<number, string> = {
  1: 'I',
  2: 'II',
  3: 'III',
  4: 'IV',
  5: 'V',
  6: 'VI',
  7: 'VII',
};

export function toRomanValence(valence: number): string {
  return ROMAN_VALENCES[valence] ?? String(valence);
}

export interface SubshellPart {
  shell: number;
  subshell: 's' | 'p';
  count: number;
}

const SUPERSCRIPT_MAP: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
};

const SUBSHELL_ORDER: ReadonlyArray<{ shell: number; subshell: 's' | 'p'; cap: number }> = [
  { shell: 1, subshell: 's', cap: 2 },
  { shell: 2, subshell: 's', cap: 2 },
  { shell: 2, subshell: 'p', cap: 6 },
  { shell: 3, subshell: 's', cap: 2 },
  { shell: 3, subshell: 'p', cap: 6 },
  { shell: 4, subshell: 's', cap: 2 },
];

/**
 * Calculates Bohr electron shell distribution [K, L, M, N] for Z = 1..20
 * following Grade 7 KHTN curriculum (2, 8, 8, 2 filling order for first 20 elements).
 */
export function getElectronShells(atomicNumber: number): number[] {
  const z = Math.max(1, Math.min(20, Math.round(atomicNumber)));
  const capacities = [2, 8, 8, 2];
  const shells: number[] = [];
  let remaining = z;

  for (const cap of capacities) {
    if (remaining <= 0) break;
    const count = Math.min(remaining, cap);
    shells.push(count);
    remaining -= count;
  }

  return shells;
}

/**
 * Calculates subshell electron configuration (1s, 2s, 2p, 3s, 3p, 4s) for Z = 1..20.
 */
export function getElectronConfigurationParts(atomicNumber: number): SubshellPart[] {
  const z = Math.max(1, Math.min(20, Math.round(atomicNumber)));
  const parts: SubshellPart[] = [];
  let remaining = z;

  for (const item of SUBSHELL_ORDER) {
    if (remaining <= 0) break;
    const count = Math.min(remaining, item.cap);
    parts.push({ shell: item.shell, subshell: item.subshell, count });
    remaining -= count;
  }

  return parts;
}

/**
 * Formats subshell electron configuration using Unicode superscripts, e.g. "1s² 2s² 2p⁴".
 */
export function formatElectronConfiguration(atomicNumber: number): string {
  return getElectronConfigurationParts(atomicNumber)
    .map((part) => {
      const sup = String(part.count)
        .split('')
        .map((ch) => SUPERSCRIPT_MAP[ch] ?? ch)
        .join('');
      return `${part.shell}${part.subshell}${sup}`;
    })
    .join(' ');
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

/**
 * Converts digits inside a chemical formula to Unicode subscripts (e.g. "Al2(SO4)3" -> "Al₂(SO₄)₃").
 */
export function formatSubscriptFormula(plain: string): string {
  return plain.replace(/([A-Za-z)])(\d+)/g, (_, prefix: string, digits: string) => {
    const converted = digits
      .split('')
      .map((d) => SUBSCRIPT_MAP[d] ?? d)
      .join('');
    return `${prefix}${converted}`;
  });
}

/**
 * Applies the Grade 7 valence rule (a * x = b * y) to build the chemical formula A_x B_y.
 */
export function buildFormulaFromValence(
  symA: string,
  valA: number,
  symB: string,
  valB: number,
  isGroupB = false
): ValenceFormulaResult {
  const safeValA = Math.max(1, Math.round(valA));
  const safeValB = Math.max(1, Math.round(valB));
  const divisor = gcd(safeValA, safeValB);
  const x = safeValB / divisor;
  const y = safeValA / divisor;

  const partAPlain = x > 1 ? `${symA}${x}` : symA;
  const partBPlain =
    y > 1 ? (isGroupB ? `(${symB})${y}` : `${symB}${y}`) : symB;

  const plainFormula = `${partAPlain}${partBPlain}`;
  const unicodeFormula = formatSubscriptFormula(plainFormula);

  return {
    x,
    y,
    plainFormula,
    unicodeFormula,
    parts: [
      { symbol: symA, subscript: x, isGroup: false },
      { symbol: symB, subscript: y, isGroup: isGroupB },
    ],
    ratioText: `x / y = ${safeValB} / ${safeValA} = ${x} / ${y}`,
    ruleEquation: `${toRomanValence(safeValA)} × ${x} = ${toRomanValence(safeValB)} × ${y} (= ${safeValA * x})`,
  };
}

export function calculateMolecularMass(
  components: Array<{ atomicMass: number; count: number }>
): number {
  const total = components.reduce(
    (sum, item) => sum + item.atomicMass * item.count,
    0
  );
  return Math.round(total * 100) / 100;
}

export function calculatePercentComposition(
  components: MoleculeComponent[]
): PercentCompositionItem[] {
  const totalMass = calculateMolecularMass(components);
  if (totalMass <= 0) return [];

  return components.map((item) => {
    const massContribution = Math.round(item.atomicMass * item.count * 100) / 100;
    const percentage = Math.round((massContribution / totalMass) * 10000) / 100;
    return {
      symbol: item.symbol,
      name: item.name,
      massContribution,
      percentage,
    };
  });
}

export function normalizeAnswer(raw: string): string {
  const replacedSubs = raw
    .split('')
    .map((ch) => REVERSE_SUBSCRIPT_MAP[ch] ?? ch)
    .join('');

  return replacedSubs
    .trim()
    .replace(/\s+/g, '')
    .replace(/,/g, '.')
    .replace(/amu$/i, '')
    .replace(/%$/, '')
    .toLowerCase();
}

export function checkExerciseInput(
  userInput: string,
  acceptedAnswers: string[],
  numericTolerance = 0.15
): boolean {
  const normalizedUser = normalizeAnswer(userInput);
  if (!normalizedUser) return false;

  for (const accepted of acceptedAnswers) {
    const normalizedAccepted = normalizeAnswer(accepted);
    if (normalizedUser === normalizedAccepted) {
      return true;
    }

    const userNum = Number(normalizedUser);
    const acceptedNum = Number(normalizedAccepted);
    if (
      !Number.isNaN(userNum) &&
      !Number.isNaN(acceptedNum) &&
      Math.abs(userNum - acceptedNum) <= numericTolerance
    ) {
      return true;
    }
  }

  return false;
}

export interface QuizScoreResult {
  pointsEarned: number;
  nextStreak: number;
  multiplier: number;
}

export function calculateQuizPoints(
  isCorrect: boolean,
  currentStreak: number,
  timeLeftSec: number
): QuizScoreResult {
  if (!isCorrect) {
    return {
      pointsEarned: 0,
      nextStreak: 0,
      multiplier: 1,
    };
  }

  const nextStreak = currentStreak + 1;
  const multiplier = nextStreak >= 5 ? 3 : nextStreak >= 3 ? 2 : 1;
  const speedBonus = Math.max(0, Math.min(50, Math.round(timeLeftSec * 2)));
  const pointsEarned = (100 + speedBonus) * multiplier;

  return {
    pointsEarned,
    nextStreak,
    multiplier,
  };
}

export function createMatchingDeck(
  elements: Array<{ symbol: string; name: string; atomicMass: number }>,
  pairCount = 6,
  rng: () => number = Math.random
): MatchingCard[] {
  const pool = [...elements];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const chosen = pool.slice(0, Math.min(pairCount, pool.length));
  const deck: MatchingCard[] = [];

  for (const el of chosen) {
    deck.push({
      id: `sym-${el.symbol}`,
      pairId: el.symbol,
      kind: 'symbol',
      label: el.symbol,
      sublabel: 'Kí hiệu hóa học',
    });
    deck.push({
      id: `det-${el.symbol}`,
      pairId: el.symbol,
      kind: 'detail',
      label: el.name,
      sublabel: `${el.atomicMass} amu`,
    });
  }

  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  return deck;
}
