import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";

export type LearningLevel = "absolute-beginner" | "beginner" | "elementary";

export interface QuizAttempt {
  id: string;
  type: string;
  score: number;
  total: number;
  date: string;
}

// Supabase-compatible state shape (maps 1:1 to profiles, lesson_progress, vocabulary_progress, writing_submissions, quiz_attempts)
export interface LearnerProgress {
  displayName: string;
  level: LearningLevel;
  dailyGoal: number; // lessons/activities per day
  onboardingCompleted: boolean;
  learnedLetters: string[];
  soundCompletedLetters: string[];
  soundCompletedLessons: string[];
  soundQuizCorrectAnswers: number;
  soundQuizMistakes: number;
  learnedWords: string[];
  bookmarkedWords: string[];
  completedReadings: string[];
  readingScores: Record<string, { score: number; total: number }>;
  completedWritings: string[];
  writingAnswers: Record<string, string>;
  completedGrammar: string[];
  grammarScores: Record<string, { score: number; total: number }>;
  quizHistory: QuizAttempt[];
  completedDays: number[];
  dailyActivity: Record<string, number>; // YYYY-MM-DD -> activity count
  todayWordsLearned: { date: string; ids: string[] };
  lastRoute: string;
}

const STORAGE_KEY = "englishmate_progress_v1";

const ENCOURAGEMENTS = [
  "Great job! You are improving every day! (చాలా బాగుంది! మీరు ప్రతిరోజూ మెరుగుపడుతున్నారు!)",
  "Well done! Keep practicing! (శభాష్! ఇలాగే సాధన చేయండి!)",
  "Awesome progress! You're doing wonderfully! (అద్భుతం! మీరు చాలా బాగా చేస్తున్నారు!)",
  "Nice work! One step closer to fluency! (మంచి పని! మీరు ఇంగ్లీష్‌కు మరింత దగ్గరయ్యారు!)",
];

export function getTodayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function createDefaultProgress(): LearnerProgress {
  return {
    displayName: "Learner",
    level: "absolute-beginner",
    dailyGoal: 3,
    onboardingCompleted: false,
    learnedLetters: [],
    soundCompletedLetters: [],
    soundCompletedLessons: [],
    soundQuizCorrectAnswers: 0,
    soundQuizMistakes: 0,
    learnedWords: [],
    bookmarkedWords: [],
    completedReadings: [],
    readingScores: {},
    completedWritings: [],
    writingAnswers: {},
    completedGrammar: [],
    grammarScores: {},
    quizHistory: [],
    completedDays: [],
    dailyActivity: {},
    todayWordsLearned: { date: "", ids: [] },
    lastRoute: "/alphabet",
  };
}

