import { useState } from "react";
import { BookOpen, PenLine, Sparkles, CheckCircle2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useProgress, type LearningLevel } from "@/lib/progress";

const LEVELS: { value: LearningLevel; title: string; telugu: string; desc: string }[] = [
  {
    value: "absolute-beginner",
    title: "Absolute Beginner",
    telugu: "పూర్తిగా కొత్తవారు",
    desc: "Start with A–Z alphabets, basic words, and very simple sentences.",
  },
  {
    value: "beginner",
    title: "Beginner",
    telugu: "ప్రాథమిక స్థాయి",
    desc: "Know letters and a few words. Ready for short paragraphs and writing.",
  },
  {
    value: "elementary",
    title: "Elementary",
    telugu: "కొంత పరిచయం ఉంది",
    desc: "Can read simple English. Focus on stories, grammar, and paragraph writing.",
  },
];

export function OnboardingModal() {
  const { progress, hydrated, updateProfile } = useProgress();
  const [name, setName] = useState("");
  const [level, setLevel] = useState<LearningLevel>("absolute-beginner");
  const [dailyGoal, setDailyGoal] = useState(3);

  const open = hydrated && !progress.onboardingCompleted;

  function handleStart() {
    updateProfile({
      displayName: name.trim() || "Learner",
      level,
      dailyGoal,
      onboardingCompleted: true,
    });
  }

  return (
    <Dialog open={open}>
      <DialogContent className="max-w-lg rounded-2xl p-6 sm:p-7 [&>button]:hidden">
        <DialogHeader>
          <div className="mb-2 inline-flex w-fit items-center gap-2 rounded-full bg-lavender px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            English + తెలుగు
          </div>
          <DialogTitle className="text-2xl font-bold text-foreground">
            Welcome to EnglishMate!
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Learn English Reading and Writing step by step with simple Telugu explanations.
            <span className="mt-1 block text-foreground/80">
              సులభమైన తెలుగు వివరణలతో ఇంగ్లీష్ చదవడం మరియు రాయడం నేర్చుకోండి.
            </span>
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 space-y-5">
          <div className="grid grid-cols-2 gap-3 rounded-xl bg-lavender-soft p-3 text-xs">
            <div className="flex items-start gap-2">
              <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <p className="font-semibold text-foreground">Reading</p>
                <p className="text-muted-foreground">30 stories with Telugu meanings</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <PenLine className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <p className="font-semibold text-foreground">Writing</p>
                <p className="text-muted-foreground">Guided exercises from A–Z to paragraphs</p>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="onboarding-name">Your Name (మీ పేరు)</Label>
            <Input
              id="onboarding-name"
              placeholder="e.g., Ravi, Lakshmi"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Choose your learning level (మీ స్థాయిని ఎంచుకోండి)</Label>
            <div className="space-y-2">
              {LEVELS.map((item) => {
                const selected = level === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setLevel(item.value)}
                    className={`flex w-full items-start justify-between rounded-xl border p-3 text-left transition-colors ${
                      selected
                        ? "border-primary bg-lavender-soft"
                        : "border-border bg-card hover:bg-muted/50"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {item.title}{" "}
                        <span className="font-normal text-primary">({item.telugu})</span>
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                    {selected && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Daily learning goal (రోజువారీ లక్ష్యం)</Label>
            <div className="grid grid-cols-3 gap-2">
              {[2, 3, 5].map((goal) => (
                <button
                  key={goal}
                  type="button"
                  onClick={() => setDailyGoal(goal)}
                  className={`rounded-xl border py-2 text-sm font-medium transition-colors ${
                    dailyGoal === goal
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:bg-muted"
                  }`}
                >
                  {goal} lessons/day
                </button>
              ))}
            </div>
          </div>

          <Button onClick={handleStart} className="w-full rounded-xl py-5 text-base font-semibold">
            Start Learning (నేర్చుకోవడం ప్రారంభించండి)
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}