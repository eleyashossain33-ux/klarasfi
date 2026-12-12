import React, { useState } from 'react';
import { Headphones, Eye, EyeOff, CheckCircle2, ChevronLeft, ChevronRight, Lock } from 'lucide-react';
import { LISTENING_TASKS } from '../data/curriculum';
import { t } from '../data/languages';
import AudioButton from './AudioButton';
import SwedishVoicePicker from './SwedishVoicePicker';

export default function ListeningModule({ langCode, onAwardXp, completedIds, markCompleted, isPro = false, onOpenPaywall }) {
  const [selectedId, setSelectedId] = useState(LISTENING_TASKS[0].id);
  const [showTranscript, setShowTranscript] = useState(false);
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const task = LISTENING_TASKS.find((l) => l.id === selectedId) || LISTENING_TASKS[0];
  const safeQIndex = Math.min(qIndex, task.questions.length - 1);
  const q = task.questions[safeQIndex];

  const handleSelect = (question, oIdx) => {
    setAnswers((prev) => ({ ...prev, [question.id]: oIdx }));
    if (oIdx === question.correctIndex && !completedIds.includes(question.id)) {
      markCompleted(question.id);
      onAwardXp(15);
    }
  };

  const picked = answers[q.id];
  const answered = picked !== undefined;
  const isCorrect = picked === q.correctIndex;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <SwedishVoicePicker />
      <div className="card" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Headphones size={20} color="var(--navy)" />
            <h2 style={{ margin: 0, fontSize: '19px' }}>{t(langCode, 'navListen')}</h2>
          </div>
          <span className="tag">Listen at 0.95x, then 0.75x if needed</span>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {LISTENING_TASKS.map((item, idx) => {
            const locked = idx > 2 && !isPro;
            return (
              <button
                key={item.id}
                type="button"
                className={`btn ${item.id === task.id ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                onClick={() => {
                  if (locked) {
                    onOpenPaywall?.();
                    return;
                  }
                  setSelectedId(item.id);
                  setShowTranscript(false);
                  setQIndex(0);
                }}
              >
                {locked && <Lock size={13} />}
                <span>{item.level}: {item.topic}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card">
          <span className="tag tag-amber" style={{ marginBottom: '10px' }}>{task.level}</span>
          <h3 style={{ margin: '0 0 8px', fontSize: '18px', color: 'var(--navy)' }}>{task.title}</h3>
          <p style={{ margin: '0 0 14px', fontSize: '14px', color: 'var(--text-muted)' }}>
            Tap Play below and answer the questions before revealing the Swedish transcript.
          </p>

          <div style={{ padding: '16px', borderRadius: '14px', background: 'var(--navy-soft)', marginBottom: '14px' }}>
            <AudioButton text={task.script} langCode={langCode} />
          </div>

          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setShowTranscript((v) => !v)}
          >
            {showTranscript ? <EyeOff size={15} /> : <Eye size={15} />}
            <span>{showTranscript ? 'Hide Transcript' : 'Show Transcript'}</span>
          </button>

          {showTranscript && (
            <div className="passage-box" style={{ marginTop: '12px', fontSize: '14.5px' }}>
              {task.script}
            </div>
          )}
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span className="tag">
              {t(langCode, 'questionLabel')} {safeQIndex + 1} / {task.questions.length}
            </span>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={safeQIndex === 0}
                onClick={() => setQIndex((i) => Math.max(0, i - 1))}
                aria-label="Previous question"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={safeQIndex >= task.questions.length - 1}
                onClick={() => setQIndex((i) => Math.min(task.questions.length - 1, i + 1))}
                aria-label="Next question"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div style={{ fontWeight: 700, marginBottom: '12px', fontSize: '16px' }}>
            {safeQIndex + 1}. {q.question}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {q.options.map((opt, oIdx) => {
              let cls = 'option-btn';
              if (answered) {
                if (oIdx === q.correctIndex) cls += ' correct';
                else if (oIdx === picked) cls += ' wrong';
              }
              return (
                <button key={opt} type="button" className={cls} onClick={() => handleSelect(q, oIdx)}>
                  <span>{opt}</span>
                  {answered && oIdx === q.correctIndex && <CheckCircle2 size={17} color="var(--green)" />}
                </button>
              );
            })}
          </div>

          {answered && (
            <div
              style={{
                marginTop: '12px',
                padding: '10px 12px',
                borderRadius: '10px',
                fontSize: '14px',
                background: isCorrect ? 'var(--green-soft)' : 'var(--amber-soft)',
                color: isCorrect ? '#0b4f31' : '#7a4405',
              }}
            >
              {isCorrect ? t(langCode, 'correctMsg') : t(langCode, 'tryAgainMsg')}
            </div>
          )}

          {safeQIndex < task.questions.length - 1 && answered && (
            <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setQIndex((i) => i + 1)}
              >
                <span>{t(langCode, 'nextItem')}</span>
                <ChevronRight size={15} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
