import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lightbulb,
} from 'lucide-react';
import { THEORY_TOPICS, TheoryTopic } from '../data/theoryData';
import { ConceptVisualFigure } from './ConceptVisuals';
import { ElectronShellExamplesPanel } from './ElectronShellExamplesPanel';
import { BohrAtomSandbox } from './sandboxes/BohrAtomSandbox';
import { BondSimulatorSandbox } from './sandboxes/BondSimulatorSandbox';
import { MoleculeMassSandbox } from './sandboxes/MoleculeMassSandbox';
import { PeriodicTableSandbox } from './sandboxes/PeriodicTableSandbox';
import { ValenceBuilderSandbox } from './sandboxes/ValenceBuilderSandbox';

interface TheoryViewProps {
  selectedTopicId: string;
  onSelectTopic: (topicId: string) => void;
  completedTopics: string[];
  onToggleCompleteTopic: (topicId: string) => void;
  onGoToExercises: (topicId: string) => void;
}

function renderSandbox(topic: TheoryTopic) {
  switch (topic.sandboxType) {
    case 'bohr-atom':
      return <BohrAtomSandbox />;
    case 'periodic-table':
      return <PeriodicTableSandbox />;
    case 'molecule-mass':
      return <MoleculeMassSandbox />;
    case 'bond-simulator':
      return <BondSimulatorSandbox />;
    case 'valence-builder':
      return <ValenceBuilderSandbox />;
  }
}

