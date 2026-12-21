import { useState } from 'react';
import { ArrowRight, FlaskConical, Grid2X2, Star, Zap } from 'lucide-react';
import { StudyProgress } from '../utils/storage';
import { ElementMatchGame } from './games/ElementMatchGame';
import { FormulaLabGame } from './games/FormulaLabGame';
import { QuizArenaGame } from './games/QuizArenaGame';

export type ActiveGameId = 'hub' | 'quiz-arena' | 'element-match' | 'formula-lab';

interface GamesHubViewProps {
  initialGame?: ActiveGameId;
  progress: StudyProgress;
  onRecordQuizScore: (score: number, stars: number) => void;
  onRecordMatchTime: (seconds: number, stars: number) => void;
  onRecordFormulaScore: (score: number, stars: number) => void;
}

const GAME_ARENA_IMAGE = '/src/assets/images/game_quiz_arena_1797213232406.jpg';

export function GamesHubView({
  initialGame = 'hub',
  progress,
  onRecordQuizScore,
  onRecordMatchTime,
  onRecordFormulaScore,
}: GamesHubViewProps) {
  const [activeGame, setActiveGame] = useState<ActiveGameId>(initialGame);
  const [imgError, setImgError] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {activeGame === 'hub' && (
        <div className="space-y-8">
          {/* Header Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Vừa học vừa chơi · Ôn tập Hóa học lớp 7 không nhàm chán
                </p>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-2">
                  Khu Trò chơi Trắc nghiệm & Thử thách Hóa học
                </h1>
                <p className="text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                  Rèn phản xạ nhận diện kí hiệu hóa học, ghi nhớ nguyên tử khối và vận dụng quy tắc hóa trị qua 3 trò chơi ngắn đầy hứng thú.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-sm">
                <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  <span className="tabular-nums">
                    Tổng sao tích lũy: <strong className="font-mono">{progress.totalStars}</strong>
                  </span>
                </div>
                <div className="text-slate-600 dark:text-slate-300 tabular-nums">
                  Kỷ lục Đấu trường:{' '}
                  <strong className="font-mono text-slate-900 dark:text-white">
                    {progress.bestQuizScore} điểm
                  </strong>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-100 dark:bg-slate-800 min-h-[220px]">
              {!imgError ? (
                <img
                  src={GAME_ARENA_IMAGE}
                  alt="Minh họa bàn trò chơi trắc nghiệm hóa học với bình thí nghiệm và khối nguyên tố"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-slate-500">
                  <FlaskConical className="w-10 h-10 text-brand mb-2" />
                  <span className="text-sm font-medium">Khu trò chơi Hóa Học 7</span>
                </div>
              )}
            </div>
          </div>

          {/* 3 Distinct Games */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-brand-soft border border-brand-soft text-brand flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Trắc nghiệm tốc độ · 20 giây/câu · Combo ×3
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Đấu trường Hóa học</h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Trả lời nhanh 10 câu hỏi trắc nghiệm từ 5 chủ đề Hóa 7. Giữ chuỗi đúng liên tiếp để nhân điểm thưởng và xem giải thích ngay lập tức.
                </p>
              </div>
              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  Điểm cao nhất:{' '}
                  <strong className="font-mono text-slate-800 dark:text-slate-200">
                    {progress.bestQuizScore}
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveGame('quiz-arena')}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-brand rounded-xl transition-colors"
                >
                  Chơi Đấu trường
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>

            <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                  <Grid2X2 className="w-5 h-5" />
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Ghép thẻ trí nhớ · 6 cặp nguyên tố · Tính giờ
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Ghép cặp Nguyên tố</h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Nối nhanh thẻ kí hiệu hóa học (Na, Fe, Cu, Cl...) với tên gọi và khối lượng nguyên tử tương ứng trong thời gian ngắn nhất.
                </p>
              </div>
              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  Nhanh nhất:{' '}
                  <strong className="font-mono text-slate-800 dark:text-slate-200">
                    {progress.bestMatchingSeconds !== null
                      ? `${progress.bestMatchingSeconds} giây`
                      : 'Chưa có kỷ lục'}
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveGame('element-match')}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors"
                >
                  Chơi Ghép cặp
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>

            <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                  <FlaskConical className="w-5 h-5" />
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Lập công thức · Quy tắc hóa trị · 10 hợp chất
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Xưởng Pha chế Công thức
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Điều chỉnh chỉ số nguyên tử x và y để lắp ghép công thức hóa học chính xác từ hóa trị của các nguyên tố và nhóm nguyên tử.
                </p>
              </div>
              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  Điểm cao nhất:{' '}
                  <strong className="font-mono text-slate-800 dark:text-slate-200">
                    {progress.bestFormulaScore}
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveGame('formula-lab')}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors"
                >
                  Chơi Pha chế Công thức
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          </div>
        </div>
      )}

      {activeGame === 'quiz-arena' && (
        <QuizArenaGame
          bestScore={progress.bestQuizScore}
          onFinishRound={onRecordQuizScore}
          onBack={() => setActiveGame('hub')}
        />
      )}

      {activeGame === 'element-match' && (
        <ElementMatchGame
          bestSeconds={progress.bestMatchingSeconds}
          onFinishRound={onRecordMatchTime}
          onBack={() => setActiveGame('hub')}
        />
      )}

      {activeGame === 'formula-lab' && (
        <FormulaLabGame
          bestScore={progress.bestFormulaScore}
          onFinishRound={onRecordFormulaScore}
          onBack={() => setActiveGame('hub')}
        />
      )}
    </div>
  );
}