export function calculateStreak(dailyActivity: Record<string, number>, today = new Date()): number {
  let streak = 0;
  const cursor = new Date(today);
  const todayKey = getTodayKey(cursor);
  if (!dailyActivity[todayKey]) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (true) {
    const key = getTodayKey(cursor);
    if ((dailyActivity[key] ?? 0) > 0) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function getWeeklyActivity(dailyActivity: Record<string, number>, today = new Date()) {
  const days: { day: string; date: string; count: number }[] = [];
  const labels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = getTodayKey(d);
    days.push({
      day: labels[d.getDay()] ?? "",
      date: key,
      count: dailyActivity[key] ?? 0,
    });
  }
  return days;
}

interface ProgressContextValue {
  progress: LearnerProgress;
  hydrated: boolean;
  streak: number;
  todayCount: number;
  todayWordsCount: number;
  updateProfile: (
    patch: Partial<
      Pick<LearnerProgress, "displayName" | "level" | "dailyGoal" | "onboardingCompleted">
    >,
  ) => void;
  toggleLetterLearned: (letter: string) => void;
  completeSoundLetter: (letter: string) => void;
  completeSoundLesson: (lessonId: string) => void;
  recordSoundQuiz: (score: number, mistakes: number, total: number) => void;
  toggleWordLearned: (wordId: string) => void;
  toggleBookmarkWord: (wordId: string) => void;
  completeReading: (passageId: string, score: number, total: number) => void;
  saveWritingAnswer: (exerciseId: string, answer: string, markComplete?: boolean) => void;
  completeGrammar: (topicId: string, score: number, total: number) => void;
  recordQuizAttempt: (type: string, score: number, total: number) => void;
  toggleDayCompleted: (day: number) => void;
  setLastRoute: (route: string) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function bumpActivity(prev: LearnerProgress): Record<string, number> {
  const key = getTodayKey();
  return { ...prev.dailyActivity, [key]: (prev.dailyActivity[key] ?? 0) + 1 };
}

function pickEncouragement(seed: number): string {
  return ENCOURAGEMENTS[seed % ENCOURAGEMENTS.length] ?? ENCOURAGEMENTS[0]!;
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<LearnerProgress>(() => createDefaultProgress());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<LearnerProgress>;
        setProgress({ ...createDefaultProgress(), ...parsed });
      }
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore quota errors
    }
  }, [progress, hydrated]);

  const value = useMemo<ProgressContextValue>(() => {
    const todayKey = hydrated ? getTodayKey() : "";
    const streak = hydrated ? calculateStreak(progress.dailyActivity) : 0;
    const todayCount = todayKey ? (progress.dailyActivity[todayKey] ?? 0) : 0;
    const todayWordsCount =
      todayKey && progress.todayWordsLearned.date === todayKey
        ? progress.todayWordsLearned.ids.length
        : 0;

    return {
      progress,
      hydrated,
      streak,
      todayCount,
      todayWordsCount,
      updateProfile(patch) {
        setProgress((prev) => ({ ...prev, ...patch }));
      },
      toggleLetterLearned(letter) {
        setProgress((prev) => {
          const exists = prev.learnedLetters.includes(letter);
          const learnedLetters = exists
            ? prev.learnedLetters.filter((l) => l !== letter)
            : [...prev.learnedLetters, letter];
          if (!exists)
            toast.success(`Letter ${letter} learned! ${pickEncouragement(learnedLetters.length)}`);
          return {
            ...prev,
            learnedLetters,
            dailyActivity: exists ? prev.dailyActivity : bumpActivity(prev),
          };
        });
      },
      completeSoundLetter(letter) {
        setProgress((prev) => {
          if (prev.soundCompletedLetters.includes(letter)) return prev;
          toast.success(
            `${letter} sound lesson completed! ${pickEncouragement(prev.soundCompletedLetters.length)}`,
          );
          return {
            ...prev,
            soundCompletedLetters: [...prev.soundCompletedLetters, letter],
            soundCompletedLessons: prev.soundCompletedLessons.includes(`letter-${letter}`)
              ? prev.soundCompletedLessons
              : [...prev.soundCompletedLessons, `letter-${letter}`],
            dailyActivity: bumpActivity(prev),
          };
        });
      },
      completeSoundLesson(lessonId) {
        setProgress((prev) => {
          if (prev.soundCompletedLessons.includes(lessonId)) return prev;
          return {
            ...prev,
            soundCompletedLessons: [...prev.soundCompletedLessons, lessonId],
            dailyActivity: bumpActivity(prev),
          };
        });
      },
      recordSoundQuiz(score, mistakes, total) {
        setProgress((prev) => ({
          ...prev,
          soundQuizCorrectAnswers: prev.soundQuizCorrectAnswers + score,
          soundQuizMistakes: prev.soundQuizMistakes + mistakes,
          quizHistory: [
            {
              id: `${Date.now()}-sounds-${prev.quizHistory.length}`,
              type: "English Sounds Through Telugu",
              score,
              total,
              date: getTodayKey(),
            },
            ...prev.quizHistory,
          ].slice(0, 30),
          dailyActivity: bumpActivity(prev),
        }));
        toast.success(`Sound quiz finished: ${score}/${total}! ${pickEncouragement(score)}`);
      },
      toggleWordLearned(wordId) {
        setProgress((prev) => {
          const exists = prev.learnedWords.includes(wordId);
          const learnedWords = exists
            ? prev.learnedWords.filter((w) => w !== wordId)
            : [...prev.learnedWords, wordId];
          const today = getTodayKey();
          const prevTodayIds =
            prev.todayWordsLearned.date === today ? prev.todayWordsLearned.ids : [];
          const nextTodayIds = exists
            ? prevTodayIds.filter((id) => id !== wordId)
            : prevTodayIds.includes(wordId)
              ? prevTodayIds
              : [...prevTodayIds, wordId];
          if (!exists) toast.success(pickEncouragement(learnedWords.length));
          return {
            ...prev,
            learnedWords,
            todayWordsLearned: { date: today, ids: nextTodayIds },
            dailyActivity: exists ? prev.dailyActivity : bumpActivity(prev),
          };
        });
      },
      toggleBookmarkWord(wordId) {
        setProgress((prev) => {
          const exists = prev.bookmarkedWords.includes(wordId);
          const bookmarkedWords = exists
            ? prev.bookmarkedWords.filter((w) => w !== wordId)
            : [...prev.bookmarkedWords, wordId];
          toast.info(exists ? "Removed from bookmarks" : "Word bookmarked for review");
          return { ...prev, bookmarkedWords };
        });
      },
      completeReading(passageId, score, total) {
        setProgress((prev) => {
          const completedReadings = prev.completedReadings.includes(passageId)
            ? prev.completedReadings
            : [...prev.completedReadings, passageId];
          toast.success(
            `Reading completed (${score}/${total})! ${pickEncouragement(completedReadings.length)}`,
          );
          return {
            ...prev,
            completedReadings,
            readingScores: { ...prev.readingScores, [passageId]: { score, total } },
            dailyActivity: bumpActivity(prev),
          };
        });
      },
      saveWritingAnswer(exerciseId, answer, markComplete = true) {
        setProgress((prev) => {
          const completedWritings =
            markComplete && !prev.completedWritings.includes(exerciseId)
              ? [...prev.completedWritings, exerciseId]
              : prev.completedWritings;
          toast.success(`Writing saved! ${pickEncouragement(completedWritings.length)}`);
          return {
            ...prev,
            completedWritings,
            writingAnswers: { ...prev.writingAnswers, [exerciseId]: answer },
            dailyActivity: bumpActivity(prev),
          };
        });
      },
      completeGrammar(topicId, score, total) {
        setProgress((prev) => {
          const completedGrammar = prev.completedGrammar.includes(topicId)
            ? prev.completedGrammar
            : [...prev.completedGrammar, topicId];
          toast.success(
            `Grammar topic completed (${score}/${total})! ${pickEncouragement(completedGrammar.length)}`,
          );
          return {
            ...prev,
            completedGrammar,
            grammarScores: { ...prev.grammarScores, [topicId]: { score, total } },
            dailyActivity: bumpActivity(prev),
          };
        });
      },
      recordQuizAttempt(type, score, total) {
        setProgress((prev) => {
          const attempt: QuizAttempt = {
            id: `${Date.now()}-${prev.quizHistory.length}`,
            type,
            score,
            total,
            date: getTodayKey(),
          };
          toast.success(
            `Quiz finished: ${score}/${total}! ${pickEncouragement(prev.quizHistory.length)}`,
          );
          return {
            ...prev,
            quizHistory: [attempt, ...prev.quizHistory].slice(0, 30),
            dailyActivity: bumpActivity(prev),
          };
        });
      },
      toggleDayCompleted(day) {
        setProgress((prev) => {
          const exists = prev.completedDays.includes(day);
          const completedDays = exists
            ? prev.completedDays.filter((d) => d !== day)
            : [...prev.completedDays, day].sort((a, b) => a - b);
          if (!exists) toast.success(`Day ${day} completed! ${pickEncouragement(day)}`);
          return {
            ...prev,
            completedDays,
            dailyActivity: exists ? prev.dailyActivity : bumpActivity(prev),
          };
        });
      },
      setLastRoute(route) {
        setProgress((prev) => (prev.lastRoute === route ? prev : { ...prev, lastRoute: route }));
      },
      resetProgress() {
        const fresh = { ...createDefaultProgress(), onboardingCompleted: true };
        setProgress(fresh);
        toast.info("All learning progress has been reset.");
      },
    };
  }, [progress, hydrated]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside ProgressProvider");
  return ctx;
}
