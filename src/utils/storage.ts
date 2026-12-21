export interface StudyProgress {
  completedTopics: string[];
  completedExercises: string[];
  bookmarkedExercises: string[];
  bestQuizScore: number;
  bestMatchingSeconds: number | null;
  bestFormulaScore: number;
  totalStars: number;
}

const STORAGE_KEY = 'hoahoc7_progress_v1';

export const DEFAULT_PROGRESS: StudyProgress = {
  completedTopics: [],
  completedExercises: [],
  bookmarkedExercises: [],
  bestQuizScore: 0,
  bestMatchingSeconds: null,
  bestFormulaScore: 0,
  totalStars: 0,
};

export function loadProgress(): StudyProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : [],
      completedExercises: Array.isArray(parsed.completedExercises) ? parsed.completedExercises : [],
      bookmarkedExercises: Array.isArray(parsed.bookmarkedExercises) ? parsed.bookmarkedExercises : [],
      bestQuizScore: typeof parsed.bestQuizScore === 'number' ? parsed.bestQuizScore : 0,
      bestMatchingSeconds:
        typeof parsed.bestMatchingSeconds === 'number' ? parsed.bestMatchingSeconds : null,
      bestFormulaScore: typeof parsed.bestFormulaScore === 'number' ? parsed.bestFormulaScore : 0,
      totalStars: typeof parsed.totalStars === 'number' ? parsed.totalStars : 0,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: StudyProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota or private mode storage errors
  }
}
