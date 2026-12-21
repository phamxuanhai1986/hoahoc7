import { EXERCISES } from '../data/exercisesData';
import { ALL_118_ELEMENTS } from '../data/periodicTableFullData';
import { THEORY_TOPICS } from '../data/theoryData';
import { StudyProgress } from './storage';

export type WebThemeId = 'light' | 'lab' | 'dark';

export interface SearchResultItem {
  id: string;
  kind: 'topic' | 'exercise' | 'element';
  title: string;
  subtitle: string;
  targetTab: 'theory' | 'exercises';
  targetId: string;
}

export interface StudyMilestone {
  id: string;
  title: string;
  requirement: string;
  unlocked: boolean;
}

const THEME_STORAGE_KEY = 'hoahoc7_web_theme_v1';

export function loadWebTheme(): WebThemeId {
  if (typeof window === 'undefined') return 'light';
  try {
    const val = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (val === 'light' || val === 'lab' || val === 'dark') return val;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

export function saveWebTheme(theme: WebThemeId): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // ignore storage errors
  }
}

export function applyWebThemeToDocument(theme: WebThemeId): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.remove('dark', 'theme-lab');
  if (theme === 'dark') {
    root.classList.add('dark');
  } else if (theme === 'lab') {
    root.classList.add('theme-lab');
  }
}

export function calculateOverallCoursePercent(progress: StudyProgress): number {
  const totalItems = THEORY_TOPICS.length + EXERCISES.length;
  if (totalItems === 0) return 0;
  const completed =
    Math.min(progress.completedTopics.length, THEORY_TOPICS.length) +
    Math.min(progress.completedExercises.length, EXERCISES.length);
  return Math.round((completed / totalItems) * 100);
}

export function getStudyMilestones(progress: StudyProgress): StudyMilestone[] {
  return [
    {
      id: 'm-first-lesson',
      title: 'Khởi đầu Hóa học',
      requirement: 'Hoàn thành ít nhất 1 chủ đề lý thuyết',
      unlocked: progress.completedTopics.length >= 1,
    },
    {
      id: 'm-exercise-5',
      title: 'Thực hành vững vàng',
      requirement: 'Giải đúng từ 5 bài tập tự luyện trở lên',
      unlocked: progress.completedExercises.length >= 5,
    },
    {
      id: 'm-quiz-star',
      title: 'Chiến binh Đấu trường',
      requirement: 'Đạt từ 500 điểm trở lên trong Đấu trường Hóa học',
      unlocked: progress.bestQuizScore >= 500,
    },
    {
      id: 'm-master',
      title: 'Chinh phục Hóa học 7',
      requirement: 'Hoàn thành đủ cả 5 chủ đề lý thuyết',
      unlocked: progress.completedTopics.length >= THEORY_TOPICS.length,
    },
  ];
}

const SUBSCRIPT_DIGITS: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
};

export function normalizeVietnamese(str: string): string {
  const plainDigits = str.replace(/[₀-₉]/g, (ch) => SUBSCRIPT_DIGITS[ch] ?? ch);
  return plainDigits
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

export function searchCurriculum(query: string, limit = 8): SearchResultItem[] {
  const q = normalizeVietnamese(query);
  if (!q) return [];

  const results: SearchResultItem[] = [];

  for (const topic of THEORY_TOPICS) {
    const hay = normalizeVietnamese(`${topic.title} ${topic.shortTitle} ${topic.summary}`);
    if (hay.includes(q)) {
      results.push({
        id: `topic-${topic.id}`,
        kind: 'topic',
        title: `Chủ đề ${topic.number}: ${topic.title}`,
        subtitle: `Lý thuyết & Mô phỏng · ${topic.durationMinutes} phút`,
        targetTab: 'theory',
        targetId: topic.id,
      });
    }
  }

  for (const el of ALL_118_ELEMENTS) {
    const hay = normalizeVietnamese(
      `${el.symbol} ${el.name} ${el.vietnameseNote ?? ''} z=${el.z}`
    );
    if (hay.includes(q)) {
      results.push({
        id: `el-${el.z}`,
        kind: 'element',
        title: `${el.symbol} — ${el.name}${el.vietnameseNote ? ` (${el.vietnameseNote})` : ''}`,
        subtitle: `Ô số ${el.z} · KLNT ${el.massDisplay} amu · Chu kì ${el.period}, Nhóm ${el.groupLabel}`,
        targetTab: 'theory',
        targetId: 'topic-2',
      });
    }
  }

  for (const ex of EXERCISES) {
    const hay = normalizeVietnamese(`${ex.title} ${ex.prompt} ${ex.topicLabel}`);
    if (hay.includes(q)) {
      results.push({
        id: `ex-${ex.id}`,
        kind: 'exercise',
        title: ex.title,
        subtitle: `Bài tập tự luyện · ${ex.topicLabel}`,
        targetTab: 'exercises',
        targetId: ex.topicId,
      });
    }
  }

  return results.slice(0, limit);
}
