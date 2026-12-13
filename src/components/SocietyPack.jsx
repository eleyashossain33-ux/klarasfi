import React, { useState } from 'react';
import { CheckCircle2, Globe2, Lock, Sparkles } from 'lucide-react';
import { SWEDEN_SOCIETY_MODULES } from '../data/proMasterPack';
import AudioButton from './AudioButton';

/**
 * Renders the 8 Sweden Society & Citizenship Prep modules (Samhällskunskap)
 * with Swedish studio audio, clear takeaways, and comprehension checks.
 */
export default function SocietyPack({
  langCode = 'en',
  isPro = false,
  onOpenPaywall,
  completedIds = [],
  markCompleted,
  onAwardXp,
}) {
  const [selectedId, setSelectedId] = useState(SWEDEN_SOCIETY_MODULES[0].id);
  const [answers, setAnswers] = useState({});

  const activeModule =
    SWEDEN_SOCIETY_MODULES.find((item) => item.id === selectedId) || SWEDEN_SOCIETY_MODULES[0];
  const doneCount = SWEDEN_SOCIETY_MODULES.filter((item) => completedIds.includes(item.id)).length;
  const picked = answers[activeModule.id];
  const answered = picked !== undefined;
  const isCorrect = picked === activeModule.correctIndex;

  const handleSelectOption = (optionIndex) => {
    setAnswers((prev) => ({ ...prev, [activeModule.id]: optionIndex }));
    if (optionIndex === activeModule.correctIndex && !completedIds.includes(activeModule.id)) {
      markCompleted?.(activeModule.id);
      onAwardXp?.(20);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="card" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '17px', color: 'var(--navy)' }}>
              <Globe2 size={18} />
              <span>Sweden Society &amp; Citizenship Prep</span>
            </div>
            <div style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>
              Essential Samhällskunskap for SFI D exams &amp; everyday life in Sweden.
            </div>
          </div>
          <span className="tag tag-green">
            {doneCount} / {SWEDEN_SOCIETY_MODULES.length} Completed
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {SWEDEN_SOCIETY_MODULES.map((mod) => {
            const locked = !mod.free && !isPro;
            const isActive = mod.id === activeModule.id;
            const isDone = completedIds.includes(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                className={`btn btn-sm ${isActive ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => {
                  if (locked) {
                    onOpenPaywall?.();
                    return;
                  }
                  setSelectedId(mod.id);
                }}
              >
                {locked ? <Lock size={12} /> : isDone ? <CheckCircle2 size={12} color={isActive ? '#fff' : '#0f7a4b'} /> : null}
                <span>{mod.topic}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
          <span className="tag tag-navy">{activeModule.topic}</span>
          {completedIds.includes(activeModule.id) && (
            <span className="tag tag-green">
              <CheckCircle2 size={13} /> Mastered (+20 XP)
            </span>
          )}
        </div>

        <h3 style={{ margin: '0 0 12px', fontSize: '20px', color: 'var(--navy)' }}>
          {activeModule.title}
        </h3>

        <div
          style={{
            padding: '14px',
            borderRadius: '14px',
            background: 'var(--surface-alt)',
            border: '1px solid var(--border)',
            marginBottom: '12px',
          }}
        >
          <p style={{ margin: '0 0 12px', fontSize: '15.5px', lineHeight: 1.65, color: 'var(--text)' }} lang="sv">
            {activeModule.swedishText}
          </p>
          <AudioButton text={activeModule.swedishText} langCode={langCode} />
        </div>

        <div
          style={{
            padding: '12px 14px',
            borderRadius: '12px',
            background: 'var(--navy-soft)',
            color: 'var(--navy)',
            fontSize: '13.5px',
            fontWeight: 600,
            marginBottom: '16px',
          }}
        >
          <strong>Key Sweden Takeaway:</strong> {activeModule.keyTakeaway}
        </div>

        <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '10px' }} lang="sv">
          <Sparkles size={15} style={{ verticalAlign: 'text-bottom', marginRight: '6px', color: 'var(--amber)' }} />
          {activeModule.question}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {activeModule.options.map((opt, idx) => {
            let cls = 'option-btn';
            if (answered) {
              if (idx === activeModule.correctIndex) cls += ' correct';
              else if (idx === picked) cls += ' wrong';
            }
            return (
              <button
                key={opt}
                type="button"
                className={cls}
                onClick={() => handleSelectOption(idx)}
                lang="sv"
              >
                <span>{opt}</span>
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
            }}
          >
            <strong>{isCorrect ? 'Rätt! (+20 XP)' : 'Try the other option to master this module.'}</strong>
          </div>
        )}
      </div>
    </div>
  );
}
