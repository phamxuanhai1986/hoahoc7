import { useMemo, useState } from 'react';
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  DIFFICULTY_LABELS,
  Difficulty,
  EXERCISES,
  ExerciseItem,
} from '../data/exercisesData';
import { FIRST_20_ELEMENTS } from '../data/elementsData';
import { THEORY_TOPICS } from '../data/theoryData';
import { checkExerciseInput, toRomanValence } from '../utils/chemistryEngine';

interface ExercisesViewProps {
  initialTopicFilter: string;
  completedExercises: string[];
  bookmarkedExercises: string[];
  onMarkExerciseCompleted: (exerciseId: string) => void;
  onToggleBookmark: (exerciseId: string) => void;
}

interface ExerciseAttemptState {
  selectedOption: number | null;
  textValue: string;
  status: 'idle' | 'correct' | 'incorrect' | 'empty';
  showHint: boolean;
  showSolution: boolean;
}

const DEFAULT_ATTEMPT: ExerciseAttemptState = {
  selectedOption: null,
  textValue: '',
  status: 'idle',
  showHint: false,
  showSolution: false,
};

export function ExercisesView({
  initialTopicFilter,
  completedExercises,
  bookmarkedExercises,
  onMarkExerciseCompleted,
  onToggleBookmark,
}: ExercisesViewProps) {
  const [topicFilter, setTopicFilter] = useState<string>(initialTopicFilter || 'all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | Difficulty>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'saved'>('all');
  const [showRefTable, setShowRefTable] = useState<boolean>(false);
  const [attempts, setAttempts] = useState<Record<string, ExerciseAttemptState>>({});

  const filteredExercises = useMemo(() => {
    return EXERCISES.filter((ex) => {
      if (topicFilter !== 'all' && ex.topicId !== topicFilter) return false;
      if (difficultyFilter !== 'all' && ex.difficulty !== difficultyFilter) return false;
      if (statusFilter === 'todo' && completedExercises.includes(ex.id)) return false;
      if (statusFilter === 'saved' && !bookmarkedExercises.includes(ex.id)) return false;
      return true;
    });
  }, [topicFilter, difficultyFilter, statusFilter, completedExercises, bookmarkedExercises]);

  const getAttempt = (id: string): ExerciseAttemptState =>
    attempts[id] ?? DEFAULT_ATTEMPT;

  const updateAttempt = (id: string, patch: Partial<ExerciseAttemptState>) => {
    setAttempts((prev) => ({
      ...prev,
      [id]: { ...(prev[id] ?? DEFAULT_ATTEMPT), ...patch },
    }));
  };

  const handleCheck = (ex: ExerciseItem) => {
    const state = getAttempt(ex.id);
    if (ex.answerMode === 'choice') {
      if (state.selectedOption === null) {
        updateAttempt(ex.id, { status: 'empty' });
        return;
      }
      const isCorrect = state.selectedOption === ex.correctOptionIndex;
      updateAttempt(ex.id, {
        status: isCorrect ? 'correct' : 'incorrect',
        showSolution: isCorrect ? true : state.showSolution,
      });
      if (isCorrect) onMarkExerciseCompleted(ex.id);
    } else {
      if (!state.textValue.trim()) {
        updateAttempt(ex.id, { status: 'empty' });
        return;
      }
      const isCorrect = checkExerciseInput(state.textValue, ex.acceptedInputs ?? []);
      updateAttempt(ex.id, {
        status: isCorrect ? 'correct' : 'incorrect',
        showSolution: isCorrect ? true : state.showSolution,
      });
      if (isCorrect) onMarkExerciseCompleted(ex.id);
    }
  };

  const handleReset = (id: string) => {
    setAttempts((prev) => ({
      ...prev,
      [id]: { ...DEFAULT_ATTEMPT },
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Kho bài tập tham khảo Hóa học lớp 7
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            Bài tập tự luyện & Lời giải chi tiết
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <div className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
            Đã giải đúng{' '}
            <strong className="text-slate-900 dark:text-white">
              {completedExercises.length}/{EXERCISES.length}
            </strong>{' '}
            bài tập · Đã lưu{' '}
            <strong className="text-slate-900 dark:text-white">{bookmarkedExercises.length}</strong>
          </div>
          <button
            type="button"
            aria-expanded={showRefTable}
            onClick={() => setShowRefTable((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5 text-brand" />
            {showRefTable ? 'Ẩn bảng tra cứu KLNT' : 'Tra cứu KLNT & Hóa trị'}
          </button>
        </div>
      </div>

      {/* Collapsible Quick Reference Table */}
      {showRefTable && (
        <section
          aria-label="Bảng tra cứu khối lượng nguyên tử và hóa trị"
          className="mt-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Bảng tra cứu nhanh Khối lượng nguyên tử (amu) & Hóa trị thường gặp
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Thêm: Fe = 56 (II, III) · Cu = 64 (II) · Zn = 65 (II) · Ag = 108 (I)
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2 text-xs">
            {FIRST_20_ELEMENTS.filter((e) => e.category !== 'khi-hiem').map((el) => (
              <div
                key={el.z}
                className="flex items-center justify-between px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-lg"
              >
                <div>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">{el.symbol}</span>{' '}
                  <span className="text-slate-600 dark:text-slate-300">{el.name}</span>
                </div>
                <div className="font-mono text-slate-700 dark:text-slate-300 tabular-nums">
                  {el.atomicMass} · {el.valences.map(toRomanValence).join(',')}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Filters Toolbar */}
      <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="exercise-topic-filter" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Chủ đề:
          </label>
          <select
            id="exercise-topic-filter"
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            className="px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white font-medium"
          >
            <option value="all">Tất cả 5 chủ đề ({EXERCISES.length} bài)</option>
            {THEORY_TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                Chủ đề {t.number}: {t.shortTitle}
              </option>
            ))}
          </select>

          <div
            className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg"
            role="group"
            aria-label="Lọc theo mức độ"
          >
            {(
              [
                ['all', 'Mọi mức độ'],
                ['co-ban', 'Cơ bản'],
                ['kha', 'Khá'],
                ['nang-cao', 'Nâng cao'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setDifficultyFilter(val)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  difficultyFilter === val
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div
          className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg self-start lg:self-auto"
          role="group"
          aria-label="Lọc theo trạng thái"
        >
          {(
            [
              ['all', 'Tất cả'],
              ['todo', 'Chưa làm'],
              ['saved', 'Đã lưu'],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setStatusFilter(val)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === val
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {filteredExercises.length === 0 ? (
        <div className="mt-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center space-y-3">
          <p className="text-base font-semibold text-slate-900 dark:text-white">
            Không có bài tập nào khớp với bộ lọc hiện tại
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Thử chọn lại tất cả chủ đề hoặc mức độ để tiếp tục luyện tập.
          </p>
          <button
            type="button"
            onClick={() => {
              setTopicFilter('all');
              setDifficultyFilter('all');
              setStatusFilter('all');
            }}
            className="mt-2 px-4 py-2 text-sm font-semibold text-white bg-brand rounded-lg transition-colors"
          >
            Hiển thị tất cả bài tập
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {filteredExercises.map((ex, idx) => {
            const state = getAttempt(ex.id);
            const isDone = completedExercises.includes(ex.id);
            const isSaved = bookmarkedExercises.includes(ex.id);

            return (
              <article
                key={ex.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4"
              >
                {/* Metadata row */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                      Bài {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{ex.topicLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      Mức độ: {DIFFICULTY_LABELS[ex.difficulty]}
                    </span>
                    {isDone && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Đã hoàn thành
                        </span>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(ex.id)}
                    aria-label={isSaved ? `Bỏ lưu bài ${ex.title}` : `Lưu bài ${ex.title}`}
                    className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                      isSaved
                        ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-amber-500 text-amber-500' : ''}`} />
                    {isSaved ? 'Đã lưu' : 'Lưu bài'}
                  </button>
                </div>

                {/* Title & Prompt */}
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">{ex.title}</h2>
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {ex.prompt}
                  </p>
                </div>

                {/* Interactive Answer Area */}
                {ex.answerMode === 'choice' && ex.options ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {ex.options.map((opt, optIdx) => {
                      const selected = state.selectedOption === optIdx;
                      const letter = String.fromCharCode(65 + optIdx);
                      let styleClass =
                        'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800';
                      if (state.status === 'idle' || state.status === 'empty') {
                        if (selected) {
                          styleClass =
                            'bg-brand-soft border-brand text-slate-900 dark:text-white';
                        }
                      } else if (optIdx === ex.correctOptionIndex) {
                        styleClass =
                          'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-200';
                      } else if (selected && optIdx !== ex.correctOptionIndex) {
                        styleClass =
                          'bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-950 dark:text-rose-200';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            updateAttempt(ex.id, {
                              selectedOption: optIdx,
                              status: 'idle',
                            })
                          }
                          className={`text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-center gap-3 ${styleClass}`}
                        >
                          <span className="font-mono font-bold text-xs w-6 h-6 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 flex items-center justify-center shrink-0">
                            {letter}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleCheck(ex);
                    }}
                    className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1"
                  >
                    <label htmlFor={`input-${ex.id}`} className="sr-only">
                      Câu trả lời cho bài {ex.title}
                    </label>
                    <div className="relative flex-1 max-w-md flex items-center gap-2">
                      <input
                        id={`input-${ex.id}`}
                        type="text"
                        value={state.textValue}
                        onChange={(e) =>
                          updateAttempt(ex.id, {
                            textValue: e.target.value,
                            status: 'idle',
                          })
                        }
                        placeholder={ex.inputPlaceholder ?? 'Nhập câu trả lời...'}
                        className="w-full px-4 py-2.5 text-sm font-mono bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-900"
                      />
                      {ex.inputUnit && (
                        <span className="text-sm font-mono text-slate-500 dark:text-slate-400 shrink-0">
                          {ex.inputUnit}
                        </span>
                      )}
                    </div>
                  </form>
                )}

                {/* Feedback Banner */}
                {state.status === 'empty' && (
                  <p className="text-sm font-medium text-amber-700 dark:text-amber-400 flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 shrink-0" />
                    Vui lòng chọn hoặc nhập câu trả lời trước khi kiểm tra.
                  </p>
                )}
                {state.status === 'correct' && (
                  <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    Chính xác! Bạn đã giải đúng bài tập này.
                  </p>
                )}
                {state.status === 'incorrect' && (
                  <p className="text-sm font-semibold text-rose-700 dark:text-rose-400 flex items-center gap-2">
                    <XCircle className="w-4 h-4 shrink-0" />
                    Chưa chính xác. Bạn có thể xem gợi ý hoặc mở lời giải chi tiết bên dưới để kiểm tra lại.
                  </p>
                )}

                {/* Action Row */}
                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => handleCheck(ex)}
                    className="px-4 py-2 text-sm font-semibold text-white bg-brand rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Kiểm tra đáp án
                  </button>

                  <button
                    type="button"
                    aria-expanded={state.showHint}
                    onClick={() => updateAttempt(ex.id, { showHint: !state.showHint })}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    {state.showHint ? 'Ẩn gợi ý' : 'Xem gợi ý'}
                  </button>

                  <button
                    type="button"
                    aria-expanded={state.showSolution}
                    onClick={() => updateAttempt(ex.id, { showSolution: !state.showSolution })}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {state.showSolution ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                    {state.showSolution ? 'Ẩn lời giải chi tiết' : 'Xem lời giải chi tiết'}
                  </button>

                  {state.status !== 'idle' && (
                    <button
                      type="button"
                      onClick={() => handleReset(ex.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Làm lại
                    </button>
                  )}
                </div>

                {/* Hint Drawer */}
                {state.showHint && (
                  <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl text-sm text-amber-950 dark:text-amber-200">
                    <span className="font-bold">Gợi ý phương pháp: </span>
                    {ex.hint}
                  </div>
                )}

                {/* Detailed Step-by-Step Solution */}
                {state.showSolution && (
                  <div className="p-5 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-xl space-y-3">
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      Lời giải chi tiết từng bước
                    </div>
                    <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-decimal pl-5 leading-relaxed">
                      {ex.solutionSteps.map((step, sIdx) => (
                        <li key={sIdx}>{step}</li>
                      ))}
                    </ol>
                    <div className="pt-2.5 border-t border-slate-200 dark:border-slate-800 text-sm font-semibold text-emerald-800 dark:text-emerald-400">
                      Đáp số: {ex.finalAnswer}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
