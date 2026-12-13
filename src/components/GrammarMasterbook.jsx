import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Lock, Search, Sparkles } from 'lucide-react';
import { IRREGULAR_VERBS, GRAMMAR_MASTERBOOK } from '../data/proMasterPack';
import AudioButton from './AudioButton';

/**
 * Renders the 8-Rule SFI Grammar Masterbook and 24 Essential Irregular Verbs
 * audio reference inside the Grammar section.
 */
export default function GrammarMasterbook({
  langCode = 'en',
  isPro = false,
  onOpenPaywall,
  completedIds = [],
  markCompleted,
  onAwardXp,
}) {
  const [subTab, setSubTab] = useState('rules'); // 'rules' | 'verbs'
  const [verbQuery, setVerbQuery] = useState('');

  const normalizedQuery = verbQuery.trim().toLowerCase();
  const filteredVerbs = IRREGULAR_VERBS.filter((verb) => {
    if (!normalizedQuery) return true;
    return (
      verb.inf.toLowerCase().includes(normalizedQuery) ||
      verb.pres.toLowerCase().includes(normalizedQuery) ||
      verb.pret.toLowerCase().includes(normalizedQuery) ||
      verb.sup.toLowerCase().includes(normalizedQuery) ||
      verb.en.toLowerCase().includes(normalizedQuery)
    );
  });

  const handleMarkRule = (ruleId) => {
    if (completedIds.includes(ruleId)) return;
    markCompleted?.(ruleId);
    onAwardXp?.(10);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="card" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: '17px', color: 'var(--navy)' }}>
              SFI Grammar Masterbook & 24 Irregular Verbs
            </div>
            <div style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>
              Clear exam rules + full verb forms with native Swedish audio.
            </div>
          </div>
          {!isPro && (
            <button type="button" className="btn btn-amber btn-sm" onClick={() => onOpenPaywall?.()}>
              <Lock size={14} /> Unlock All Pro Rules
            </button>
          )}
        </div>

        <div className="segmented" style={{ width: 'fit-content' }}>
          <button
            type="button"
            className={`seg-btn ${subTab === 'rules' ? 'active' : ''}`}
            onClick={() => setSubTab('rules')}
          >
            <BookOpen size={15} />
            <span>8 Grammar Rules</span>
          </button>
          <button
            type="button"
            className={`seg-btn ${subTab === 'verbs' ? 'active' : ''}`}
            onClick={() => setSubTab('verbs')}
          >
            <Sparkles size={15} />
            <span>24 Irregular Verbs</span>
          </button>
        </div>
      </div>

      {subTab === 'rules' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {GRAMMAR_MASTERBOOK.map((rule, idx) => {
            const locked = idx >= 4 && !isPro;
            const isDone = completedIds.includes(rule.id);

            if (locked) {
              return (
                <div
                  key={rule.id}
                  className="card"
                  style={{
                    padding: '16px',
                    background: 'var(--surface-alt)',
                    borderStyle: 'dashed',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '10px',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '15px', color: 'var(--navy)' }}>{rule.title}</div>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                      {rule.badge} • Included in LättSFI Pro
                    </div>
                  </div>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenPaywall?.()}>
                    <Lock size={14} /> Unlock Rules 5–8 in Pro
                  </button>
                </div>
              );
            }

            return (
              <div key={rule.id} className="card" style={{ padding: '18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                  <span className="tag tag-navy">{rule.badge}</span>
                  {isDone ? (
                    <span className="tag tag-green">
                      <CheckCircle2 size={13} /> Reviewed
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleMarkRule(rule.id)}
                    >
                      Mark Reviewed (+10 XP)
                    </button>
                  )}
                </div>

                <h3 style={{ margin: '0 0 6px', fontSize: '17px', color: 'var(--navy)' }}>{rule.title}</h3>
                <p style={{ margin: '0 0 10px', fontSize: '14.5px', lineHeight: 1.55 }}>{rule.summary}</p>

                <div
                  style={{
                    padding: '12px',
                    borderRadius: '12px',
                    background: 'var(--navy-soft)',
                    marginBottom: '10px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '10px',
                  }}
                >
                  <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '14.5px' }} lang="sv">
                    {rule.example}
                  </div>
                  <AudioButton
                    text={rule.audioExample || rule.example}
                    langCode={langCode}
                    showSlow={false}
                    compact
                  />
                </div>

                <div style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                  {rule.detail}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {subTab === 'verbs' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="card" style={{ padding: '14px' }}>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', color: 'var(--text-muted)' }} />
              <input
                type="search"
                value={verbQuery}
                onChange={(e) => setVerbQuery(e.target.value)}
                placeholder="Search Swedish or English verb (e.g. gå, skriva, eat)..."
                style={{
                  width: '100%',
                  padding: '10px 12px 10px 36px',
                  borderRadius: '10px',
                  border: '1.5px solid var(--border)',
                  fontSize: '14px',
                  background: '#fff',
                }}
              />
            </div>
          </div>

          {filteredVerbs.map((verb, idx) => {
            if (!isPro && idx >= 12) {
              if (idx === 12) {
                return (
                  <div
                    key="verbs-pro-gate"
                    className="card"
                    style={{
                      padding: '20px',
                      background: 'var(--amber-soft)',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '16px', color: '#7a4405', marginBottom: '6px' }}>
                      12 of 24 Verbs Unlocked (50% Free) — Unlock All 24 Verbs
                    </div>
                    <p style={{ margin: '0 0 12px', fontSize: '13.5px', color: '#7a4405' }}>
                      Includes veta, skriva, äta, dricka, förstå, stå, sitta, lägga, välja &amp; more with all 4 tenses read aloud.
                    </p>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenPaywall?.()}>
                      <Lock size={14} /> Unlock LättSFI Pro
                    </button>
                  </div>
                );
              }
              return null;
            }

            return (
              <div key={verb.id} className="card" style={{ padding: '14px 16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                  <div>
                    <span style={{ fontWeight: 900, fontSize: '17px', color: 'var(--navy)' }} lang="sv">
                      att {verb.inf}
                    </span>
                    <span style={{ marginLeft: '8px', fontSize: '13.5px', color: 'var(--text-muted)' }}>
                      — {verb.en}
                    </span>
                  </div>
                  <AudioButton
                    text={`${verb.inf}, ${verb.pres}, ${verb.pret}, ${verb.sup}`}
                    langCode={langCode}
                    showSlow={false}
                    compact
                  />
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }} lang="sv">
                  <span className="tag tag-navy">Presens: {verb.pres}</span>
                  <span className="tag tag-amber">Preteritum: {verb.pret}</span>
                  <span className="tag tag-green">Supinum: {verb.sup}</span>
                </div>
              </div>
            );
          })}

          {filteredVerbs.length === 0 && (
            <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '20px' }}>
              No irregular verb matched "{verbQuery}".
            </div>
          )}
        </div>
      )}
    </div>
  );
}
