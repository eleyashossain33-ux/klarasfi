import React, { useState, useEffect } from 'react';
import { Award, Clock, RotateCcw, CheckCircle2, AlertTriangle, Lock, BarChart3 } from 'lucide-react';
import {
  MOCK_EXAM_QUESTIONS,
  READING_TASKS,
  LISTENING_TASKS,
  WRITING_TASKS,
  SPEAKING_TASKS,
  VOCAB_CARDS,
} from '../data/curriculum';
import { SWEDEN_SOCIETY_MODULES } from '../data/proMasterPack';
import AudioButton from './AudioButton';

const MOCK_TRACKS = [
  {
    id: 'kurs-b',
    label: 'Kurs B (8 Qs)',
    title: 'SFI Kurs B Readiness Mock (6 Min)',
    subtitle: 'Core everyday vocabulary, V2 basics, and simple reading & listening checks.',
    slice: [0, 8],
    durationSec: 360,
  },
  {
    id: 'kurs-c',
    label: 'Kurs C (8 Qs)',
    title: 'SFI Kurs C Readiness Mock (6 Min)',
    subtitle: 'Public notices, verb tenses, everyday Sweden, and polite workplace register.',
    slice: [8, 16],
    durationSec: 360,
  },
  {
    id: 'kurs-d',
    label: 'Kurs D (24 Qs)',
    title: 'Full SFI Kurs D Mock Exam (15 Min)',
    subtitle: 'All 24 original questions across Grammar (V2, BIFF), Vocabulary, Reading, Listening, Writing Register & Sweden Society.',
    slice: [0, 24],
    durationSec: 900,
  },
];

