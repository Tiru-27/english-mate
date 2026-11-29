import { useState } from "react";
import {
  CheckCircle2,
  Ear,
  GraduationCap,
  Headphones,
  Languages,
  Mic2,
  RotateCcw,
  Volume2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ENGLISH_SOUND_LETTERS,
  TELUGU_CONSONANTS,
  TELUGU_VOWELS,
  type EnglishSoundLetter,
} from "@/data/englishSounds";
import type { LearnerProgress } from "@/lib/progress";

type ModuleTab = "vowels" | "consonants" | "reference" | "practice" | "progress";
type QuizMode = "match" | "identify" | "listen" | "missing" | "daily";

interface SoundQuestion {
  prompt: string;
  options: string[];
  answer: string;
  audioText?: string;
  explanation: string;
}

interface EnglishSoundsModuleProps {
  progress: LearnerProgress;
  streak: number;
  completeLetter: (letter: string) => void;
  completeLesson: (lessonId: string) => void;
  recordQuiz: (score: number, mistakes: number, total: number) => void;
}

const TABS: { id: ModuleTab; label: string; telugu: string; icon: typeof Languages }[] = [
  { id: "vowels", label: "Vowels", telugu: "అచ్చులు", icon: Languages },
  { id: "consonants", label: "Consonants", telugu: "హల్లులు", icon: Languages },
  { id: "reference", label: "Telugu alphabet", telugu: "తెలుగు అక్షరాలు", icon: GraduationCap },
  { id: "practice", label: "Practice", telugu: "సాధన", icon: Ear },
  { id: "progress", label: "My progress", telugu: "నా అభ్యాసం", icon: CheckCircle2 },
];

const ALL_LETTERS = ENGLISH_SOUND_LETTERS;
const VOWELS = ALL_LETTERS.filter((item) => item.type === "vowel");
const CONSONANTS = ALL_LETTERS.filter((item) => item.type === "consonant");

function speak(text: string) {
  if (typeof window.speechSynthesis === "undefined") {
    window.alert("Audio pronunciation is not supported by this browser.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.78;
  window.speechSynthesis.speak(utterance);
}

function shuffle<T>(values: T[]): T[] {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j]!, result[i]!];
  }
  return result;
}

function optionsFor(answer: string, pool: string[]): string[] {
  return shuffle([
    answer,
    ...shuffle([...new Set(pool.filter((value) => value !== answer))]).slice(0, 3),
  ]);
}

function createQuestions(mode: QuizMode): SoundQuestion[] {
  const sample = shuffle(ALL_LETTERS).slice(0, 5);
  return sample.map((item, index) => {
    const kind =
      mode === "daily" ? (["match", "identify", "listen", "missing"] as const)[index % 4]! : mode;
    if (kind === "match") {
      const answer = item.teluguSounds.join(" / ");
      const soundOptions = ALL_LETTERS.map((letter) => letter.teluguSounds.join(" / "));
      return {
        prompt: `Which Telugu sound guide is shown for English ${item.letter}?`,
        options: optionsFor(answer, soundOptions),
        answer,
        explanation: `${item.letter} may use ${answer}. ${item.soundNotes}`,
      };
    }
    if (kind === "identify") {
      const answer = item.letter;
      return {
        prompt: `Which English letter lesson lists the sound guide “${item.teluguSounds.join(" / ")}”?`,
        options: optionsFor(
          answer,
          ALL_LETTERS.map((letter) => letter.letter),
        ),
        answer,
        explanation: `${item.letter}: ${item.soundNotes}`,
      };
    }
    if (kind === "listen") {
      const example = item.examples[0];
      return {
        prompt: "Listen to the example word, then choose its starting English letter.",
        options: optionsFor(
          item.letter,
          ALL_LETTERS.map((letter) => letter.letter),
        ),
        answer: item.letter,
        audioText: example.word,
        explanation: `${example.word} begins with ${item.letter}. Its Telugu-script guide is ${example.telugu}.`,
      };
    }

    const example = item.examples[index % item.examples.length]!;
    const letters = example.word.replace(/[^a-z]/gi, "").toUpperCase();
    const blankIndex = Math.min(letters.length - 1, Math.max(1, Math.floor(letters.length / 2)));
    const answer = letters[blankIndex] ?? item.letter;
    const blanked = `${letters.slice(0, blankIndex)}_ ${letters.slice(blankIndex + 1)}`.trim();
    return {
      prompt: `Fill in the missing letter: ${blanked}  (${example.telugu})`,
      options: optionsFor(answer, "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")),
      answer,
      explanation: `${example.word} is spelled ${letters}.`,
    };
  });
}

