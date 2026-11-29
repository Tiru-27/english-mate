import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  BookOpen, CheckCircle2, ChevronRight, Flame, Home, Languages,
  Library, Menu, PenLine, Play, Search, Settings, Star,
  Target, Trophy, UserRound, Volume2, X,
} from "lucide-react";
import { ALPHABET_DATA } from "@/data/alphabet";
import { VOCABULARY_DATA, VOCAB_CATEGORIES } from "@/data/vocabulary";
import { WRITING_EXERCISES, countWords } from "@/data/writing";
import { GRAMMAR_TOPICS } from "@/data/grammar";
import { LEARNING_PATH_30_DAYS } from "@/data/learningPath";
import { useProgress, type LearnerProgress } from "@/lib/progress";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EnglishSoundsModule } from "@/components/EnglishSoundsModule";

export const Route = createFileRoute("/")({
  component: Index,
});

type Section = "home" | "alphabet" | "sounds" | "vocabulary" | "reading" | "writing" | "grammar" | "practice" | "progress";

const NAV: { id: Section; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "alphabet", label: "Alphabet", icon: Languages },
  { id: "sounds", label: "English Sounds", icon: Volume2 },
  { id: "vocabulary", label: "Vocabulary", icon: Library },
  { id: "reading", label: "Reading", icon: BookOpen },
  { id: "writing", label: "Writing", icon: PenLine },
  { id: "grammar", label: "Grammar", icon: Star },
  { id: "practice", label: "Practice", icon: Trophy },
  { id: "progress", label: "Progress", icon: Target },
];

const PASSAGES = [
  { id: "reading-1", title: "My Family", level: "Level 1", telugu: "నా కుటుంబం", time: "2 min", text: ["I have a small family.", "My father is a teacher.", "My mother is a homemaker.", "I have one brother.", "We live together happily."], meanings: "family - కుటుంబం · father - నాన్న · mother - అమ్మ · brother - సోదరుడు", questions: ["How many brothers does the writer have?", "What is the father's job?"], answers: [["One", "Two", "Three"], ["Doctor", "Teacher", "Farmer"]], correct: [0, 1] },
  { id: "reading-2", title: "My Morning", level: "Level 1", telugu: "నా ఉదయం", time: "2 min", text: ["I wake up at six.", "I wash my face.", "Then I eat breakfast.", "I go to school at eight."], meanings: "wake - మెలకవటం · wash - కడగడం · breakfast - అల్పాహారం · school - పాఠశాల", questions: ["What time does the writer wake up?", "When does the writer go to school?"], answers: [["Six", "Seven", "Eight"], ["Seven", "Eight", "Nine"]], correct: [0, 1] },
  { id: "reading-3", title: "A Rainy Day", level: "Level 2", telugu: "వర్షపు రోజు", time: "3 min", text: ["It was raining this morning.", "Ravi took an umbrella.", "He walked carefully to school.", "His shoes became wet.", "At home, he dried his shoes and rested."], meanings: "rain - వర్షం · umbrella - గొడుగు · carefully - జాగ్రత్తగా · wet - తడిగా", questions: ["What did Ravi take?", "What happened to his shoes?"], answers: [["A bag", "An umbrella", "A book"], ["They became wet", "They broke", "They became clean"]], correct: [1, 0] },
];

