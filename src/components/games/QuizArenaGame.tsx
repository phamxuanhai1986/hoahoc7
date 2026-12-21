import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Heart, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS, QuizQuestion } from '../../data/quizGamesData';
import { THEORY_TOPICS } from '../../data/theoryData';
import { calculateQuizPoints } from '../../utils/chemistryEngine';

interface QuizArenaGameProps {
  bestScore: number;
  onFinishRound: (score: number, starsEarned: number) => void;
  onBack: () => void;
}

const QUESTION_SECONDS = 20;
const ROUND_SIZE = 10;

export function QuizArenaGame({
  bestScore,
  onFinishRound,
  onBack,
}: QuizArenaGameProps) {
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [phase, setPhase] = useState<'setup' | 'playing' | 'summary'>('setup');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [timeLeft, setTimeLeft] = useState(QUESTION_SECONDS);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);

  const availablePool = useMemo(() => {
    if (topicFilter === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.topicId === topicFilter);
  }, [topicFilter]);

  const startRound = () => {
    const shuffled = [...availablePool].sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, Math.min(ROUND_SIZE, shuffled.length));
    setQuestions(chosen);
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setHearts(3);
    setTimeLeft(QUESTION_SECONDS);
    setSelectedOption(null);
    setAnswered(false);
    setPhase('playing');
  };

  useEffect(() => {
    if (phase !== 'playing' || answered) return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setAnswered(true);
          setStreak(0);
          setHearts((h) => Math.max(0, h - 1));
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, answered, currentIndex]);

  const currentQuestion = questions[currentIndex];

  const handleSelectOption = (optIdx: number) => {
    if (answered || !currentQuestion) return;
    setSelectedOption(optIdx);
    setAnswered(true);

    const isCorrect = optIdx === currentQuestion.correctIndex;
    const result = calculateQuizPoints(isCorrect, streak, timeLeft);

    if (isCorrect) {
      setScore((prev) => prev + result.pointsEarned);
      setStreak(result.nextStreak);
      setBestStreak((prev) => Math.max(prev, result.nextStreak));
      setCorrectCount((prev) => prev + 1);
    } else {
      setStreak(0);
      setHearts((prev) => Math.max(0, prev - 1));
    }
  };

  const handleNext = () => {
    const isLast = currentIndex + 1 >= questions.length;
    if (isLast || hearts <= 0) {
      const ratio = questions.length > 0 ? correctCount / questions.length : 0;
      const stars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : ratio > 0 ? 1 : 0;
      onFinishRound(score, stars);
      setPhase('summary');
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    setAnswered(false);
    setTimeLeft(QUESTION_SECONDS);
  };

  if (phase === 'setup') {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Trò chơi 01 · Trắc nghiệm tốc độ & Combo
            </p>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Đấu trường Hóa học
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

        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Trả lời nhanh tối đa {Math.min(ROUND_SIZE, availablePool.length)} câu hỏi trắc nghiệm Hóa học lớp 7. Bạn có 3 tim và 20 giây cho mỗi câu; trả lời đúng liên tiếp để kích hoạt điểm thưởng nhân 2× và 3×!
        </p>

        <div className="space-y-2">
          <label
            htmlFor="quiz-topic-select"
            className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Chọn phạm vi kiến thức
          </label>
          <select
            id="quiz-topic-select"
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            className="w-full sm:w-96 px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white font-medium"
          >
            <option value="all">Tổng hợp cả 5 chủ đề ({QUIZ_QUESTIONS.length} câu hỏi)</option>
            {THEORY_TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                Chủ đề {t.number}: {t.shortTitle}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
            Kỷ lục hiện tại:{' '}
            <strong className="text-slate-900 dark:text-white font-mono">{bestScore} điểm</strong>
          </div>
          <button
            type="button"
            onClick={startRound}
            className="px-6 py-3 text-sm font-semibold text-white bg-brand rounded-xl transition-colors"
          >
            Bắt đầu thi đấu
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'summary') {
    const ratio = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto text-center space-y-6">
        <div className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
          <Trophy className="w-7 h-7" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            {hearts === 0 ? 'Hết lượt tim rồi!' : 'Hoàn thành Đấu trường!'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Bạn đã trả lời đúng {correctCount}/{questions.length} câu hỏi ({ratio}%).
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="p-4 bg-slate-50 dark:bg-slate-800/80 rounded-xl">
            <div className="text-xs text-slate-500 dark:text-slate-400">Tổng điểm</div>
            <div className="text-2xl font-bold font-mono text-brand tabular-nums mt-1">
              {score}
            </div>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-800/80 rounded-xl">
            <div className="text-xs text-slate-500 dark:text-slate-400">Chuỗi đúng dài nhất</div>
            <div className="text-2xl font-bold font-mono text-emerald-700 dark:text-emerald-400 tabular-nums mt-1">
              {bestStreak}
            </div>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-800/80 rounded-xl">
            <div className="text-xs text-slate-500 dark:text-slate-400">Kỷ lục cao nhất</div>
            <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white tabular-nums mt-1">
              {Math.max(bestScore, score)}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={startRound}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-brand rounded-xl transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Chơi lại
          </button>
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors"
          >
            Chọn trò chơi khác
          </button>
        </div>
      </div>
    );
  }

  const multiplier = streak >= 5 ? 3 : streak >= 3 ? 2 : 1;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto space-y-6">
      {/* HUD */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-4 text-sm">
          <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">
            Câu {currentIndex + 1}/{questions.length}
          </span>
          <span className="text-slate-400" aria-hidden="true">
            ·
          </span>
          <span className="font-mono font-bold text-brand tabular-nums">
            {score} điểm
          </span>
          {streak > 0 && (
            <>
              <span className="text-slate-400" aria-hidden="true">
                ·
              </span>
              <span className="font-semibold text-amber-700 dark:text-amber-400 tabular-nums">
                Combo {streak} (×{multiplier})
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1" aria-label={`Còn ${hearts} tim`}>
            {[0, 1, 2].map((i) => (
              <Heart
                key={i}
                className={`w-4 h-4 ${
                  i < hearts
                    ? 'fill-rose-500 text-rose-500'
                    : 'text-slate-200 dark:text-slate-700'
                }`}
              />
            ))}
          </div>
          <span
            className={`font-mono text-sm font-bold tabular-nums ${
              timeLeft <= 5
                ? 'text-rose-600 dark:text-rose-400'
                : 'text-slate-700 dark:text-slate-200'
            }`}
          >
            {timeLeft}s
          </span>
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white pl-2 border-l border-slate-200 dark:border-slate-700 whitespace-nowrap shrink-0"
          >
            Thoát
          </button>
        </div>
      </div>

      {/* Timer Bar */}
      <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-500 ${
            timeLeft <= 5 ? 'bg-rose-500' : 'bg-brand'
          }`}
          style={{ width: `${(timeLeft / QUESTION_SECONDS) * 100}%` }}
        />
      </div>

      {/* Question */}
      {currentQuestion && (
        <div className="space-y-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {currentQuestion.topicName}
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
            {currentQuestion.question}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {currentQuestion.options.map((opt, idx) => {
              const letter = String.fromCharCode(65 + idx);
              let btnClass =
                'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-brand-soft hover:border-brand-soft';

              if (answered) {
                if (idx === currentQuestion.correctIndex) {
                  btnClass =
                    'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-200 font-semibold';
                } else if (idx === selectedOption) {
                  btnClass =
                    'bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-950 dark:text-rose-200';
                } else {
                  btnClass =
                    'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelectOption(idx)}
                  className={`text-left px-4 py-3.5 rounded-xl border text-sm transition-colors flex items-center gap-3 ${btnClass}`}
                >
                  <span className="font-mono font-bold text-xs w-6 h-6 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0 text-slate-800 dark:text-slate-200">
                    {letter}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="p-4 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold">
                {selectedOption === currentQuestion.correctIndex ? (
                  <span className="text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Chính xác!
                  </span>
                ) : selectedOption === null ? (
                  <span className="text-rose-700 dark:text-rose-400 inline-flex items-center gap-1.5">
                    <XCircle className="w-4 h-4" />
                    Hết giờ!
                  </span>
                ) : (
                  <span className="text-rose-700 dark:text-rose-400 inline-flex items-center gap-1.5">
                    <XCircle className="w-4 h-4" />
                    Chưa đúng rồi!
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {currentQuestion.explanation}
              </p>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-brand rounded-lg transition-colors"
                >
                  {currentIndex + 1 >= questions.length || hearts <= 0
                    ? 'Xem kết quả'
                    : 'Câu tiếp theo'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
