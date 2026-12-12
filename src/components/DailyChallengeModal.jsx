import React, { useState } from 'react';
import { X, Zap, CheckCircle2, Flame } from 'lucide-react';
import { VOCAB_CARDS } from '../data/curriculum';
import { t, tVocab } from '../data/languages';
import AudioButton from './AudioButton';

export default function DailyChallengeModal({ isOpen, onClose, langCode, onCompleteChallenge }) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [daySeed] = useState(() => new Date().getDate());

  if (!isOpen) return null;

  const wordA = VOCAB_CARDS[daySeed % 8];
  const wrongA = VOCAB_CARDS[(daySeed + 2) % 8];
  const wrongB = VOCAB_CARDS[(daySeed + 5) % 8];

  const questions = [
    {
      type: 'audio',
      audioText: wordA.swedish,
      prompt: `Listen and pick the meaning in your language:`,
      options: [
        { label: tVocab(wordA.id, langCode), correct: true },
        { label: tVocab(wrongA.id, langCode), correct: false },
        { label: tVocab(wrongB.id, langCode), correct: false },
      ],
    },
    {
      type: 'v2',
      prompt: 'Quick V2 Check: "Idag ___ jag svenska i 15 minuter."',
      options: [
        { label: 'studerar (Verb in position 2!)', correct: true },
        { label: 'jag studerar', correct: false },
        { label: 'att studera', correct: false },
      ],
    },
    {
      type: 'life',
      prompt: 'At Ica checkout, the cashier asks: "Vill du ha kvitto?" What do you say?',
      options: [
        { label: 'Ja, tack! (or "Nej, det är bra tack.")', correct: true },
        { label: 'Jag bor i en lägenhet.', correct: false },
        { label: 'Tryck 2 för recept.', correct: false },
      ],
    },
  ];

  const current = questions[step];

  const handleChoose = (idx, isCorrect) => {
    if (picked !== null) return;
    setPicked(idx);
    if (isCorrect) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (step < questions.length - 1) {
      setStep((s) => s + 1);
      setPicked(null);
    } else {
      setFinished(true);
      onCompleteChallenge(30);
    }
  };

  const handleResetClose = () => {
    setStep(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="60-Second Daily Challenge">
      <div className="modal-card" style={{ maxWidth: '540px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Zap size={20} color="var(--amber)" />
            <h2 style={{ margin: 0, fontSize: '19px', color: 'var(--navy)' }}>60-Second Daily Challenge</h2>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={handleResetClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {!finished ? (
          <div>
            <div className="progress-track progress-track-light" style={{ marginBottom: '14px' }}>
              <div
                className="progress-fill progress-fill-green"
                style={{ width: `${Math.round(((step + 1) / questions.length) * 100)}%` }}
              />
            </div>

            <span className="tag" style={{ marginBottom: '10px' }}>
              {step + 1} / {questions.length}
            </span>

            {current.audioText && (
              <div style={{ padding: '14px', borderRadius: '12px', background: 'var(--navy-soft)', marginBottom: '12px', textAlign: 'center' }}>
                <AudioButton text={current.audioText} langCode={langCode} />
              </div>
            )}

            <div style={{ fontWeight: 700, fontSize: '16px', marginBottom: '12px' }}>{current.prompt}</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {current.options.map((opt, idx) => {
                let cls = 'option-btn';
                if (picked !== null) {
                  if (opt.correct) cls += ' correct';
                  else if (picked === idx) cls += ' wrong';
                }
                return (
                  <button
                    key={opt.label}
                    type="button"
                    className={cls}
                    onClick={() => handleChoose(idx, opt.correct)}
                  >
                    <span>{opt.label}</span>
                    {picked !== null && opt.correct && <CheckCircle2 size={17} color="var(--green)" />}
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ color: current.options[picked].correct ? 'var(--green)' : 'var(--amber)' }}>
                  {current.options[picked].correct ? t(langCode, 'correctMsg') : t(langCode, 'tryAgainMsg')}
                </strong>
                <button type="button" className="btn btn-primary btn-sm" onClick={handleNext}>
                  {step < questions.length - 1 ? t(langCode, 'nextItem') : 'Claim +30 XP!'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '16px 8px' }}>
            <div style={{ width: '58px', height: '58px', borderRadius: '999px', background: 'var(--amber-soft)', color: '#c87a14', display: 'grid', placeItems: 'center', margin: '0 auto 12px' }}>
              <Flame size={30} />
            </div>
            <h3 style={{ margin: '0 0 6px', fontSize: '22px', color: 'var(--navy)' }}>
              Daily Goal Complete! +30 XP
            </h3>
            <p style={{ margin: '0 0 18px', color: 'var(--text-muted)', fontSize: '14.5px' }}>
              You scored {score}/{questions.length} today and protected your Swedish streak! Come back tomorrow to unlock more SFI D mastery.
            </p>
            <button type="button" className="btn btn-primary" onClick={handleResetClose}>
              Keep Learning
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
