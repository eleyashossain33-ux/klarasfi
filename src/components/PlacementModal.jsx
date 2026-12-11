import React, { useState } from 'react';
import { X, CheckCircle2, ArrowRight, Compass } from 'lucide-react';
import { PLACEMENT_QUIZ } from '../data/curriculum';
import { t } from '../data/languages';

export default function PlacementModal({ isOpen, onClose, langCode, onRecommendTrack }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const score = PLACEMENT_QUIZ.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  let recommendedStage = 1;
  let recommendationTitle = 'Start at Track 1: Survival Basics (Fast-Track to SFI D)';
  let recommendationBody =
    'Even if your school placed you in Course D because of your previous education, starting with Track 1 gives you core Swedish audio, V2 word order, and confidence before tackling D-level texts.';

  if (score >= 4) {
    recommendedStage = 3;
    recommendationTitle = 'Track 3: SFI D Exam Mastery';
    recommendationBody =
      'You already understand V2 word order, tenses, and formal register. Focus directly on SFI D Reading, Listening, Writing, Speaking, and Mock Exams.';
  } else if (score >= 2) {
    recommendedStage = 2;
    recommendationTitle = 'Track 2: Core Grammar & Everyday Sweden → D';
    recommendationBody =
      'You know basic phrases, and now mastering V2 word order, en/ett, and verb tenses will unlock SFI D quickly.';
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Compass size={22} color="var(--navy)" />
            <h2 style={{ margin: 0, fontSize: '20px' }}>{t(langCode, 'startCheck')}</h2>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: 0 }}>
          Answer 5 quick original questions (or skip straight to Track 1 if you are starting from zero).
        </p>

        {!submitted ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {PLACEMENT_QUIZ.map((q, idx) => (
              <div key={q.id} style={{ padding: '14px', background: 'var(--surface-alt)', borderRadius: '12px' }}>
                <div style={{ fontWeight: 700, fontSize: '14.5px', marginBottom: '10px' }}>
                  {idx + 1}. {q.prompt}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                  {q.options.map((opt, oIdx) => (
                    <button
                      key={opt}
                      type="button"
                      className={`option-btn ${answers[q.id] === oIdx ? 'selected' : ''}`}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                    >
                      <span>{opt}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap', marginTop: '6px' }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  onRecommendTrack(1);
                  onClose();
                }}
              >
                I know zero Swedish — Start at Track 1
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setSubmitted(true)}
              >
                See My Recommended Path <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ padding: '18px', borderRadius: '14px', background: 'var(--green-soft)', border: '1px solid #b8e6cd' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--green)', fontWeight: 800, marginBottom: '6px' }}>
                <CheckCircle2 size={20} />
                <span>Score: {score} / {PLACEMENT_QUIZ.length}</span>
              </div>
              <h3 style={{ margin: '0 0 6px', fontSize: '18px' }}>{recommendationTitle}</h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#1b3d2b' }}>{recommendationBody}</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button type="button" className="btn btn-ghost" onClick={() => setSubmitted(false)}>
                Retake
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  onRecommendTrack(recommendedStage);
                  onClose();
                }}
              >
                Go to Track {recommendedStage} <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
