import React, { useState, useEffect } from 'react';
import { Award, Clock, RotateCcw, CheckCircle2, AlertTriangle, Lock } from 'lucide-react';
import { MOCK_EXAM_QUESTIONS } from '../data/curriculum';
import AudioButton from './AudioButton';

export default function MockExamModule({ langCode, onAwardXp, onNavigate, isPro = false, onOpenPaywall }) {
  const [started, setStarted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(600); // 10 min mini mock
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!started || submitted) return undefined;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started, submitted]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const visibleQuestions = isPro ? MOCK_EXAM_QUESTIONS : MOCK_EXAM_QUESTIONS.slice(0, 5);

  const score = visibleQuestions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const pct = Math.round((score / visibleQuestions.length) * 100);

  const handleSubmit = () => {
    setSubmitted(true);
    onAwardXp(score * 10);
  };

  const handleReset = () => {
    setAnswers({});
    setSecondsLeft(600);
    setSubmitted(false);
    setStarted(true);
  };

  if (!started) {
    return (
      <div className="card" style={{ maxWidth: '760px', margin: '0 auto', textAlign: 'center', padding: '36px 24px' }}>
        <span className="tag tag-amber" style={{ marginBottom: '12px' }}>Original Mini Simulator</span>
        <h2 style={{ margin: '0 0 10px', fontSize: '26px', color: 'var(--navy)' }}>
          SFI D Readiness Mock Test (10 Minutes)
        </h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '580px', margin: '0 auto 22px', fontSize: '15px' }}>
          Test yourself across original Grammar (V2), Vocabulary, Reading, Listening, and Writing Register questions.
          See whether you are ready for SFI Course D or need more foundation practice first.
        </p>
        <button type="button" className="btn btn-primary" onClick={() => setStarted(true)}>
          Start Timed Mock Test
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div className="card" style={{ padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Award size={20} color="var(--navy)" />
          <strong style={{ fontSize: '17px' }}>SFI D Mini Mock Exam</strong>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span className="tag tag-amber">
            <Clock size={14} /> {mins}:{secs}
          </span>
          <button type="button" className="btn btn-ghost btn-sm" onClick={handleReset}>
            <RotateCcw size={14} /> Restart
          </button>
        </div>
      </div>

      {submitted && (
        <div
          className="card"
          style={{
            background: pct >= 65 ? 'var(--green-soft)' : 'var(--amber-soft)',
            borderColor: pct >= 65 ? '#a7dfc0' : '#f1cf95',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '20px' }}>
                {pct >= 65 ? <CheckCircle2 size={22} color="var(--green)" /> : <AlertTriangle size={22} color="var(--amber)" />}
                <span>Result: {score} / {visibleQuestions.length} ({pct}%)</span>
              </div>
              <p style={{ margin: '6px 0 0', fontSize: '14.5px' }}>
                {pct >= 80
                  ? 'Strong SFI D Readiness (C–A indicator)! Keep practicing timed Writing & Speaking discussions.'
                  : pct >= 55
                    ? 'Approaching SFI D Pass (E–C indicator). Review V2 word order and do 2 more Reading/Listening tasks.'
                    : 'Foundation Stage: Do not worry! Spend 1–2 weeks in Track 1 & Track 2 first, then retake this mock.'}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate('path')}>
                Go to Zero-to-D Path
              </button>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleReset}>
                Try Again
              </button>
            </div>
          </div>
        </div>
      )}

      {visibleQuestions.map((q, idx) => {
        const picked = answers[q.id];
        return (
          <div key={q.id} className="card">
            <span className="tag" style={{ marginBottom: '8px' }}>{q.section}</span>

            {q.passage && (
              <div className="passage-box" style={{ marginBottom: '12px', fontSize: '14.5px' }}>
                {q.passage}
              </div>
            )}

            {q.audioScript && (
              <div style={{ marginBottom: '12px', padding: '12px', borderRadius: '12px', background: 'var(--navy-soft)' }}>
                <AudioButton text={q.audioScript} langCode={langCode} compact />
              </div>
            )}

            <div style={{ fontWeight: 700, marginBottom: '10px', fontSize: '15.5px' }}>
              {idx + 1}. {q.question}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {q.options.map((opt, oIdx) => {
                let cls = 'option-btn';
                if (submitted) {
                  if (oIdx === q.correctIndex) cls += ' correct';
                  else if (oIdx === picked) cls += ' wrong';
                } else if (picked === oIdx) {
                  cls += ' selected';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={submitted}
                    className={cls}
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                  >
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {submitted && (
              <div style={{ marginTop: '10px', fontSize: '13.5px', color: 'var(--text-muted)' }}>
                <strong>Explanation:</strong> {q.explain}
              </div>
            )}
          </div>
        );
      })}

      {!isPro && (
        <div className="card" style={{ borderColor: '#f1cf95', background: 'var(--amber-soft)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Lock size={19} color="#8f5306" />
            <div>
              <strong style={{ color: '#6b3f04' }}>Free Preview (5 of {MOCK_EXAM_QUESTIONS.length} questions)</strong>
              <div style={{ fontSize: '13.5px', color: '#7a4405' }}>
                Unlock all {MOCK_EXAM_QUESTIONS.length} timed SFI D mock questions with LättSFI Pro.
              </div>
            </div>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenPaywall?.()}>
            Unlock Full Mock Exam
          </button>
        </div>
      )}

      {!submitted && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-primary" onClick={handleSubmit}>
            Submit Mock Test & See Readiness Score
          </button>
        </div>
      )}
    </div>
  );
}