function SoundLetterCard({
  item,
  complete,
  isComplete,
  onSelect,
}: {
  item: EnglishSoundLetter;
  complete: () => void;
  isComplete: boolean;
  onSelect: () => void;
}) {
  return (
    <article
      className={`rounded-2xl border bg-card p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${isComplete ? "border-success/50" : "border-border"}`}
    >
      <button onClick={onSelect} className="w-full text-left">
        <div className="flex items-start justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-black text-primary">{item.letter}</span>
            <span className="text-xl text-muted-foreground">{item.lower}</span>
          </div>
          {isComplete && (
            <CheckCircle2 className="h-5 w-5 text-success" aria-label="Lesson completed" />
          )}
        </div>
        <p className="mt-2 text-sm font-bold text-foreground">{item.teluguSounds.join(" / ")}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {item.examples[0].word} · {item.examples[0].telugu}
        </p>
      </button>
      <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
        <button
          onClick={() => speak(item.examples[0].word)}
          className="flex items-center gap-1 text-xs font-semibold text-primary"
        >
          <Volume2 className="h-4 w-4" />
          Hear
        </button>
        <button
          onClick={complete}
          disabled={isComplete}
          className="text-xs font-semibold text-muted-foreground disabled:cursor-default disabled:text-success"
        >
          {isComplete ? "Completed" : "Mark learned"}
        </button>
      </div>
    </article>
  );
}

function LetterDetail({
  item,
  completed,
  complete,
}: {
  item: EnglishSoundLetter;
  completed: boolean;
  complete: () => void;
}) {
  return (
    <section className="rounded-3xl border border-primary/15 bg-gradient-to-br from-lavender-soft to-card p-5 shadow-sm sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-4xl font-black text-primary-foreground">
            {item.letter}
            {item.lower}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              {item.type === "vowel" ? "English vowel · అచ్చు" : "English consonant · హల్లు"}
            </p>
            <p className="mt-1 text-2xl font-black">{item.teluguSounds.join(" / ")}</p>
            <p className="text-xs text-muted-foreground">Approximate Telugu sound guide</p>
          </div>
        </div>
        <Button
          onClick={() => speak(item.examples.map((example) => example.word).join(". "))}
          variant="outline"
          className="rounded-xl"
        >
          <Volume2 className="mr-2 h-4 w-4" />
          Hear examples
        </Button>
      </div>
      <p className="mt-5 rounded-xl bg-card/80 p-4 text-sm leading-6">{item.soundNotes}</p>
      <div className="mt-4 rounded-xl border border-border bg-card/70 p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
          Mouth & tongue guidance
        </p>
        <p className="mt-1 text-sm leading-6">{item.mouthGuide}</p>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {item.examples.map((example) => (
          <div key={example.word} className="rounded-xl border border-border bg-card p-4">
            <p className="text-xl font-black">{example.word}</p>
            <p className="mt-1 text-lg font-bold text-primary">{example.telugu}</p>
            <p className="mt-1 text-xs text-muted-foreground">{example.sound}</p>
            <button
              onClick={() => speak(example.word)}
              className="mt-3 flex items-center gap-1 text-xs font-bold text-primary"
            >
              <Volume2 className="h-4 w-4" />
              Play audio
            </button>
          </div>
        ))}
      </div>
      <Button onClick={complete} disabled={completed} className="mt-5 rounded-xl">
        {completed ? "Lesson completed ✓" : "Mark this letter learned"}
      </Button>
    </section>
  );
}