function Index() {
  const [section, setSection] = useState<Section>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const { progress, hydrated, streak, todayCount, todayWordsCount, toggleLetterLearned, completeSoundLetter, completeSoundLesson, recordSoundQuiz, toggleWordLearned, toggleBookmarkWord, completeReading, saveWritingAnswer, completeGrammar, recordQuizAttempt, toggleDayCompleted, resetProgress, updateProfile } = useProgress();

  const navigate = (next: Section) => {
    setSection(next);
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[248px] border-r border-border bg-card px-4 py-5 lg:block">
        <Sidebar navigate={navigate} section={section} progress={progress} />
      </aside>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button className="absolute inset-0 bg-foreground/20" aria-label="Close menu" onClick={() => setMenuOpen(false)} />
          <aside className="relative h-full w-[280px] bg-card px-4 py-5 shadow-xl">
            <div className="mb-3 flex justify-end"><button className="rounded-lg p-2" onClick={() => setMenuOpen(false)}><X className="h-5 w-5" /></button></div>
            <Sidebar navigate={navigate} section={section} progress={progress} />
          </aside>
        </div>
      )}

      <main className="min-w-0 lg:col-start-2">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card/95 px-4 backdrop-blur lg:px-8">
          <button className="rounded-lg border border-border p-2 lg:hidden" onClick={() => setMenuOpen(true)}><Menu className="h-5 w-5" /></button>
          <div className="hidden text-sm font-medium text-muted-foreground lg:block">{NAV.find((n) => n.id === section)?.label}</div>
          <div className="ml-auto flex items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-full bg-warning/15 px-3 py-1.5 text-sm font-semibold text-warning-foreground"><Flame className="h-4 w-4" />{streak} day streak</div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{progress.displayName.charAt(0).toUpperCase()}</div>
          </div>
        </header>
        <div className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">
          {hydrated && section === "home" && <HomeView navigate={navigate} progress={progress} todayCount={todayCount} todayWordsCount={todayWordsCount} />}
          {hydrated && section === "alphabet" && <AlphabetView learned={progress.learnedLetters} toggle={toggleLetterLearned} />}
          {hydrated && section === "sounds" && <EnglishSoundsModule progress={progress} streak={streak} completeLetter={completeSoundLetter} completeLesson={completeSoundLesson} recordQuiz={recordSoundQuiz} />}
          {hydrated && section === "vocabulary" && <VocabularyView progress={progress} toggleWord={toggleWordLearned} toggleBookmark={toggleBookmarkWord} />}
          {hydrated && section === "reading" && <ReadingView progress={progress} complete={completeReading} />}
          {hydrated && section === "writing" && <WritingView progress={progress} save={saveWritingAnswer} />}
          {hydrated && section === "grammar" && <GrammarView progress={progress} complete={completeGrammar} />}
          {hydrated && section === "practice" && <PracticeView record={recordQuizAttempt} />}
          {hydrated && section === "progress" && <ProgressView progress={progress} streak={streak} reset={resetProgress} updateProfile={updateProfile} toggleDay={toggleDayCompleted} />}
        </div>
      </main>
    </div>
  );
}

function AlphabetView({ learned, toggle }: { learned: string[]; toggle: (letter: string) => void }) {
  const [filter, setFilter] = useState<"all" | "vowels" | "consonants">("all");
  const letters = ALPHABET_DATA.filter((item) => filter === "all" || (filter === "vowels" ? item.isVowel : !item.isVowel));
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-2xl font-black">Alphabet (A–Z)</p><p className="text-sm text-muted-foreground">Letters, pronunciation and example words · అక్షరాలు</p></div><div className="flex gap-2">{(["all","vowels","consonants"] as const).map((value) => <button key={value} onClick={() => setFilter(value)} className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize ${filter === value ? "bg-primary text-primary-foreground" : "bg-muted"}`}>{value}</button>)}</div></div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">{letters.map((item) => {
        const done = learned.includes(item.letter);
        return <button key={item.letter} onClick={() => toggle(item.letter)} className={`card-soft relative p-4 text-left transition hover:-translate-y-0.5 ${done ? "border-success/50" : ""}`}><span className={`absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full ${done ? "bg-success text-success-foreground" : "border border-border"}`}>{done && <CheckCircle2 className="h-3.5 w-3.5" />}</span><div className="flex items-baseline gap-1"><span className="text-4xl font-black text-primary">{item.letter}</span><span className="text-xl text-muted-foreground">{item.lower}</span></div><p className="mt-3 font-bold">{item.word}</p><p className="text-sm text-primary">{item.teluguWord}</p><p className="mt-2 text-xs text-muted-foreground">{item.pronunciation}</p></button>;
      })}</div>
    </div>
  );
}

