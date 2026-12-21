import { useState } from 'react';
import {
  ArrowRight,
  Atom,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Gamepad2,
} from 'lucide-react';
import { EXERCISES } from '../data/exercisesData';
import { THEORY_TOPICS } from '../data/theoryData';
import { StudyProgress } from '../utils/storage';
import {
  calculateOverallCoursePercent,
  getStudyMilestones,
} from '../utils/webPortalUtils';
import { ActiveGameId } from './GamesHubView';

interface HomeViewProps {
  progress: StudyProgress;
  onOpenTheory: (topicId?: string) => void;
  onOpenExercises: (topicId?: string) => void;
  onOpenGames: (gameId?: ActiveGameId) => void;
}

const HERO_IMAGE = '/src/assets/images/hero_chemistry_lab_1797213231533.jpg';
const ATOM_IMAGE = '/src/assets/images/theory_atom_model_1797213236161.jpg';

export function HomeView({
  progress,
  onOpenTheory,
  onOpenExercises,
  onOpenGames,
}: HomeViewProps) {
  const [heroImgErr, setHeroImgErr] = useState(false);
  const [atomImgErr, setAtomImgErr] = useState(false);

  const coursePercent = calculateOverallCoursePercent(progress);
  const milestones = getStudyMilestones(progress);
  const nextUnfinishedTopic =
    THEORY_TOPICS.find((t) => !progress.completedTopics.includes(t.id)) ??
    THEORY_TOPICS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-12">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
          <p className="text-sm font-medium text-brand">
            Khoa học tự nhiên lớp 7 · Chương trình GDPT 2018
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
            Học Hóa học lớp 7 trực quan, dễ hiểu và đầy hứng thú
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
            Khám phá trọn bộ 5 chủ đề Hóa học lớp 7 qua mô hình nguyên tử tương tác, hệ thống bài tập tham khảo có lời giải chi tiết từng bước và 3 trò chơi trắc nghiệm vui nhộn.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => onOpenTheory(nextUnfinishedTopic.id)}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-brand rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              {progress.completedTopics.length > 0
                ? `Tiếp tục: Chủ đề ${nextUnfinishedTopic.number}`
                : 'Bắt đầu học lý thuyết'}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenExercises('all')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              Xem bài tập có lời giải
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 min-h-[280px]">
          {!heroImgErr ? (
            <img
              src={HERO_IMAGE}
              alt="Bàn học Hóa học lớp 7 với bình tam giác dung dịch, mô hình phân tử nước và vở ghi chép nguyên tử"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgErr(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full min-h-[280px] flex flex-col items-center justify-center p-8 bg-slate-100 dark:bg-slate-900 text-slate-500">
              <Atom className="w-12 h-12 text-brand mb-3" />
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Phòng học Hóa Học 7
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Full-width 4-Column Progress Strip + Overall Course Progress Bar */}
      <section aria-label="Tiến độ học tập của bạn" className="space-y-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">Lý thuyết đã hoàn thành</div>
            <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white tabular-nums mt-1">
              {progress.completedTopics.length}
              <span className="text-base font-normal text-slate-400 dark:text-slate-500">
                /{THEORY_TOPICS.length}
              </span>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">Bài tập đã giải đúng</div>
            <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white tabular-nums mt-1">
              {progress.completedExercises.length}
              <span className="text-base font-normal text-slate-400 dark:text-slate-500">
                /{EXERCISES.length}
              </span>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">Kỷ lục Đấu trường</div>
            <div className="text-2xl font-bold font-mono text-brand tabular-nums mt-1">
              {progress.bestQuizScore}{' '}
              <span className="text-sm font-sans font-normal text-slate-500 dark:text-slate-400">điểm</span>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">Tổng sao thưởng</div>
            <div className="text-2xl font-bold font-mono text-amber-600 dark:text-amber-400 tabular-nums mt-1">
              {progress.totalStars}{' '}
              <span className="text-sm font-sans font-normal text-slate-500 dark:text-slate-400">sao</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Tiến độ hoàn thành khóa học Hóa học 7
              </span>
              <span className="font-mono font-bold text-brand tabular-nums">
                {coursePercent}%
              </span>
            </div>
            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand rounded-full transition-all duration-300"
                style={{ width: `${coursePercent}%` }}
              />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-400 shrink-0">
            <Award className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">
              Cột mốc đạt được:{' '}
              <strong className="text-slate-900 dark:text-white">
                {milestones.filter((m) => m.unlocked).length}/{milestones.length}
              </strong>
            </span>
          </div>
        </div>
      </section>

      {/* 5 Core Curriculum Topics */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Lộ trình 5 chủ đề Hóa học lớp 7
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Mỗi chủ đề đều đi kèm phòng mô phỏng tương tác trực tiếp và bài tập áp dụng.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenTheory('topic-1')}
            className="text-sm font-semibold text-brand hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            Xem toàn bộ lý thuyết
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {THEORY_TOPICS.map((topic) => {
            const done = progress.completedTopics.includes(topic.id);
            const topicExCount = EXERCISES.filter((e) => e.topicId === topic.id).length;

            return (
              <article
                key={topic.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                      Chủ đề {topic.number} · {topic.durationMinutes} phút
                    </span>
                    {done && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Đã học
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    <button
                      type="button"
                      onClick={() => onOpenTheory(topic.id)}
                      className="text-left hover:text-brand transition-colors"
                    >
                      {topic.title}
                    </button>
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {topic.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenTheory(topic.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                  >
                    <BookOpen className="w-4 h-4" />
                    Học & Mô phỏng
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenExercises(topic.id)}
                    className="text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white tabular-nums"
                  >
                    {topicExCount} bài tập →
                  </button>
                </div>
              </article>
            );
          })}

          {/* Spotlight Interactive Lab Card filling the 6th grid slot cleanly */}
          <article className="bg-slate-900 dark:bg-slate-800 border border-slate-800 dark:border-slate-700 text-white rounded-2xl overflow-hidden flex flex-col justify-between">
            <div className="h-36 bg-slate-800 overflow-hidden">
              {!atomImgErr ? (
                <img
                  src={ATOM_IMAGE}
                  alt="Minh họa cấu trúc hạt nhân và các lớp vỏ electron của nguyên tử"
                  referrerPolicy="no-referrer"
                  onError={() => setAtomImgErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Atom className="w-10 h-10 text-sky-400" />
                </div>
              )}
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <div className="text-xs text-sky-300 font-medium">
                  Trải nghiệm vừa học vừa chơi
                </div>
                <h3 className="text-lg font-bold mt-1">
                  3 Trò chơi trắc nghiệm Hóa học
                </h3>
                <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                  Thử sức với Đấu trường tốc độ, Ghép cặp nguyên tố và Xưởng pha chế công thức hóa học.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenGames('hub')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-xl transition-colors"
              >
                <Gamepad2 className="w-4 h-4" />
                Vào khu trò chơi
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Study Milestones */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Cột mốc chinh phục Hóa học 7
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {milestones.map((m) => (
            <div
              key={m.id}
              className={`rounded-xl border p-4 space-y-1.5 ${
                m.unlocked
                  ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span
                  className={
                    m.unlocked
                      ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }
                >
                  {m.unlocked ? 'Đã mở khóa' : 'Chưa mở khóa'}
                </span>
                {m.unlocked && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                )}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">{m.title}</div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {m.requirement}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom 2-Card Feature Summary */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-2.5">
            <ClipboardCheck className="w-6 h-6 text-brand" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {EXERCISES.length} bài tập tham khảo kèm lời giải từng bước
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Bao phủ đầy đủ 3 mức độ Cơ bản, Khá và Nâng cao: tính số hạt cơ bản, xác định chu kì – nhóm, tính khối lượng phân tử, lập công thức hóa học và tính phần trăm khối lượng.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onOpenExercises('all')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
            >
              Mở kho bài tập chi tiết
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-2.5">
            <Gamepad2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Ôn tập nhanh bằng trò chơi trắc nghiệm tương tác
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Thi đấu bấm giờ 20 giây với chuỗi nhân điểm combo, ghép nhanh thẻ kí hiệu – nguyên tử khối và tự tay lắp ghép công thức hóa học theo quy tắc hóa trị.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onOpenGames('quiz-arena')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              Vào ngay Đấu trường Hóa học
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