export function EnglishSoundsModule({
  progress,
  streak,
  completeLetter,
  completeLesson,
  recordQuiz,
}: EnglishSoundsModuleProps) {
  const [tab, setTab] = useState<ModuleTab>("vowels");
  const [selectedLetter, setSelectedLetter] = useState("A");
  const [referenceLetter, setReferenceLetter] = useState("");
  const [quizMode, setQuizMode] = useState<QuizMode>("daily");
  const [questions, setQuestions] = useState<SoundQuestion[]>(() => createQuestions("daily"));
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [practiceLetter, setPracticeLetter] = useState("B");
  const selected = ALL_LETTERS.find((item) => item.letter === selectedLetter) ?? ALL_LETTERS[0]!;
  const practice = ALL_LETTERS.find((item) => item.letter === practiceLetter) ?? ALL_LETTERS[1]!;
  const question = questions[questionIndex];
  const completedLessons = progress.soundCompletedLessons.length;
  const completedLetters = progress.soundCompletedLetters.length;

  function startQuiz(mode: QuizMode) {
    setQuizMode(mode);
    setQuestions(createQuestions(mode));
    setQuestionIndex(0);
    setSelectedAnswer("");
    setAnswered(false);
    setScore(0);
    setMistakes(0);
    setQuizFinished(false);
  }

  function chooseAnswer(answer: string) {
    if (answered) return;
    setSelectedAnswer(answer);
    setAnswered(true);
    if (answer === question?.answer) setScore((value) => value + 1);
    else setMistakes((value) => value + 1);
  }

  function nextQuestion() {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex((value) => value + 1);
      setSelectedAnswer("");
      setAnswered(false);
      return;
    }
    const finalScore = score;
    const finalMistakes = mistakes;
    setQuizFinished(true);
    recordQuiz(finalScore, finalMistakes, questions.length);
    completeLesson(`quiz-${quizMode}`);
  }

  function finishPronunciationPractice() {
    completeLesson(`pronunciation-${practice.letter}`);
  }

  return (
    <div className="space-y-6">
      <header className="overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 p-5 text-white shadow-lg sm:p-8">
        <p className="text-sm font-bold text-white/80">English Sounds Through Telugu</p>
        <h1 className="mt-1 max-w-3xl text-2xl font-black leading-tight sm:text-3xl">
          తెలుగు అచ్చులు మరియు హల్లుల ద్వారా ఇంగ్లీష్ నేర్చుకుందాం
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-white/85">
          Hear, compare and practice English sounds with Telugu guides. Sound matches are
          approximate—English sounds and accents do not always match Telugu one-to-one.
        </p>
        <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold">
          <span className="rounded-full bg-white/15 px-3 py-1.5">26 English letters</span>
          <span className="rounded-full bg-white/15 px-3 py-1.5">
            {completedLetters}/26 letters learned
          </span>
          <span className="rounded-full bg-white/15 px-3 py-1.5">{streak} day streak</span>
        </div>
      </header>

      <nav className="flex gap-2 overflow-x-auto pb-1" aria-label="English sounds sections">
        {TABS.map(({ id, label, telugu, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold transition ${tab === id ? "bg-primary text-primary-foreground shadow-sm" : "border border-border bg-card text-muted-foreground hover:bg-lavender-soft"}`}
          >
            <Icon className="h-4 w-4" />
            {label}
            <span className="hidden text-xs opacity-80 sm:inline">· {telugu}</span>
          </button>
        ))}
      </nav>

      {tab === "vowels" && (
        <div className="space-y-5">
          <div>
            <h2 className="text-xl font-black">English vowels · అచ్చులు</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              A, E, I, O and U can have more than one sound. The word and accent matter.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {VOWELS.map((item) => (
              <SoundLetterCard
                key={item.letter}
                item={item}
                isComplete={progress.soundCompletedLetters.includes(item.letter)}
                complete={() => completeLetter(item.letter)}
                onSelect={() => setSelectedLetter(item.letter)}
              />
            ))}
          </div>
          <LetterDetail
            item={selected.type === "vowel" ? selected : VOWELS[0]!}
            completed={progress.soundCompletedLetters.includes(
              selected.type === "vowel" ? selected.letter : "A",
            )}
            complete={() => completeLetter(selected.type === "vowel" ? selected.letter : "A")}
          />
        </div>
      )}

      {tab === "consonants" && (
        <div className="space-y-5">
          <div>
            <h2 className="text-xl font-black">English consonants · హల్లులు</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              The 21 consonant letters and their approximate Telugu sound guides. Some letters have
              more than one sound.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {CONSONANTS.map((item) => (
              <SoundLetterCard
                key={item.letter}
                item={item}
                isComplete={progress.soundCompletedLetters.includes(item.letter)}
                complete={() => completeLetter(item.letter)}
                onSelect={() => setSelectedLetter(item.letter)}
              />
            ))}
          </div>
          <LetterDetail
            item={selected.type === "consonant" ? selected : CONSONANTS[0]!}
            completed={progress.soundCompletedLetters.includes(
              selected.type === "consonant" ? selected.letter : "B",
            )}
            complete={() => completeLetter(selected.type === "consonant" ? selected.letter : "B")}
          />
        </div>
      )}

      {tab === "reference" && (
        <ReferenceView selected={referenceLetter} select={setReferenceLetter} />
      )}

      {tab === "practice" && (
        <div className="space-y-5">
          <div>
            <h2 className="text-xl font-black">Interactive sound practice · శబ్ద సాధన</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Listen, match letters and sounds, fill a missing letter, or try a daily review quiz.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">
              {!quizFinished && question ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-lavender px-3 py-1 text-xs font-bold text-primary">
                      {questionIndex + 1} / {questions.length}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">
                      {score} correct · {mistakes} mistakes
                    </span>
                  </div>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }}
                    />
                  </div>
                  <p className="mt-6 text-lg font-black">{question.prompt}</p>
                  {question.audioText && (
                    <Button
                      onClick={() => speak(question.audioText!)}
                      variant="outline"
                      className="mt-4 rounded-xl"
                    >
                      <Headphones className="mr-2 h-4 w-4" />
                      Play “{question.audioText}”
                    </Button>
                  )}
                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    {question.options.map((option) => (
                      <button
                        key={option}
                        disabled={answered}
                        onClick={() => chooseAnswer(option)}
                        className={`rounded-xl border p-3 text-left text-sm font-semibold transition ${answered && option === question.answer ? "border-success bg-success/10 text-success" : answered && option === selectedAnswer ? "border-destructive bg-destructive/10 text-destructive" : selectedAnswer === option ? "border-primary bg-lavender-soft" : "border-border hover:border-primary/40"}`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  {answered && (
                    <div className="mt-4 rounded-xl bg-lavender-soft p-3 text-sm">
                      <p className="font-bold">
                        {selectedAnswer === question.answer
                          ? "Correct! బాగా చెప్పారు!"
                          : "Keep practicing! మళ్లీ ప్రయత్నించండి."}
                      </p>
                      <p className="mt-1 text-muted-foreground">{question.explanation}</p>
                    </div>
                  )}
                  {answered && (
                    <Button onClick={nextQuestion} className="mt-4 rounded-xl">
                      {questionIndex === questions.length - 1 ? "See results" : "Next question"}
                    </Button>
                  )}
                </>
              ) : (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-success" />
                  <h3 className="mt-4 text-2xl font-black">Quiz complete!</h3>
                  <p className="mt-2 text-muted-foreground">
                    Score: {score}/{questions.length} · Mistakes: {mistakes}
                  </p>
                  <p className="mt-1 text-sm text-primary">శబ్దాలను మళ్లీ విని సాధన కొనసాగించండి.</p>
                  <Button onClick={() => startQuiz(quizMode)} className="mt-5 rounded-xl">
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Try again
                  </Button>
                </div>
              )}
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl border border-border bg-card p-4">
                <p className="font-black">Choose a quiz</p>
                <div className="mt-3 grid gap-2">
                  {(
                    [
                      ["daily", "Daily revision", "రోజువారీ పునశ్చరణ"],
                      ["match", "Match English to Telugu", "అక్షరానికి ధ్వని జత చేయండి"],
                      ["identify", "Identify the letter", "ధ్వని నుంచి అక్షరం గుర్తించండి"],
                      ["listen", "Listen and choose", "విని అక్షరం ఎంచుకోండి"],
                      ["missing", "Fill the missing letter", "తప్పిపోయిన అక్షరం పూరించండి"],
                    ] as [QuizMode, string, string][]
                  ).map(([id, label, telugu]) => (
                    <button
                      key={id}
                      onClick={() => startQuiz(id)}
                      className={`rounded-xl border p-3 text-left ${quizMode === id ? "border-primary bg-lavender-soft" : "border-border"}`}
                    >
                      <p className="text-sm font-bold">{label}</p>
                      <p className="text-xs text-muted-foreground">{telugu}</p>
                    </button>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-lavender-soft p-4">
                <p className="font-black">Pronunciation practice</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Listen, repeat aloud, then mark your practice complete. Audio is spoken by your
                  browser.
                </p>
                <select
                  value={practiceLetter}
                  onChange={(event) => setPracticeLetter(event.target.value)}
                  className="mt-3 w-full rounded-lg border border-input bg-card p-2 text-sm"
                >
                  {ALL_LETTERS.map((item) => (
                    <option key={item.letter} value={item.letter}>
                      {item.letter} · {item.teluguSounds.join("/")}
                    </option>
                  ))}
                </select>
                <p className="mt-3 font-bold">
                  {practice.examples.map((item) => item.word).join(" · ")}
                </p>
                <Button
                  onClick={() => speak(practice.examples.map((item) => item.word).join(". "))}
                  variant="outline"
                  className="mt-3 w-full rounded-xl"
                >
                  <Volume2 className="mr-2 h-4 w-4" />
                  Listen and repeat
                </Button>
                <Button onClick={finishPronunciationPractice} className="mt-2 w-full rounded-xl">
                  <Mic2 className="mr-2 h-4 w-4" />I practiced this sound
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "progress" && (
        <div className="space-y-5">
          <div>
            <h2 className="text-xl font-black">Sound learning progress · అభ్యాస పురోగతి</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Your letter lessons, quizzes, practice and daily activity are saved on this device.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <ProgressCard
              label="Letters completed"
              value={`${completedLetters}/26`}
              percent={Math.round((completedLetters / 26) * 100)}
            />
            <ProgressCard
              label="Quiz answers correct"
              value={String(progress.soundQuizCorrectAnswers)}
              percent={
                progress.soundQuizCorrectAnswers
                  ? Math.min(100, progress.soundQuizCorrectAnswers * 10)
                  : 0
              }
            />
            <ProgressCard
              label="Mistakes to review"
              value={String(progress.soundQuizMistakes)}
              percent={
                progress.soundQuizMistakes ? Math.min(100, progress.soundQuizMistakes * 10) : 0
              }
            />
            <ProgressCard
              label="Lessons completed"
              value={String(completedLessons)}
              percent={Math.min(100, completedLessons * 5)}
            />
          </div>
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-warning/15 p-3">
                <span className="text-2xl">🔥</span>
              </div>
              <div>
                <p className="font-black">{streak} day learning streak</p>
                <p className="text-sm text-muted-foreground">
                  Practice a little each day to keep your sounds fresh.
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {ALL_LETTERS.map((item) => (
                <span
                  key={item.letter}
                  title={`${item.letter}: ${item.teluguSounds.join(" / ")}`}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold ${progress.soundCompletedLetters.includes(item.letter) ? "bg-success text-success-foreground" : "bg-muted text-muted-foreground"}`}
                >
                  {item.letter}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProgressCard({
  label,
  value,
  percent,
}: {
  label: string;
  value: string;
  percent: number;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <p className="text-xs font-semibold text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-black">{value}</p>
      <div className="mt-3 h-2 rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

function ReferenceView({
  selected,
  select,
}: {
  selected: string;
  select: (letter: string) => void;
}) {
  const matchingLetters = selected
    ? ALL_LETTERS.filter((item) => item.teluguSounds.some((sound) => sound.includes(selected)))
    : [];
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-black">Telugu alphabet reference · తెలుగు అక్షరమాల</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Tap any Telugu letter to see English sound lessons with a similar guide. Comparisons are
          approximate, not exact equivalents.
        </p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-lg font-black">Telugu అచ్చులు · Vowels</h3>
          <div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-5">
            {TELUGU_VOWELS.map((letter) => (
              <button
                key={letter}
                onClick={() => select(letter)}
                className={`rounded-xl border p-3 text-xl font-bold ${selected === letter ? "border-primary bg-lavender-soft text-primary" : "border-border hover:bg-muted"}`}
              >
                {letter}
              </button>
            ))}
          </div>
        </section>
        <section className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-lg font-black">Telugu హల్లులు · Consonants</h3>
          <div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-6">
            {TELUGU_CONSONANTS.map((letter) => (
              <button
                key={letter}
                onClick={() => select(letter)}
                className={`rounded-xl border p-3 text-lg font-bold ${selected === letter ? "border-primary bg-lavender-soft text-primary" : "border-border hover:bg-muted"}`}
              >
                {letter}
              </button>
            ))}
          </div>
        </section>
      </div>
      {selected && (
        <div className="rounded-2xl border border-primary/20 bg-lavender-soft p-5">
          <p className="font-bold">Approximate English sound lessons for “{selected}”</p>
          {matchingLetters.length ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {matchingLetters.map((item) => (
                <span
                  key={item.letter}
                  className="rounded-xl border border-border bg-card px-3 py-2 text-sm"
                >
                  <b>{item.letter}</b> {item.teluguSounds.join(" / ")}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">
              No direct sound guide is listed. Many English sounds do not have an exact Telugu
              equivalent.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