function VocabularyView({ progress, toggleWord, toggleBookmark }: { progress: LearnerProgress; toggleWord: (id: string) => void; toggleBookmark: (id: string) => void }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [index, setIndex] = useState(0);
  const words = useMemo(() => VOCABULARY_DATA.filter((word) => (category === "All" || word.category === category) && (!search || `${word.word} ${word.telugu}`.toLowerCase().includes(search.toLowerCase()))), [category, search]);
  const safeIndex = words.length ? Math.min(index, words.length - 1) : 0;
  const word = words[safeIndex];
  return (
    <div className="space-y-5">
      <div><p className="text-2xl font-black">Vocabulary</p><p className="text-sm text-muted-foreground">{VOCABULARY_DATA.length} beginner words · తెలుగు meanings</p></div>
      <div className="relative"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input value={search} onChange={(e) => { setSearch(e.target.value); setIndex(0); }} className="rounded-xl pl-9" placeholder="Search English or Telugu..." /></div>
      <div className="flex gap-2 overflow-x-auto pb-1">{["All", ...VOCAB_CATEGORIES].map((item) => <button key={item} onClick={() => { setCategory(item); setIndex(0); }} className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold ${category === item ? "bg-primary text-primary-foreground" : "bg-muted"}`}>{item}</button>)}</div>
      {word ? <div className="card-soft mx-auto max-w-2xl p-5 sm:p-8"><div className="flex items-start justify-between"><span className="rounded-full bg-lavender px-3 py-1 text-xs font-bold text-primary">{word.category}</span><button onClick={() => toggleBookmark(word.id)} className={`rounded-lg p-2 ${progress.bookmarkedWords.includes(word.id) ? "bg-warning/20 text-warning-foreground" : "bg-muted"}`}><Star className="h-4 w-4" /></button></div><div className="py-8 text-center"><p className="text-4xl font-black text-primary">{word.word}</p><p className="mt-2 text-xl text-foreground">{word.telugu}</p><p className="mt-2 text-sm text-muted-foreground">/{word.pronunciation}/</p></div><div className="rounded-2xl bg-lavender-soft p-4"><p className="font-semibold">{word.example}</p><p className="mt-1 text-sm text-muted-foreground">{word.exampleTelugu}</p></div><div className="mt-5 flex items-center justify-between"><Button variant="outline" onClick={() => setIndex((safeIndex - 1 + words.length) % words.length)} className="rounded-xl">Previous</Button><span className="text-xs text-muted-foreground">{safeIndex + 1} / {words.length}</span><Button onClick={() => toggleWord(word.id)} className="rounded-xl">{progress.learnedWords.includes(word.id) ? "Learned ✓" : "Mark as learned"}</Button></div></div> : <div className="card-soft p-10 text-center text-muted-foreground">No words found. Try another search.</div>}
    </div>
  );
}

function Sidebar({ navigate, section, progress }: { navigate: (section: Section) => void; section: Section; progress: LearnerProgress }) {
  return (
    <>
      <button onClick={() => navigate("home")} className="mb-7 flex items-center gap-3 px-2 text-left">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-lg font-black text-primary-foreground">E</div>
        <div><p className="font-display text-lg font-black leading-none">EnglishMate</p><p className="mt-1 text-xs text-muted-foreground">English + Telugu</p></div>
      </button>
      <nav className="space-y-1">
        {NAV.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => navigate(id)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${section === id ? "bg-primary text-primary-foreground shadow-soft" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
            <Icon className="h-4.5 w-4.5" />{label}
          </button>
        ))}
      </nav>
      <button onClick={() => navigate("progress")} className="mt-6 w-full rounded-xl border border-border bg-lavender-soft p-3 text-left">
        <div className="flex items-center gap-2"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10"><UserRound className="h-4 w-4 text-primary" /></div><div><p className="text-sm font-bold">{progress.displayName}</p><p className="text-xs text-muted-foreground capitalize">{progress.level.replaceAll("-", " ")}</p></div></div>
      </button>
    </>
  );
}

function ProgressRing({ value, label, color = "text-primary" }: { value: number; label: string; color?: string }) {
  return <div className="text-center"><div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full border-[6px] border-lavender ${color}`}><span className="text-sm font-black">{value}%</span></div><p className="mt-2 text-xs font-semibold text-muted-foreground">{label}</p></div>;
}

function ReadingView({ progress, complete }: { progress: LearnerProgress; complete: (id: string, score: number, total: number) => void }) {
  const [active, setActive] = useState(PASSAGES[0]!.id);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const passage = PASSAGES.find((item) => item.id === active)!;
  const submitted = progress.readingScores[passage.id];
  const choose = (qi: number, ai: number) => setAnswers((prev) => ({ ...prev, [qi]: ai }));
  const submit = () => {
    const score = passage.questions.reduce((sum, _, qi) => sum + (answers[qi] === passage.correct[qi] ? 1 : 0), 0);
    complete(passage.id, score, passage.questions.length);
  };
  return <div className="space-y-5"><div><p className="text-2xl font-black">Reading</p><p className="text-sm text-muted-foreground">Simple stories with Telugu meanings</p></div><div className="grid gap-5 lg:grid-cols-[220px_1fr]"><div className="space-y-2">{PASSAGES.map((item) => <button key={item.id} onClick={() => { setActive(item.id); setAnswers({}); }} className={`card-soft w-full p-3 text-left ${active === item.id ? "border-primary" : ""}`}><p className="text-sm font-bold">{item.title}</p><p className="mt-1 text-xs text-muted-foreground">{item.level} · {item.time}</p></button>)}</div><article className="card-soft p-5 sm:p-7"><div className="flex flex-wrap items-start justify-between gap-3"><div><span className="rounded-full bg-lavender px-3 py-1 text-xs font-bold text-primary">{passage.level}</span><h2 className="mt-3 text-2xl font-black">{passage.title}</h2><p className="text-sm text-primary">{passage.telugu}</p></div><span className="text-xs text-muted-foreground">{passage.time}</span></div><div className="my-5 space-y-2 rounded-2xl bg-lavender-soft p-4">{passage.text.map((line, i) => <p key={i}>{line}</p>)}</div><p className="text-sm"><span className="font-bold">Telugu meanings:</span> {passage.meanings}</p><div className="mt-6 space-y-4">{passage.questions.map((question, qi) => <div key={question} className="rounded-xl border border-border p-4"><p className="font-bold">{qi + 1}. {question}</p><div className="mt-3 grid gap-2 sm:grid-cols-3">{passage.answers[qi]?.map((answer, ai) => <button key={answer} onClick={() => choose(qi, ai)} className={`rounded-lg border px-3 py-2 text-sm ${answers[qi] === ai ? "border-primary bg-lavender-soft" : "border-border"}`}>{answer}</button>)}</div></div>)}</div>{submitted && <div className="mt-5 rounded-xl bg-success/10 p-4 text-sm font-bold text-success">Score: {submitted.score}/{submitted.total}</div>}<Button onClick={submit} className="mt-5 rounded-xl">Submit answers</Button></article></div></div>;
}

function WritingView({ progress, save }: { progress: LearnerProgress; save: (id: string, answer: string, markComplete?: boolean) => void }) {
  const [active, setActive] = useState(WRITING_EXERCISES[0]!.id);
  const [answer, setAnswer] = useState("");
  const exercise = WRITING_EXERCISES.find((item) => item.id === active) ?? WRITING_EXERCISES[0]!;
  const saved = progress.writingAnswers[exercise.id] ?? "";
  return <div className="space-y-5"><div><p className="text-2xl font-black">Writing</p><p className="text-sm text-muted-foreground">Build confidence from letters to paragraphs</p></div><div className="grid gap-5 lg:grid-cols-[220px_1fr]"><div className="space-y-2">{WRITING_EXERCISES.slice(0, 12).map((item) => <button key={item.id} onClick={() => { setActive(item.id); setAnswer(progress.writingAnswers[item.id] ?? ""); }} className={`card-soft w-full p-3 text-left ${active === item.id ? "border-primary" : ""}`}><p className="text-xs font-bold text-primary">{item.levelName}</p><p className="mt-1 text-sm font-bold">{item.title}</p></button>)}</div><div className="card-soft p-5 sm:p-7"><span className="rounded-full bg-lavender px-3 py-1 text-xs font-bold text-primary">Level {exercise.level}</span><h2 className="mt-3 text-xl font-black">{exercise.title}</h2><p className="mt-2 text-sm">{exercise.instructions}</p><p className="mt-1 text-sm text-primary">{exercise.teluguExplanation}</p><div className="mt-5 rounded-xl bg-lavender-soft p-4"><p className="text-xs font-bold text-muted-foreground">Example answer</p><p className="mt-1 whitespace-pre-line text-sm">{exercise.exampleAnswer}</p></div>{exercise.type === "missing-letters" && <div className="mt-5 space-y-2">{exercise.missingItems?.map((item) => <div key={item.prompt} className="flex items-center justify-between rounded-lg border border-border p-3"><div><p className="font-bold">{item.prompt}</p><p className="text-xs text-muted-foreground">{item.teluguHint}</p></div><span className="text-xs text-muted-foreground">Answer: {item.answer}</span></div>)}</div>}<textarea value={answer || saved} onChange={(e) => setAnswer(e.target.value)} className="mt-5 min-h-36 w-full rounded-xl border border-input bg-card p-4 text-sm outline-none focus:ring-2 focus:ring-ring" placeholder="Write your answer here..." /><div className="mt-3 flex items-center justify-between"><span className="text-xs text-muted-foreground">{countWords(answer || saved)} words</span><Button onClick={() => save(exercise.id, answer || saved)} className="rounded-xl">Save answer</Button></div></div></div></div>;
}

function GrammarView({ progress, complete }: { progress: LearnerProgress; complete: (id: string, score: number, total: number) => void }) {
  const [active, setActive] = useState(GRAMMAR_TOPICS[0]!.id);
  const [selected, setSelected] = useState<Record<number, number>>({});
  const topic = GRAMMAR_TOPICS.find((item) => item.id === active)!;
  const submitted = progress.grammarScores[topic.id];
  const submit = () => { const score = topic.questions.reduce((sum, question, i) => sum + (selected[i] === question.correctIndex ? 1 : 0), 0); complete(topic.id, score, topic.questions.length); };
  return <div className="space-y-5"><div><p className="text-2xl font-black">Grammar</p><p className="text-sm text-muted-foreground">Simple rules and practice with Telugu explanations</p></div><div className="grid gap-5 lg:grid-cols-[220px_1fr]"><div className="space-y-2">{GRAMMAR_TOPICS.map((item) => <button key={item.id} onClick={() => { setActive(item.id); setSelected({}); }} className={`card-soft w-full p-3 text-left ${active === item.id ? "border-primary" : ""}`}><p className="text-xs text-primary">{item.number}</p><p className="text-sm font-bold">{item.title}</p></button>)}</div><div className="card-soft p-5 sm:p-7"><h2 className="text-xl font-black">{topic.title} <span className="text-sm font-normal text-primary">({topic.teluguTitle})</span></h2><p className="mt-3 text-sm">{topic.explanationEn}</p><p className="mt-1 text-sm text-primary">{topic.explanationTe}</p><div className="mt-5 grid gap-3 sm:grid-cols-2">{topic.examples.map((example) => <div key={example.en} className="rounded-xl bg-lavender-soft p-4"><p className="text-sm font-semibold">{example.en}</p><p className="mt-1 text-xs text-muted-foreground">{example.te}</p></div>)}</div><div className="mt-6 space-y-4">{topic.questions.map((question, qi) => <div key={question.question} className="rounded-xl border border-border p-4"><p className="font-bold">{qi + 1}. {question.question}</p><div className="mt-3 grid gap-2 sm:grid-cols-2">{question.options.map((option, oi) => <button key={option} onClick={() => setSelected((prev) => ({ ...prev, [qi]: oi }))} className={`rounded-lg border px-3 py-2 text-sm ${selected[qi] === oi ? "border-primary bg-lavender-soft" : "border-border"}`}>{option}</button>)}</div>{submitted && <p className="mt-2 text-xs text-muted-foreground">{question.explanationEn} · {question.explanationTe}</p>}</div>)}</div>{submitted && <div className="mt-5 rounded-xl bg-success/10 p-4 text-sm font-bold text-success">Score: {submitted.score}/{submitted.total}</div>}<Button onClick={submit} className="mt-5 rounded-xl">Submit practice</Button></div></div></div>;
}

function PracticeView({ record }: { record: (type: string, score: number, total: number) => void }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const questions = VOCABULARY_DATA.slice(0, 10).map((word, i) => ({ prompt: `What does "${word.word}" mean?`, options: [word.telugu, VOCABULARY_DATA[(i + 3) % 10]!.telugu, VOCABULARY_DATA[(i + 7) % 10]!.telugu], correct: 0 }));
  const question = questions[index]!;
  const answer = () => { if (selected === null) return; const isCorrect = selected === question.correct; if (isCorrect) setScore((value) => value + 1); if (index === questions.length - 1) { const finalScore = score + (isCorrect ? 1 : 0); setFinished(true); record("Mixed vocabulary practice", finalScore, questions.length); } else { setIndex((value) => value + 1); setSelected(null); } };
  if (finished) return <div className="mx-auto max-w-xl card-soft p-8 text-center"><Trophy className="mx-auto h-12 w-12 text-warning" /><h2 className="mt-4 text-2xl font-black">Practice complete!</h2><p className="mt-2 text-lg">Your score: <span className="font-black text-primary">{score}/{questions.length}</span></p><Button onClick={() => { setIndex(0); setScore(0); setSelected(null); setFinished(false); }} className="mt-5 rounded-xl">Try again</Button></div>;
  return <div className="mx-auto max-w-2xl space-y-5"><div><p className="text-2xl font-black">Practice Quiz</p><p className="text-sm text-muted-foreground">Question {index + 1} of {questions.length}</p></div><div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-all" style={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div><div className="card-soft p-6"><p className="text-xl font-black">{question.prompt}</p><div className="mt-5 grid gap-3">{question.options.map((option, i) => <button key={option} onClick={() => setSelected(i)} className={`rounded-xl border p-4 text-left ${selected === i ? "border-primary bg-lavender-soft" : "border-border"}`}>{option}</button>)}</div><Button onClick={answer} disabled={selected === null} className="mt-5 w-full rounded-xl">{index === questions.length - 1 ? "Finish quiz" : "Next question"}</Button></div></div>;
}

function ProgressView({ progress, streak, reset, updateProfile, toggleDay }: { progress: LearnerProgress; streak: number; reset: () => void; updateProfile: (patch: Partial<Pick<LearnerProgress, "displayName" | "level" | "dailyGoal">>) => void; toggleDay: (day: number) => void }) {
  const [name, setName] = useState(progress.displayName);
  const completed = progress.completedReadings.length + progress.completedWritings.length + progress.completedGrammar.length;
  const percent = Math.round((progress.completedDays.length / 30) * 100);
  return <div className="space-y-6"><div><p className="text-2xl font-black">Learning Progress</p><p className="text-sm text-muted-foreground">Your achievements and 30-day learning path</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><ProgressRing value={percent} label="30-day path" /><ProgressRing value={Math.min(100, progress.learnedWords.length)} label="Words learned" /><ProgressRing value={progress.completedReadings.length * 10} label="Reading" /><ProgressRing value={progress.completedWritings.length * 10} label="Writing" /></div><div className="grid gap-5 lg:grid-cols-[1fr_320px]"><div className="card-soft p-5"><p className="font-black">30-Day Learning Path</p><div className="mt-4 grid gap-2 sm:grid-cols-2">{LEARNING_PATH_30_DAYS.map((day) => <button key={day.day} onClick={() => toggleDay(day.day)} className={`flex items-center gap-3 rounded-xl border p-3 text-left ${progress.completedDays.includes(day.day) ? "border-success/50 bg-success/10" : "border-border"}`}><div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-black ${progress.completedDays.includes(day.day) ? "bg-success text-success-foreground" : "bg-lavender text-primary"}`}>{day.day}</div><div className="min-w-0"><p className="truncate text-sm font-bold">{day.title}</p><p className="truncate text-xs text-muted-foreground">{day.teluguTitle}</p></div></button>)}</div></div><div className="space-y-4"><div className="card-soft p-5"><p className="font-black">Profile</p><div className="mt-4 space-y-3"><label className="text-xs font-bold text-muted-foreground">Display name</label><Input value={name} onChange={(e) => setName(e.target.value)} /><label className="block text-xs font-bold text-muted-foreground">Daily goal</label><select value={progress.dailyGoal} onChange={(e) => updateProfile({ dailyGoal: Number(e.target.value) })} className="w-full rounded-xl border border-input bg-card p-2.5 text-sm"><option value={2}>2 activities/day</option><option value={3}>3 activities/day</option><option value={5}>5 activities/day</option></select><Button onClick={() => updateProfile({ displayName: name.trim() || "Learner" })} className="w-full rounded-xl">Save profile</Button></div></div><div className="card-soft p-5"><p className="font-black">Activity summary</p><div className="mt-3 space-y-2 text-sm"><p className="flex justify-between"><span>Streak</span><b>{streak} days</b></p><p className="flex justify-between"><span>Completed activities</span><b>{completed}</b></p><p className="flex justify-between"><span>Quiz attempts</span><b>{progress.quizHistory.length}</b></p></div></div><Button variant="outline" onClick={() => { if (window.confirm("Reset all EnglishMate progress?")) reset(); }} className="w-full rounded-xl border-destructive text-destructive">Reset progress</Button></div></div></div>;
}

function HomeView({ navigate, progress, todayCount, todayWordsCount }: { navigate: (section: Section) => void; progress: LearnerProgress; todayCount: number; todayWordsCount: number }) {
  const goalProgress = Math.min(100, Math.round((todayCount / progress.dailyGoal) * 100));
  const totalCompleted = progress.completedReadings.length + progress.completedWritings.length + progress.completedGrammar.length;
  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl bg-lavender-gradient p-5 sm:p-8">
        <div className="relative z-10 max-w-xl">
          <p className="mb-2 text-sm font-bold text-primary">Ready to learn today? (ఈరోజు నేర్చుకుందాం!)</p>
          <h1 className="font-display text-2xl font-black sm:text-4xl">Welcome, {progress.displayName}! 👋</h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">Continue your English journey one small step at a time.</p>
          <Button onClick={() => navigate("alphabet")} className="mt-5 rounded-xl"><Play className="mr-2 h-4 w-4" />Continue Learning</Button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { icon: Target, label: "Daily goal", value: `${todayCount}/${progress.dailyGoal}`, sub: "activities", progress: goalProgress, color: "bg-primary" },
          { icon: CheckCircle2, label: "Lessons completed", value: String(totalCompleted), sub: "learning activities", progress: Math.min(100, totalCompleted * 4), color: "bg-success" },
          { icon: Library, label: "Words learned", value: String(progress.learnedWords.length), sub: "vocabulary", progress: Math.min(100, progress.learnedWords.length), color: "bg-chart-5" },
          { icon: Flame, label: "Daily streak", value: "Keep going", sub: "come back daily", progress: 50, color: "bg-warning" },
        ].map(({ icon: Icon, label, value, sub, progress: pct, color }) => (
          <div key={label} className="card-soft p-4"><div className="flex items-start justify-between"><div><p className="text-xs font-semibold text-muted-foreground">{label}</p><p className="mt-1 text-xl font-black">{value}</p><p className="text-xs text-muted-foreground">{sub}</p></div><div className="rounded-xl bg-lavender p-2.5"><Icon className="h-5 w-5 text-primary" /></div></div><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted"><div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} /></div></div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="card-soft p-5"><div className="mb-4 flex items-center justify-between"><div><p className="text-lg font-black">Today's lesson</p><p className="text-xs text-muted-foreground">Recommended for you</p></div><span className="rounded-full bg-lavender px-3 py-1 text-xs font-bold text-primary">Day 1</span></div>
          <button onClick={() => navigate("alphabet")} className="group flex w-full items-center gap-4 rounded-2xl border border-border p-4 text-left transition hover:border-primary/40 hover:bg-lavender-soft"><div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-2xl font-black text-primary-foreground">Aa</div><div className="min-w-0 flex-1"><p className="font-bold">Alphabet Basics</p><p className="mt-1 text-sm text-muted-foreground">Learn A–Z letters and example words.</p></div><ChevronRight className="h-5 w-5 text-primary transition group-hover:translate-x-1" /></button>
        </div>
        <div className="card-soft p-5"><div className="flex items-center justify-between"><p className="font-black">Daily word</p><span className="text-xs font-semibold text-primary">{todayWordsCount}/10 today</span></div><div className="mt-4 rounded-2xl bg-lavender-soft p-4"><p className="text-2xl font-black text-primary">{VOCABULARY_DATA[0]?.word}</p><p className="mt-1 text-sm text-muted-foreground">{VOCABULARY_DATA[0]?.telugu}</p><p className="mt-3 text-sm">{VOCABULARY_DATA[0]?.example}</p></div></div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <button onClick={() => navigate("reading")} className="card-soft flex items-center gap-4 p-5 text-left transition hover:-translate-y-0.5"><div className="rounded-2xl bg-lavender p-3"><BookOpen className="h-6 w-6 text-primary" /></div><div><p className="font-black">Read a story</p><p className="text-sm text-muted-foreground">Improve understanding</p></div></button>
        <button onClick={() => navigate("writing")} className="card-soft flex items-center gap-4 p-5 text-left transition hover:-translate-y-0.5"><div className="rounded-2xl bg-lavender p-3"><PenLine className="h-6 w-6 text-primary" /></div><div><p className="font-black">Practice writing</p><p className="text-sm text-muted-foreground">Build sentences and paragraphs</p></div></button>
      </div>
    </div>
  );
}
