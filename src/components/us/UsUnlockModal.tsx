import React, { useState } from 'react';
import { Heart, Sparkles, X, ArrowRight, CheckCircle2, Lock } from 'lucide-react';

interface UsUnlockModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUnlocked: () => void;
}

interface QuizStep {
  id: number;
  eyebrow: string;
  question: string;
  placeholder: string;
  hints: string[];
  accepted: string[];
  successLine: string;
}

const QUIZ_STEPS: QuizStep[] = [
  {
    id: 1,
    eyebrow: 'Question 1 of 2 · The Origin',
    question: "what movie turned naadia into rathu's chellamma?",
    placeholder: 'type the film title...',
    hints: [
      "i guess i'll see u at the movies",
      "here's to the fools who dream",
      'city of stars!'
    ],
    accepted: ['la la land', 'lalaland'],
    successLine: 'of course you knew immediately. city of stars, always.'
  },
  {
    id: 2,
    eyebrow: 'Question 2 of 2 · The Final Lock',
    question: 'who loves who more?',
    placeholder: 'think carefully...',
    hints: [
      'george orwell',
      'animal farm',
      'all love is equal but some love more than others'
    ],
    accepted: ['equal', 'same', 'both', 'nobody', 'neither', 'equally', 'no one', 'noone'],
    successLine: 'correct answer unlocked. (even if rathu still secretly thinks he wins.)'
  }
];

function normalizeAnswer(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/['’".,!?;:\-_/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const UsUnlockModal: React.FC<UsUnlockModalProps> = ({
  isOpen,
  onClose,
  onUnlocked
}) => {
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [inputValue, setInputValue] = useState<string>('');
  const [wrongAttempts, setWrongAttempts] = useState<number>(0);
  const [stepSolved, setStepSolved] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!isOpen) return null;

  const currentStep = QUIZ_STEPS[stepIdx];
  const revealedHintsCount = stepSolved
    ? currentStep.hints.length
    : Math.min(wrongAttempts, currentStep.hints.length);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (stepSolved) return;

    const cleaned = normalizeAnswer(inputValue);
    if (!cleaned) return;

    const isCorrect = currentStep.accepted.some((ans) => cleaned === ans);

    if (isCorrect) {
      setStepSolved(true);
      setFeedback(null);
    } else {
      const nextWrong = wrongAttempts + 1;
      setWrongAttempts(nextWrong);
      setFeedback(
        nextWrong === 1
          ? 'not quite chellamma — here’s a little hint...'
          : nextWrong === 2
          ? 'close! unlocking hint #2 for you...'
          : 'okay final hint — if you’re still stuck, text rathu 🤭'
      );
    }
  };

  const handleAdvance = () => {
    if (stepIdx < QUIZ_STEPS.length - 1) {
      setStepIdx(stepIdx + 1);
      setInputValue('');
      setWrongAttempts(0);
      setStepSolved(false);
      setFeedback(null);
    } else {
      onUnlocked();
    }
  };

  const handleCloseReset = () => {
    setStepIdx(0);
    setInputValue('');
    setWrongAttempts(0);
    setStepSolved(false);
    setFeedback(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-2xl flex items-center justify-center p-4"
      onClick={handleCloseReset}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Us secret unlock quiz"
        className="relative max-w-md w-full rounded-3xl p-6 sm:p-8 space-y-6 overflow-hidden border border-pink-400/30 shadow-[0_24px_80px_rgba(244,114,182,0.18)]"
        style={{
          background:
            'linear-gradient(160deg, rgba(22, 7, 16, 0.98) 0%, rgba(7, 2, 5, 0.99) 100%)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Soft Rose Ambient Glow */}
        <div
          className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl pointer-events-none opacity-30"
          style={{
            background: 'radial-gradient(circle, #f472b6 0%, #db2777 45%, transparent 75%)'
          }}
        />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 relative z-10">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-pink-500/15 border border-pink-400/30 text-pink-300 font-tabular text-[10px] uppercase tracking-widest">
              <Lock className="w-3 h-3" />
              <span>Secret Vault · {currentStep.eyebrow}</span>
            </div>
            <h3 className="font-editorial text-2xl sm:text-3xl text-pink-50 pt-1 leading-snug">
              {currentStep.question}
            </h3>
          </div>

          <button
            onClick={handleCloseReset}
            className="p-2 rounded-full bg-white/[0.06] hover:bg-pink-500/20 text-pink-200/70 hover:text-pink-100 transition-colors shrink-0"
            aria-label="Close secret quiz"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step Progress Dots */}
        <div className="flex items-center gap-2 relative z-10">
          {QUIZ_STEPS.map((s, idx) => (
            <div
              key={s.id}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                idx < stepIdx || (idx === stepIdx && stepSolved)
                  ? 'bg-pink-400 shadow-[0_0_12px_rgba(244,114,182,0.7)]'
                  : idx === stepIdx
                  ? 'bg-pink-400/45'
                  : 'bg-white/10'
              }`}
            />
          ))}
        </div>

        {/* Answer Form */}
        {!stepSolved ? (
          <form onSubmit={handleSubmit} className="space-y-3 relative z-10">
            <input
              type="text"
              autoFocus
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={currentStep.placeholder}
              className="w-full px-4 py-3.5 rounded-2xl bg-black/60 border border-pink-400/25 focus:border-pink-400 text-sm text-pink-50 placeholder:text-pink-200/35 outline-none transition-all"
            />

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-400 hover:from-pink-400 hover:to-rose-300 text-black font-semibold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-[0_8px_24px_rgba(244,114,182,0.3)] cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-black/80" />
              <span>Unlock Answer</span>
            </button>

            {feedback && (
              <p className="text-xs text-pink-300/90 text-center italic pt-1">{feedback}</p>
            )}
          </form>
        ) : (
          <div className="space-y-4 relative z-10">
            <div className="p-4 rounded-2xl bg-pink-500/15 border border-pink-400/40 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-pink-300 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-editorial text-lg text-pink-50">
                  {currentStep.successLine}
                </p>
              </div>
            </div>

            <button
              onClick={handleAdvance}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-400 hover:from-pink-400 hover:to-rose-300 text-black font-semibold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-[0_10px_28px_rgba(244,114,182,0.35)] cursor-pointer"
            >
              <span>{stepIdx === 0 ? 'Next Question' : 'Open Us <3'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Hint Ladder (shows progressively on wrong tries, AND reveals ALL hints once solved!) */}
        {revealedHintsCount > 0 && (
          <div className="p-4 rounded-2xl bg-black/50 border border-pink-400/20 space-y-2.5 relative z-10">
            <div className="flex items-center gap-1.5 text-pink-300 font-tabular text-[10px] uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {stepSolved
                  ? 'The hints you didn’t even need 💌'
                  : `Hints Unlocked (${revealedHintsCount}/${currentStep.hints.length})`}
              </span>
            </div>

            <div className="space-y-1.5">
              {currentStep.hints.slice(0, revealedHintsCount).map((hint, idx) => (
                <div
                  key={hint}
                  className="flex items-baseline gap-2 text-xs text-pink-100/90"
                >
                  <span className="font-tabular text-[10px] text-pink-400 shrink-0">
                    0{idx + 1}.
                  </span>
                  <span className="font-editorial italic text-sm">"{hint}"</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
