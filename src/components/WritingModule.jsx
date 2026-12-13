import React, { useState } from 'react';
import { PenLine, CheckCircle2, AlertCircle, Sparkles, Eye, EyeOff, Award, Lock, FileText } from 'lucide-react';
import { WRITING_TASKS } from '../data/curriculum';
import { WRITING_BLUEPRINTS } from '../data/proMasterPack';
import { t } from '../data/languages';
import AudioButton from './AudioButton';

const V2_FRONTED_PATTERN =
  /(?:^|[.!?\n]\s*)(idag|igår|imorgon|nu|ibland|ofta|oftast|alltid|därför|sedan|i sverige|på måndag|på tisdag|på onsdag|på torsdag|på fredag|efter skolan|efter jobbet|nästa vecka)\s+(jag|du|han|hon|vi|ni|de|man)\b/gi;

function analyzeWriting(text, task) {
  const cleaned = text.trim();
  const words = cleaned ? cleaned.split(/\s+/).length : 0;
  const lower = cleaned.toLowerCase();

  const hasGreeting = /\b(hej|tjena|bästa|kära)\b/.test(lower) || task.id === 'write-2';
  const hasClosing =
    task.id === 'write-0'
      ? /(gillar|heter|bor|studerar|arbetar)/.test(lower)
      : task.id === 'write-0b' || task.id === 'write-0c'
        ? /(hälsningar|mvh|kram|vi ses|ha det|tack)/.test(lower)
        : task.id !== 'write-2'
          ? /(med vänliga hälsningar|vänliga hälsningar|hälsningar|mvh)/.test(lower)
          : /(sammanfattningsvis|avslutningsvis|jag tycker|jag anser)/.test(lower);

  const connectors = [
    'eftersom',
    'därför',
    'dessutom',
    'men',
    'för det första',
    'för det andra',
    'å ena sidan',
    'å andra sidan',
    'trots',
    'så att',
    'anledningen är',
  ];
  const usedConnectors = connectors.filter((c) => lower.includes(c));
  const hasParagraphs = cleaned.split(/\n+/).filter((p) => p.trim().length > 0).length >= 2;
  const meetsLength = words >= task.targetWords;

  // Detect common V2 word-order mistakes in main clauses
  const v2Matches = [];
  let m;
  const regex = new RegExp(V2_FRONTED_PATTERN);
  while ((m = regex.exec(cleaned)) !== null) {
    v2Matches.push(`${m[1]} ${m[2]}`);
  }
  const v2Clean = v2Matches.length === 0;

  // Compute SFI D Rubric Score & Grade Indicator
  let score = 0;
  if (words >= Math.round(task.targetWords * 0.5)) score += 1;
  if (meetsLength) score += 2;
  if (hasParagraphs) score += 1;
  if (hasGreeting) score += 1;
  if (hasClosing) score += 1;
  if (usedConnectors.length >= 1) score += 1;
  if (usedConnectors.length >= 2) score += 1;
  if (v2Clean && words >= 25) score += 2;

  let band = 'Keep Writing (Add more details)';
  let bandColor = 'tag';
  if (words >= (task.id === 'write-0' || task.id === 'write-0b' ? 12 : 30)) {
    if (score >= 8) {
      band = 'Strong Godkänt (G) — Exam Ready';
      bandColor = 'tag tag-green';
    } else if (score >= 5) {
      band = 'Estimated Godkänt (G) — Passing Level';
      bandColor = 'tag tag-green';
    } else {
      band = 'Developing (Check checklist below)';
      bandColor = 'tag tag-amber';
    }
  }

  return {
    words,
    hasGreeting,
    hasClosing,
    usedConnectors,
    hasParagraphs,
    meetsLength,
    v2Matches,
    v2Clean,
    band,
    bandColor,
  };
}