export function TheoryView({
  selectedTopicId,
  onSelectTopic,
  completedTopics,
  onToggleCompleteTopic,
  onGoToExercises,
}: TheoryViewProps) {
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>(
    selectedTopicId || THEORY_TOPICS[0].id
  );
  const topicRefs = useRef<Record<string, HTMLElement | null>>({});

  const scrollTopicHeaderIntoView = (topicId: string) => {
    window.setTimeout(() => {
      const el = topicRefs.current[topicId];
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }, 30);
  };

  useEffect(() => {
    if (selectedTopicId) {
      setExpandedTopicId(selectedTopicId);
      if (selectedTopicId !== THEORY_TOPICS[0].id) {
        scrollTopicHeaderIntoView(selectedTopicId);
      }
    }
  }, [selectedTopicId]);

  const handleToggleTopic = (topicId: string) => {
    if (expandedTopicId === topicId) {
      setExpandedTopicId(null);
      return;
    }

    setExpandedTopicId(topicId);
    onSelectTopic(topicId);
    scrollTopicHeaderIntoView(topicId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Chương trình Khoa học tự nhiên 7 · Phần Hóa học
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            Hướng dẫn Lý thuyết & Mô phỏng trực quan
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Nhấn vào bất kỳ chủ đề nào bên dưới để mở ngay phần lý thuyết và mô phỏng tương tác ngay dưới chủ đề đó.
          </p>
        </div>
        <div className="text-sm text-slate-600 dark:text-slate-300 tabular-nums shrink-0">
          Đã hoàn thành{' '}
          <strong className="text-slate-900 dark:text-white">
            {completedTopics.length}/{THEORY_TOPICS.length}
          </strong>{' '}
          chủ đề
        </div>
      </div>

      {/* Vertical Expandable Topic List: Content renders directly underneath the clicked topic */}
      <div className="mt-6 space-y-4" aria-label="Danh sách 5 chủ đề lý thuyết">
        {THEORY_TOPICS.map((topic) => {
          const isExpanded = expandedTopicId === topic.id;
          const isCompleted = completedTopics.includes(topic.id);

          return (
            <section
              key={topic.id}
              ref={(node) => {
                topicRefs.current[topic.id] = node;
              }}
              aria-labelledby={`topic-heading-${topic.id}`}
              className={`rounded-2xl border transition-colors overflow-hidden scroll-mt-20 ${
                isExpanded
                  ? 'bg-white dark:bg-slate-900 border-brand-soft shadow-sm'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {/* Clickable Topic Header */}
              <button
                type="button"
                id={`topic-heading-${topic.id}`}
                aria-expanded={isExpanded}
                aria-controls={`topic-panel-${topic.id}`}
                onClick={() => handleToggleTopic(topic.id)}
                className={`w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 transition-colors ${
                  isExpanded
                    ? 'bg-brand-soft border-b border-brand-soft'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-semibold text-brand tabular-nums">
                      Chủ đề {topic.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{topic.durationMinutes} phút học</span>
                    {isCompleted && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Đã hoàn thành
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                    {topic.title}
                  </h2>
                  {!isExpanded && (
                    <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 max-w-4xl">
                      {topic.summary}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <span className="hidden sm:inline whitespace-nowrap">
                    {isExpanded ? 'Thu gọn' : 'Mở nội dung'}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${
                      isExpanded
                        ? 'bg-white dark:bg-slate-900 border-brand-soft text-brand'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                  </span>
                </div>
              </button>

              {/* Main Topic Content Rendered Directly Underneath the Clicked Topic */}
              {isExpanded && (
                <div
                  id={`topic-panel-${topic.id}`}
                  role="region"
                  aria-labelledby={`topic-heading-${topic.id}`}
                  className="p-5 sm:p-7 space-y-7"
                >
                  {/* Summary & Completion Action */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                      {topic.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => onToggleCompleteTopic(topic.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-center ${
                        isCompleted
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 hover:bg-emerald-100 dark:hover:bg-emerald-900/50'
                          : 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {isCompleted ? 'Đã học xong chủ đề này' : 'Đánh dấu đã học xong'}
                    </button>
                  </div>

                  {(() => {
                    const sandboxBlock = (
                      <div
                        className={`space-y-3.5 ${
                          topic.theoryFirst
                            ? 'pt-5 border-t border-slate-200 dark:border-slate-800'
                            : ''
                        }`}
                      >
                        <div>
                          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                            {topic.sandboxTitle}
                          </h3>
                          <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                            {topic.sandboxSubtitle}
                          </p>
                        </div>
                        {renderSandbox(topic)}
                      </div>
                    );

                    const conceptsBlock = (
                      <div
                        className={`space-y-4 ${
                          topic.theoryFirst
                            ? ''
                            : 'pt-2 border-t border-slate-200 dark:border-slate-800'
                        }`}
                      >
                        <h3
                          className={`text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 ${
                            topic.theoryFirst ? '' : 'pt-3'
                          }`}
                        >
                          <BookOpen className="w-5 h-5 text-brand" />
                          Kiến thức trọng tâm cần nhớ
                        </h3>
                        <div className="grid grid-cols-1 gap-5">
                          {topic.sections.map((section) => (
                            <article
                              key={section.heading}
                              className="bg-slate-50/70 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6"
                            >
                              <div
                                className={
                                  section.illustration
                                    ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
                                    : 'space-y-3'
                                }
                              >
                                <div
                                  className={
                                    section.illustration ? 'lg:col-span-7 space-y-3' : 'space-y-3'
                                  }
                                >
                                  <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                                    {section.heading}
                                  </h4>
                                  <ul className="space-y-2.5 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed list-disc pl-5">
                                    {section.points.map((pt, i) => (
                                      <li key={i}>{pt}</li>
                                    ))}
                                  </ul>
                                  {section.formula && (
                                    <div className="mt-3 px-4 py-3 bg-brand-soft border border-brand-soft rounded-lg font-mono text-sm font-semibold text-brand">
                                      {section.formula}
                                    </div>
                                  )}
                                  {section.example && (
                                    <div className="mt-2 px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                                      <span className="font-semibold text-slate-900 dark:text-white">
                                        Ví dụ minh họa:{' '}
                                      </span>
                                      {section.example}
                                    </div>
                                  )}
                                </div>

                                {section.illustration && (
                                  <div className="lg:col-span-5">
                                    <ConceptVisualFigure illustration={section.illustration} />
                                  </div>
                                )}
                              </div>

                              {section.extraPanel === 'electron-shells-examples' && (
                                <ElectronShellExamplesPanel />
                              )}
                            </article>
                          ))}
                        </div>
                      </div>
                    );

                    return topic.theoryFirst ? (
                      <>
                        {conceptsBlock}
                        {sandboxBlock}
                      </>
                    ) : (
                      <>
                        {sandboxBlock}
                        {conceptsBlock}
                      </>
                    );
                  })()}

                  {/* Quick Memory Tips & Next Action */}
                  <div className="bg-slate-50/70 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Lightbulb className="w-5 h-5 text-amber-500" />
                      Mẹo ghi nhớ nhanh khi làm bài thi
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-disc pl-5">
                      {topic.memoryTips.map((tip, idx) => (
                        <li key={idx}>{tip}</li>
                      ))}
                    </ul>

                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-sm text-slate-600 dark:text-slate-300">
                        Sẵn sàng vận dụng kiến thức chủ đề {topic.number} vào bài tập?
                      </span>
                      <button
                        type="button"
                        onClick={() => onGoToExercises(topic.id)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-brand rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        Làm bài tập chủ đề này
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
