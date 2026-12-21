import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ExercisesView } from './components/ExercisesView';
import { ActiveGameId, GamesHubView } from './components/GamesHubView';
import { HomeView } from './components/HomeView';
import { OfflineIndicator } from './components/OfflineIndicator';
import { TheoryView } from './components/TheoryView';
import { WebToolbar } from './components/WebToolbar';
import { StudyProgress, loadProgress, saveProgress } from './utils/storage';
import {
  SearchResultItem,
  WebThemeId,
  applyWebThemeToDocument,
  loadWebTheme,
  saveWebTheme,
} from './utils/webPortalUtils';

type AppTab = 'home' | 'theory' | 'exercises' | 'games';

const NAV_ITEMS: Array<{ id: AppTab; label: string }> = [
  { id: 'home', label: 'Tổng quan' },
  { id: 'theory', label: 'Lý thuyết' },
  { id: 'exercises', label: 'Bài tập' },
  { id: 'games', label: 'Trò chơi' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return 'games';
    }
    return 'home';
  });
  const [selectedTopicId, setSelectedTopicId] = useState<string>('topic-1');
  const [exerciseTopicFilter, setExerciseTopicFilter] = useState<string>('all');
  const [initialGameId, setInitialGameId] = useState<ActiveGameId>('hub');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [progress, setProgress] = useState<StudyProgress>(() => loadProgress());
  const [webTheme, setWebTheme] = useState<WebThemeId>(() => loadWebTheme());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    applyWebThemeToDocument(webTheme);
    saveWebTheme(webTheme);
  }, [webTheme]);

  const navigateTo = (tab: AppTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTheory = (topicId?: string) => {
    if (topicId) setSelectedTopicId(topicId);
    navigateTo('theory');
  };

  const handleOpenExercises = (topicId?: string) => {
    setExerciseTopicFilter(topicId ?? 'all');
    navigateTo('exercises');
  };

  const handleOpenGames = (gameId: ActiveGameId = 'hub') => {
    setInitialGameId(gameId);
    navigateTo('games');
  };

  const handleSelectSearchResult = (item: SearchResultItem) => {
    if (item.targetTab === 'theory') {
      handleOpenTheory(item.targetId);
    } else {
      handleOpenExercises(item.targetId);
    }
  };

  const handleToggleCompleteTopic = (topicId: string) => {
    setProgress((prev) => {
      const exists = prev.completedTopics.includes(topicId);
      const completedTopics = exists
        ? prev.completedTopics.filter((id) => id !== topicId)
        : [...prev.completedTopics, topicId];
      return { ...prev, completedTopics };
    });
  };

  const handleMarkExerciseCompleted = (exerciseId: string) => {
    setProgress((prev) => {
      if (prev.completedExercises.includes(exerciseId)) return prev;
      return {
        ...prev,
        completedExercises: [...prev.completedExercises, exerciseId],
      };
    });
  };

  const handleToggleBookmark = (exerciseId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedExercises.includes(exerciseId);
      const bookmarkedExercises = exists
        ? prev.bookmarkedExercises.filter((id) => id !== exerciseId)
        : [...prev.bookmarkedExercises, exerciseId];
      return { ...prev, bookmarkedExercises };
    });
  };

  const handleRecordQuizScore = (score: number, stars: number) => {
    setProgress((prev) => ({
      ...prev,
      bestQuizScore: Math.max(prev.bestQuizScore, score),
      totalStars: prev.totalStars + stars,
    }));
  };

  const handleRecordMatchTime = (seconds: number, stars: number) => {
    setProgress((prev) => ({
      ...prev,
      bestMatchingSeconds:
        prev.bestMatchingSeconds === null
          ? seconds
          : Math.min(prev.bestMatchingSeconds, seconds),
      totalStars: prev.totalStars + stars,
    }));
  };

  const handleRecordFormulaScore = (score: number, stars: number) => {
    setProgress((prev) => ({
      ...prev,
      bestFormulaScore: Math.max(prev.bestFormulaScore, score),
      totalStars: prev.totalStars + stars,
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top Bar Contract: 1-row, 3 zones (Wordmark — 4 text links — 1 primary CTA) */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            Hóa Học 7
          </button>

          {/* Zone 2: 4 clean single-line text links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium"
            aria-label="Điều hướng chính"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === 'games') {
                      handleOpenGames('hub');
                    } else if (item.id === 'exercises') {
                      handleOpenExercises('all');
                    } else {
                      navigateTo(item.id);
                    }
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    active
                      ? 'text-brand border-brand font-semibold'
                      : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA (desktop) + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleOpenGames('quiz-arena')}
              className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-brand rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Chơi trắc nghiệm
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <nav
            className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 py-3 space-y-1"
            aria-label="Điều hướng di động"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === 'games') {
                      handleOpenGames('hub');
                    } else if (item.id === 'exercises') {
                      handleOpenExercises('all');
                    } else {
                      navigateTo(item.id);
                    }
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                    active
                      ? 'bg-brand-soft text-brand font-semibold'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* Non-sticky Workspace Utility Bar: Global Search + 3-Theme Web Switcher */}
      <WebToolbar
        theme={webTheme}
        onChangeTheme={setWebTheme}
        onSelectSearchResult={handleSelectSearchResult}
      />

      {/* Main Content */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            progress={progress}
            onOpenTheory={handleOpenTheory}
            onOpenExercises={handleOpenExercises}
            onOpenGames={handleOpenGames}
          />
        )}

        {activeTab === 'theory' && (
          <TheoryView
            selectedTopicId={selectedTopicId}
            onSelectTopic={setSelectedTopicId}
            completedTopics={progress.completedTopics}
            onToggleCompleteTopic={handleToggleCompleteTopic}
            onGoToExercises={handleOpenExercises}
          />
        )}

        {activeTab === 'exercises' && (
          <ExercisesView
            key={exerciseTopicFilter}
            initialTopicFilter={exerciseTopicFilter}
            completedExercises={progress.completedExercises}
            bookmarkedExercises={progress.bookmarkedExercises}
            onMarkExerciseCompleted={handleMarkExerciseCompleted}
            onToggleBookmark={handleToggleBookmark}
          />
        )}

        {activeTab === 'games' && (
          <GamesHubView
            key={initialGameId}
            initialGame={initialGameId}
            progress={progress}
            onRecordQuizScore={handleRecordQuizScore}
            onRecordMatchTime={handleRecordMatchTime}
            onRecordFormulaScore={handleRecordFormulaScore}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 mt-12 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <span>Hóa Học 7 · Cổng web học tập Khoa học tự nhiên lớp 7 (Phần Hóa học)</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => handleOpenTheory('topic-1')}
              className="hover:text-slate-900 dark:hover:text-white"
            >
              Lý thuyết
            </button>
            <button
              type="button"
              onClick={() => handleOpenExercises('all')}
              className="hover:text-slate-900 dark:hover:text-white"
            >
              Bài tập
            </button>
            <button
              type="button"
              onClick={() => handleOpenGames('hub')}
              className="hover:text-slate-900 dark:hover:text-white"
            >
              Trò chơi
            </button>
          </div>
        </div>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