export default function WritingModule({ langCode, onAwardXp, completedIds, markCompleted, isPro = false, onOpenPaywall }) {
  const [selectedId, setSelectedId] = useState(WRITING_TASKS[0].id);
  const [drafts, setDrafts] = useState({});
  const [showModel, setShowModel] = useState(false);
  const [showWhyV2, setShowWhyV2] = useState(false);

  const task = WRITING_TASKS.find((w) => w.id === selectedId) || WRITING_TASKS[0];
  const currentDraft = drafts[task.id] || '';
  const analysis = analyzeWriting(currentDraft, task);

  const insertChip = (chip) => {
    const next = currentDraft
      ? `${currentDraft}${currentDraft.endsWith('\n') || currentDraft.endsWith(' ') ? '' : ' '}${chip} `
      : `${chip} `;
    setDrafts((prev) => ({ ...prev, [task.id]: next }));
  };

  const minSubmitWords = task.id === 'write-0' || task.id === 'write-0b' ? 15 : 40;

  const handleSaveDone = () => {
    if (!completedIds.includes(task.id) && analysis.words >= minSubmitWords) {
      markCompleted(task.id);
      onAwardXp(25);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="card" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <PenLine size={20} color="var(--navy)" />
            <h2 style={{ margin: 0, fontSize: '19px' }}>{t(langCode, 'navWrite')} — SFI D Grader</h2>
          </div>
          <span className="tag tag-amber">Target: {task.targetWords}+ Swedish words</span>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {WRITING_TASKS.map((item, idx) => {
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
                  setShowModel(false);
                }}
              >
                {locked && <Lock size={13} />}
                <span>{item.level}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Left: Prompt + Live SFI D Grader */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div className="card">
            <span className="tag" style={{ marginBottom: '8px' }}>{task.level}</span>
            <h3 style={{ margin: '0 0 8px', fontSize: '18px', color: 'var(--navy)' }}>{task.title}</h3>
            <p style={{ margin: '0 0 12px', fontSize: '14.5px' }}>{task.scenario}</p>
            <div style={{ fontWeight: 700, fontSize: '13.5px', marginBottom: '6px', color: 'var(--navy)' }}>
              {t(langCode, 'examChecklist')}:
            </div>
            <ul style={{ margin: 0, paddingInlineStart: '18px', fontSize: '14px' }}>
              {task.instructions.map((ins) => (
                <li key={ins} style={{ marginBottom: '5px' }}>{ins}</li>
              ))}
            </ul>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={18} color="var(--amber)" />
                <h3 style={{ margin: 0, fontSize: '16px' }}>Auto-Grader & V2 Check</h3>
              </div>
              <span className={analysis.bandColor}>
                <Award size={13} /> {analysis.band}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13.5px' }}>
              <CheckRow
                ok={analysis.meetsLength}
                label={`Word count: ${analysis.words} / ${task.targetWords} words`}
              />
              <CheckRow
                ok={analysis.v2Clean && analysis.words >= 15}
                label={
                  analysis.v2Clean
                    ? 'V2 Word Order Check: No common "Idag jag..." inversions found!'
                    : `V2 Warning: Found "${analysis.v2Matches.join('", "')}" — put the VERB right after the first phrase (e.g., "Idag jobbar jag").`
                }
              />
              {!analysis.v2Clean && (
                <div>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowWhyV2((v) => !v)}>
                    {showWhyV2 ? 'Hide V2 Rule' : 'Why? (See V2 Fix)'}
                  </button>
                  {showWhyV2 && (
                    <div style={{ padding: '8px 10px', borderRadius: '10px', background: 'var(--amber-soft)', color: '#7a4405', fontSize: '13px', marginTop: '4px' }}>
                      In Swedish main clauses, the verb MUST sit in slot #2. Wrong: <em>Idag jag jobbar</em>. Right: <strong>Idag jobbar jag</strong>.
                    </div>
                  )}
                </div>
              )}
              <CheckRow
                ok={analysis.hasParagraphs}
                label="Clear paragraphs (2+ paragraphs)"
              />
              <CheckRow
                ok={analysis.hasGreeting}
                label={task.id !== 'write-2' ? 'Polite greeting ("Hej!")' : 'Clear topic/opinion statement'}
              />
              <CheckRow
                ok={analysis.usedConnectors.length >= 2}
                label={`Linking words (${analysis.usedConnectors.length}/2 found: ${analysis.usedConnectors.join(', ') || 'try därför, eftersom, dessutom'})`}
              />
              <CheckRow
                ok={analysis.hasClosing}
                label={
                    task.id === 'write-0'
                      ? 'Includes personal facts (heter, bor, studerar/gillar)'
                      : task.id === 'write-0b' || task.id === 'write-0c'
                        ? 'Friendly closing ("Hälsningar," / "Vi ses," / "Kram,")'
                        : task.id !== 'write-2'
                          ? 'Formal closing ("Med vänliga hälsningar,")'
                          : 'Concluding summary ("Sammanfattningsvis...")'
                }
              />
            </div>
          </div>
        </div>

        {/* Right: Editor + Starters + Model Answer */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
              <div style={{ fontWeight: 700, fontSize: '13.5px', color: 'var(--text-muted)' }}>
                Tap a starter, SFI D connector, or Blueprint template:
              </div>
              {WRITING_BLUEPRINTS[task.id] && (
                <button
                  type="button"
                  className="btn btn-amber btn-sm"
                  onClick={() => {
                    const freeBlueprints = ['write-0', 'write-0b', 'write-0c'];
                    if (!isPro && !freeBlueprints.includes(task.id)) {
                      onOpenPaywall?.();
                      return;
                    }
                    setDrafts((prev) => ({ ...prev, [task.id]: WRITING_BLUEPRINTS[task.id] }));
                  }}
                >
                  {!isPro && !['write-0', 'write-0b', 'write-0c'].includes(task.id) ? <Lock size={13} /> : <FileText size={13} />}
                  <span>Load Blueprint</span>
                </button>
              )}
            </div>
            <div className="chip-row" style={{ marginBottom: '12px' }}>
              {task.starterChips.map((chip) => (
                <button key={chip} type="button" className="starter-chip" onClick={() => insertChip(chip)}>
                  + {chip}
                </button>
              ))}
              {['eftersom', 'därför', 'dessutom', 'å andra sidan'].map((conn) => (
                <button
                  key={conn}
                  type="button"
                  className="starter-chip"
                  style={{ background: 'var(--green-soft)', borderColor: '#b7e2c9', color: '#0b4f31' }}
                  onClick={() => insertChip(conn)}
                >
                  + SFI D: {conn}
                </button>
              ))}
            </div>

            <textarea
              className="writing-textarea"
              placeholder="Skriv ditt svar på svenska här..."
              value={currentDraft}
              onChange={(e) => setDrafts((prev) => ({ ...prev, [task.id]: e.target.value }))}
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginTop: '12px' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setShowModel((v) => !v)}
              >
                {showModel ? <EyeOff size={15} /> : <Eye size={15} />}
                <span>{showModel ? 'Hide Model Answer' : t(langCode, 'modelAnswer')}</span>
              </button>

              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={analysis.words < minSubmitWords}
                onClick={handleSaveDone}
              >
                <CheckCircle2 size={15} />
                <span>{completedIds.includes(task.id) ? 'Completed (+25 XP)' : 'Finish Draft (+25 XP)'}</span>
              </button>
            </div>
          </div>

          {showModel && (
            <div className="card" style={{ background: '#f6fbf8', borderColor: '#b7e2c9' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                <span className="tag tag-green">{t(langCode, 'modelAnswer')}</span>
                <AudioButton text={task.modelAnswer} langCode={langCode} compact />
              </div>
              <div className="passage-box" style={{ background: '#ffffff', fontSize: '14.5px' }}>
                {task.modelAnswer}
              </div>
              <p style={{ margin: '10px 0 0', fontSize: '13.5px', color: '#0d4e31' }}>
                <strong>Examiner note:</strong> {task.modelNotes}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CheckRow({ ok, label }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 10px',
        borderRadius: '10px',
        background: ok ? 'var(--green-soft)' : 'var(--surface-alt)',
        color: ok ? '#0b4f31' : 'var(--text-muted)',
        fontWeight: 600,
      }}
    >
      {ok ? <CheckCircle2 size={16} color="var(--green)" style={{ flexShrink: 0 }} /> : <AlertCircle size={16} style={{ flexShrink: 0 }} />}
      <span>{label}</span>
    </div>
  );
}
