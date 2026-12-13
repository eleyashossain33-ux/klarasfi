import React, { useState } from 'react';
import { FileText, CheckCircle2, HelpCircle, ChevronLeft, ChevronRight, Lock } from 'lucide-react';
import { READING_TASKS } from '../data/curriculum';
import { t } from '../data/languages';
import AudioButton from './AudioButton';

export default function ReadingModule({ langCode, onAwardXp, completedIds, markCompleted, isPro = false, onOpenPaywall }) {
  const [selectedId, setSelectedId] = useState(READING_TASKS[0].id);
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const task = READING_TASKS.find((r) => r.id === selectedId) || READING_TASKS[0];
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
      <div className="card" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileText size={20} color="var(--navy)" />
            <h2 style={{ margin: 0, fontSize: '19px' }}>{t(langCode, 'navRead')}</h2>
          </div>
          <span className="tag tag-green">{t(langCode, 'legalBadge')}</span>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {READING_TASKS.map((item, idx) => {
            const locked = idx > 3 && !isPro;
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
            <span className="tag tag-amber">{task.level}</span>
            <AudioButton text={task.passage} langCode={langCode} compact />
          </div>
          <h3 style={{ margin: '0 0 12px', fontSize: '18px', color: 'var(--navy)' }}>{task.title}</h3>
          <div className="passage-box">{task.passage}</div>
        </div>

        {/* One Question at a Time for Easy Mobile Reading */}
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
                padding: '12px',
                borderRadius: '10px',
                fontSize: '14px',
                background: isCorrect ? 'var(--green-soft)' : 'var(--amber-soft)',
                color: isCorrect ? '#0b4f31' : '#7a4405',
                display: 'flex',
                gap: '8px',
                alignItems: 'flex-start',
              }}
            >
              <HelpCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong>{isCorrect ? t(langCode, 'correctMsg') : t(langCode, 'tryAgainMsg')}</strong>
                <div>{q.explanation}</div>
              </div>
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
