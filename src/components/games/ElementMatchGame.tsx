import { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, Trophy } from 'lucide-react';
import { MATCHING_POOL } from '../../data/elementsData';
import { MatchingCard, createMatchingDeck } from '../../utils/chemistryEngine';

interface ElementMatchGameProps {
  bestSeconds: number | null;
  onFinishRound: (elapsedSeconds: number, starsEarned: number) => void;
  onBack: () => void;
}

const PAIR_COUNT = 6;

export function ElementMatchGame({
  bestSeconds,
  onFinishRound,
  onBack,
}: ElementMatchGameProps) {
  const [deck, setDeck] = useState<MatchingCard[]>(() =>
    createMatchingDeck(MATCHING_POOL, PAIR_COUNT)
  );
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished) return;
    const timer = window.setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [finished]);

  const restartGame = () => {
    setDeck(createMatchingDeck(MATCHING_POOL, PAIR_COUNT));
    setSelectedIds([]);
    setMatchedPairs([]);
    setWrongIds([]);
    setMoves(0);
    setElapsed(0);
    setFinished(false);
  };

  const handleCardClick = (card: MatchingCard) => {
    if (finished || matchedPairs.includes(card.pairId)) return;
    if (selectedIds.includes(card.id) || selectedIds.length >= 2) return;

    const nextSelected = [...selectedIds, card.id];
    setSelectedIds(nextSelected);
    setWrongIds([]);

    if (nextSelected.length === 2) {
      setMoves((m) => m + 1);
      const firstCard = deck.find((c) => c.id === nextSelected[0]);
      const secondCard = deck.find((c) => c.id === nextSelected[1]);

      if (firstCard && secondCard && firstCard.pairId === secondCard.pairId) {
        const nextMatched = [...matchedPairs, firstCard.pairId];
        setMatchedPairs(nextMatched);
        setSelectedIds([]);
        if (nextMatched.length === PAIR_COUNT) {
          setFinished(true);
          const stars = elapsed <= 35 ? 3 : elapsed <= 60 ? 2 : 1;
          onFinishRound(elapsed, stars);
        }
      } else {
        setWrongIds(nextSelected);
        window.setTimeout(() => {
          setSelectedIds([]);
          setWrongIds([]);
        }, 650);
      }
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Trò chơi 02 · Ghép kí hiệu với tên & khối lượng nguyên tử
          </p>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            Ghép cặp Nguyên tố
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

      {/* Live Stats */}
      <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
        <div className="flex flex-wrap items-center gap-4 text-slate-700 dark:text-slate-300 tabular-nums">
          <span>
            Đã ghép:{' '}
            <strong className="font-mono text-brand">
              {matchedPairs.length}/{PAIR_COUNT}
            </strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Số lượt: <strong className="font-mono">{moves}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Thời gian: <strong className="font-mono">{elapsed}s</strong>
          </span>
        </div>
        <div className="flex items-center gap-3">
          {bestSeconds !== null && (
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              Kỷ lục nhanh nhất:{' '}
              <strong className="font-mono text-slate-800 dark:text-slate-200">
                {bestSeconds}s
              </strong>
            </span>
          )}
          <button
            type="button"
            onClick={restartGame}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Trộn bộ mới
          </button>
        </div>
      </div>

      {finished ? (
        <div className="py-8 text-center space-y-4 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-xl">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto">
            <Trophy className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            Xuất sắc! Bạn đã ghép đúng cả {PAIR_COUNT} nguyên tố!
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
            Hoàn thành trong <strong>{elapsed} giây</strong> với <strong>{moves} lượt chọn</strong>.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={restartGame}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-brand rounded-xl"
            >
              Chơi ván mới
            </button>
            <button
              type="button"
              onClick={onBack}
              className="px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl"
            >
              Về sảnh trò chơi
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {deck.map((card) => {
            const isMatched = matchedPairs.includes(card.pairId);
            const isSelected = selectedIds.includes(card.id);
            const isWrong = wrongIds.includes(card.id);

            let cardStyle =
              'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white hover:border-sky-400 hover:bg-brand-soft';
            if (isMatched) {
              cardStyle =
                'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 opacity-75';
            } else if (isWrong) {
              cardStyle =
                'bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-900 dark:text-rose-200';
            } else if (isSelected) {
              cardStyle =
                'bg-brand-soft border-brand ring-2 ring-sky-200 dark:ring-sky-900 text-slate-900 dark:text-white';
            }

            return (
              <button
                key={card.id}
                type="button"
                disabled={isMatched}
                onClick={() => handleCardClick(card)}
                className={`min-h-[96px] p-4 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 ${cardStyle}`}
              >
                {isMatched && (
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mb-0.5"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={
                    card.kind === 'symbol'
                      ? 'text-2xl font-bold font-mono'
                      : 'text-sm font-bold leading-snug'
                  }
                >
                  {card.label}
                </span>
                {card.sublabel && (
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    {card.sublabel}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