export default function MockExamModule({
  langCode,
  onAwardXp,
  onNavigate,
  isPro = false,
  onOpenPaywall,
  completedIds = [],
  readinessPct = 0,
  xp = 0,
  streak = 1,
}) {
  const [trackId, setTrackId] = useState('kurs-d');
  const [started, setStarted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(900);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showReportCard, setShowReportCard] = useState(false);

  const activeTrack = MOCK_TRACKS.find((item) => item.id === trackId) || MOCK_TRACKS[2];
  const trackQuestions = MOCK_EXAM_QUESTIONS.slice(activeTrack.slice[0], activeTrack.slice[1]);
  const freeLimit = Math.ceil(trackQuestions.length / 2);
  const visibleQuestions = isPro ? trackQuestions : trackQuestions.slice(0, freeLimit);

  const selectTrack = (tr) => {
    setTrackId(tr.id);
    setSecondsLeft(tr.durationSec);
    setAnswers({});
    setSubmitted(false);
  };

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

  const score = visibleQuestions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const pct = Math.round((score / visibleQuestions.length) * 100);

  const readingQIds = READING_TASKS.flatMap((item) => item.questions.map((q) => q.id));
  const listeningQIds = LISTENING_TASKS.flatMap((item) => item.questions.map((q) => q.id));
  const skillBars = [
    {
      label: 'Läsa (Reading)',
      done: readingQIds.filter((id) => completedIds.includes(id)).length,
      total: readingQIds.length,
    },
    {
      label: 'Höra (Listening)',
      done: listeningQIds.filter((id) => completedIds.includes(id)).length,
      total: listeningQIds.length,
    },
    {
      label: 'Skriva (Writing)',
      done: WRITING_TASKS.filter((item) => completedIds.includes(item.id)).length,
      total: WRITING_TASKS.length,
    },
    {
      label: 'Tala (Speaking)',
      done: SPEAKING_TASKS.filter((item) => completedIds.includes(item.id)).length,
      total: SPEAKING_TASKS.length,
    },
    {
      label: 'Ord & Samhälle (Vocab & Society)',
      done:
        VOCAB_CARDS.filter((w) => completedIds.includes(`vocab-${w.id}`)).length +
        SWEDEN_SOCIETY_MODULES.filter((m) => completedIds.includes(m.id)).length,
      total: VOCAB_CARDS.length + SWEDEN_SOCIETY_MODULES.length,
    },
  ];

  const reportCardEl = showReportCard && (
    <div className="card" style={{ padding: '18px', borderColor: '#c9d9ee', background: '#f8fbff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: '17px', color: 'var(--navy)' }}>
            Skolverket 5-Skill Readiness Report Card
          </div>
          <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
            Overall Readiness: <strong>{readinessPct}%</strong> • {xp} XP • {streak}-Day Streak
          </div>
        </div>
        <span className={`tag ${readinessPct >= 70 ? 'tag-green' : 'tag-amber'}`}>
          {readinessPct >= 70 ? 'Godkänt (G) Ready' : 'Building toward Godkänt (G)'}
        </span>
      </div>

      <div style={{ display: 'grid', gap: '10px' }}>
        {skillBars.map((skill) => {
          const barPct = skill.total > 0 ? Math.round((skill.done / skill.total) * 100) : 0;
          return (
            <div key={skill.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13.5px', fontWeight: 600, marginBottom: '4px' }}>
                <span>{skill.label}</span>
                <span>{skill.done}/{skill.total} ({barPct}%)</span>
              </div>
              <div style={{ height: '8px', borderRadius: '999px', background: '#e3ebf5', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${barPct}%`,
                    height: '100%',
                    borderRadius: '999px',
                    background: barPct >= 70 ? 'var(--green)' : 'var(--navy)',
                    transition: 'width 0.3s ease',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const handleSubmit = () => {
    setSubmitted(true);
    onAwardXp(score * 10);
  };

  const handleReset = () => {
    setAnswers({});
    setSecondsLeft(activeTrack.durationSec);
    setSubmitted(false);
    setStarted(true);
  };

  if (!started) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '780px', margin: '0 auto' }}>
        <div className="card" style={{ textAlign: 'center', padding: '28px 20px' }}>
          <span className="tag tag-amber" style={{ marginBottom: '12px' }}>Original Exam Simulator</span>
          <h2 style={{ margin: '0 0 10px', fontSize: '24px', color: 'var(--navy)' }}>
            {activeTrack.title}
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '580px', margin: '0 auto 16px', fontSize: '15px' }}>
            {activeTrack.subtitle}
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
            {MOCK_TRACKS.map((tr) => (
              <button
                key={tr.id}
                type="button"
                className={`btn btn-sm ${tr.id === activeTrack.id ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => selectTrack(tr)}
              >
                {tr.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <button type="button" className="btn btn-primary" onClick={() => setStarted(true)}>
              Start {activeTrack.label} Mock
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowReportCard((v) => !v)}
            >
              <BarChart3 size={16} />
              <span>{showReportCard ? 'Hide Report Card' : '5-Skill Report Card'}</span>
            </button>
          </div>
        </div>

        {reportCardEl}

        {/* Official Skolverket Pass Roadmap Guide */}
        <div className="card" style={{ background: '#f8fbff', borderColor: '#bfd4e6' }}>
          <h3 style={{ margin: '0 0 10px', fontSize: '17px', color: 'var(--navy)' }}>
            How Passing SFI Actually Works (Skolverket Guide)
          </h3>
          <div style={{ display: 'grid', gap: '8px', fontSize: '13.5px', color: 'var(--text)' }}>
            <div>
              <strong>• Two Grades Only (G / IG):</strong> Official SFI only uses <em>Godkänt (G — Pass)</em> or <em>Icke godkänt (IG — Fail)</em>, not A–F.
            </div>
            <div>
              <strong>• Mandatory National Tests:</strong> Taken at the end of <strong>Kurs B, C, and D</strong> (Kurs A has teacher assessment). The full test takes ~4–5 hours across <strong>Läsa, Höra, Skriva, Tala</strong> (often split across days).
            </div>
            <div>
              <strong>• 5 Graded Areas:</strong> Your teacher combines exam results + classwork across <em>Reading, Listening, Speaking (Individual + Partner Interaction),</em> and <em>Writing</em> to award <strong>Godkänt (G)</strong>.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div className="card" style={{ padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Award size={20} color="var(--navy)" />
          <strong style={{ fontSize: '17px' }}>{activeTrack.label} Mock</strong>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span className="tag tag-amber">
            <Clock size={14} /> {mins}:{secs}
          </span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowReportCard((v) => !v)}
          >
            <BarChart3 size={14} /> Report Card
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={handleReset}>
            <RotateCcw size={14} /> Restart
          </button>
        </div>
      </div>

      {reportCardEl}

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
                {pct >= 75
                  ? 'Strong Godkänt (G) Indicator! Keep practicing timed Writing & Speaking discussions.'
                  : pct >= 55
                    ? 'Borderline Godkänt (G). Review V2 word order and complete 2 more Reading/Listening tasks.'
                    : 'Icke godkänt (IG) Practice Stage — do not worry! Spend 1–2 weeks in Kurs A–B lessons first, then retake this mock.'}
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

      {!isPro && trackQuestions.length > visibleQuestions.length && (
        <div className="card" style={{ borderColor: '#f1cf95', background: 'var(--amber-soft)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Lock size={19} color="#8f5306" />
            <div>
              <strong style={{ color: '#6b3f04' }}>50% Free Preview ({visibleQuestions.length} of {trackQuestions.length} questions)</strong>
              <div style={{ fontSize: '13.5px', color: '#7a4405' }}>
                Unlock all 24 Mock Questions across Kurs B, C &amp; D in LättSFI Pro.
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
