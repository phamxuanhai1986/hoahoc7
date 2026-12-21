import { useState } from 'react';
import { ArrowRight, CheckCircle2, Minus, Plus, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { FORMULA_CHALLENGES } from '../../data/quizGamesData';
import {
  buildFormulaFromValence,
  formatSubscriptFormula,
  toRomanValence,
} from '../../utils/chemistryEngine';

interface FormulaLabGameProps {
  bestScore: number;
  onFinishRound: (score: number, starsEarned: number) => void;
  onBack: () => void;
}

export function FormulaLabGame({
  bestScore,
  onFinishRound,
  onBack,
}: FormulaLabGameProps) {
  const [index, setIndex] = useState(0);
  const [subX, setSubX] = useState(1);
  const [subY, setSubY] = useState(1);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');
  const [finished, setFinished] = useState(false);

  const challenge = FORMULA_CHALLENGES[index];
  const expected = buildFormulaFromValence(
    challenge.elementA,
    challenge.valenceA,
    challenge.elementB,
    challenge.valenceB,
    challenge.isGroupB
  );

  const userPlainFormula = `${challenge.elementA}${subX > 1 ? subX : ''}${
    subY > 1
      ? challenge.isGroupB
        ? `(${challenge.elementB})${subY}`
        : `${challenge.elementB}${subY}`
      : challenge.elementB
  }`;
  const userUnicodeFormula = formatSubscriptFormula(userPlainFormula);

  const handleCheck = () => {
    if (status !== 'idle') return;
    const isCorrect = subX === expected.x && subY === expected.y;
    if (isCorrect) {
      setStatus('correct');
      setScore((s) => s + 150);
      setCorrectCount((c) => c + 1);
    } else {
      setStatus('incorrect');
    }
  };

  const handleNext = () => {
    if (index + 1 >= FORMULA_CHALLENGES.length) {
      const ratio = correctCount / FORMULA_CHALLENGES.length;
      const stars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : ratio > 0 ? 1 : 0;
      onFinishRound(score, stars);
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSubX(1);
    setSubY(1);
    setStatus('idle');
  };

  const handleRestart = () => {
    setIndex(0);
    setSubX(1);
    setSubY(1);
    setScore(0);
    setCorrectCount(0);
    setStatus('idle');
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto text-center space-y-6">
        <div className="w-14 h-14 rounded-2xl bg-brand-soft border border-brand-soft text-brand flex items-center justify-center mx-auto">
          <Trophy className="w-7 h-7" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Hoàn thành Xưởng Pha chế Công thức!
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Bạn đã lập đúng {correctCount}/{FORMULA_CHALLENGES.length} công thức hóa học theo quy tắc hóa trị.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-slate-50 dark:bg-slate-800/80 rounded-xl">
            <div className="text-xs text-slate-500 dark:text-slate-400">Điểm đạt được</div>
            <div className="text-2xl font-bold font-mono text-brand tabular-nums mt-1">
              {score}
            </div>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-800/80 rounded-xl">
            <div className="text-xs text-slate-500 dark:text-slate-400">Kỷ lục cao nhất</div>
            <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white tabular-nums mt-1">
              {Math.max(bestScore, score)}
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-3">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-brand rounded-xl"
          >
            <RotateCcw className="w-4 h-4" />
            Chơi lại
          </button>
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl"
          >
            Chọn trò chơi khác
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Trò chơi 03 · Lập công thức theo Quy tắc hóa trị (a × x = b × y)
          </p>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            Xưởng Pha chế Công thức
          </h2>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
        >
          ← Quay lại sảnh
        </button>
      </div>

      {/* Progress Row */}
      <div className="flex items-center justify-between text-sm tabular-nums">
        <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
          Thử thách {index + 1}/{FORMULA_CHALLENGES.length}
        </span>
        <span className="font-mono font-bold text-brand">{score} điểm</span>
      </div>

      {/* Prompt Card */}
      <div className="p-5 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-xl text-center space-y-3">
        <div className="text-sm text-slate-600 dark:text-slate-300">
          Hãy chọn chỉ số tối giản <strong>x</strong> và <strong>y</strong> để lập công thức của{' '}
          <strong className="text-slate-900 dark:text-white">{challenge.compoundName}</strong>:
        </div>

        <div className="flex items-center justify-center gap-6 py-2">
          <div className="px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl">
            <div className="text-xs text-slate-500 dark:text-slate-400">{challenge.nameA}</div>
            <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
              {challenge.elementA}{' '}
              <sup className="text-brand text-sm">({toRomanValence(challenge.valenceA)})</sup>
            </div>
          </div>
          <span className="text-xl font-bold text-slate-400">+</span>
          <div className="px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl">
            <div className="text-xs text-slate-500 dark:text-slate-400">{challenge.nameB}</div>
            <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
              {formatSubscriptFormula(challenge.elementB)}{' '}
              <sup className="text-emerald-600 dark:text-emerald-400 text-sm">
                ({toRomanValence(challenge.valenceB)})
              </sup>
            </div>
          </div>
        </div>

        {/* Live Assembled Formula */}
        <div className="pt-2">
          <div className="text-xs text-slate-500 dark:text-slate-400">Công thức bạn đang ghép</div>
          <div
            className="text-4xl font-bold font-mono text-brand mt-1"
            data-testid="formula-game-preview"
          >
            {userUnicodeFormula}
          </div>
        </div>
      </div>

      {/* Subscript Steppers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Chỉ số của {challenge.elementA}
            </div>
            <div className="text-base font-bold font-mono text-slate-900 dark:text-white">
              x = {subX}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={status !== 'idle' || subX <= 1}
              onClick={() => setSubX((v) => Math.max(1, v - 1))}
              aria-label={`Giảm chỉ số ${challenge.elementA}`}
              className="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={status !== 'idle' || subX >= 6}
              onClick={() => setSubX((v) => Math.min(6, v + 1))}
              aria-label={`Tăng chỉ số ${challenge.elementA}`}
              className="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-4 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Chỉ số của {formatSubscriptFormula(challenge.elementB)}
            </div>
            <div className="text-base font-bold font-mono text-slate-900 dark:text-white">
              y = {subY}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={status !== 'idle' || subY <= 1}
              onClick={() => setSubY((v) => Math.max(1, v - 1))}
              aria-label={`Giảm chỉ số ${challenge.elementB}`}
              className="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={status !== 'idle' || subY >= 6}
              onClick={() => setSubY((v) => Math.min(6, v + 1))}
              aria-label={`Tăng chỉ số ${challenge.elementB}`}
              className="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Check or Feedback */}
      {status === 'idle' ? (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleCheck}
            className="px-6 py-3 text-sm font-semibold text-white bg-brand rounded-xl transition-colors"
          >
            Kiểm tra công thức
          </button>
        </div>
      ) : (
        <div className="p-4 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2.5">
          {status === 'correct' ? (
            <div className="text-sm font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Chính xác! Công thức đúng là {expected.unicodeFormula} (+150 điểm)
            </div>
          ) : (
            <div className="text-sm font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2">
              <XCircle className="w-4 h-4" />
              Chưa khớp rồi! Công thức đúng là {expected.unicodeFormula}
            </div>
          )}
          <div className="text-sm text-slate-700 dark:text-slate-300 font-mono">
            Quy tắc hóa trị: {expected.ruleEquation} ({expected.ratioText})
          </div>
          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-brand rounded-lg"
            >
              {index + 1 >= FORMULA_CHALLENGES.length ? 'Xem kết quả' : 'Hợp chất tiếp theo'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
