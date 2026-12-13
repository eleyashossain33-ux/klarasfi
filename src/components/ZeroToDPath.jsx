import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Sparkles,
  Volume2,
  ChevronLeft,
  ChevronRight,
  Layers,
  List,
  MessageSquare,
  Lightbulb,
  Lock,
  Puzzle,
  RotateCcw,
  Globe2,
} from 'lucide-react';
import { TRACKS, VOCAB_CARDS, GRAMMAR_DRILLS, SWEDEN_ROLEPLAYS } from '../data/curriculum';
import { SWEDEN_SOCIETY_MODULES } from '../data/proMasterPack';
import { GUIDED_LESSONS } from '../data/lessons';
import { t, tVocab, getLangMeta } from '../data/languages';
import AudioButton from './AudioButton';
import Day1Playground from './Day1Playground';
import MatchAndBuildGame from './MatchAndBuildGame';
import LessonAcademy from './LessonAcademy';
import GrammarMasterbook from './GrammarMasterbook';
import SocietyPack from './SocietyPack';
import { getWordArticleTag } from '../data/voiceScenarios';

export default function ZeroToDPath({
  langCode,
  activeStage,
  setActiveStage,
  showNative,
  setShowNative,
  onAwardXp,
  completedIds,
  markCompleted,
  srsLevels = {},
  onRateWord,
  isPro = false,
  onOpenPaywall,
  subMode: controlledSubMode,
  setSubMode: setControlledSubMode,
}) {
  const [localSubMode, setLocalSubMode] = useState('lessons');
  const subMode = controlledSubMode ?? localSubMode;
  const setSubMode = setControlledSubMode ?? setLocalSubMode;
  const [grammarView, setGrammarView] = useState('drills'); // 'drills' | 'masterbook'
  const [activeCourseId, setActiveCourseId] = useState(() =>
    activeStage >= 3 ? 'kurs-d' : activeStage === 2 ? 'kurs-c' : 'kurs-a'
  );
  const [cardView, setCardView] = useState('focus'); // 'focus' | 'list'
  const [wordFilter, setWordFilter] = useState('all'); // 'all' | 'due'
  const [wordIndex, setWordIndex] = useState(0);
  const [drillIndex, setDrillIndex] = useState(0);
  const [drillAnswers, setDrillAnswers] = useState({});
  const [showDrillHint, setShowDrillHint] = useState(true);
  const [roleplayId, setRoleplayId] = useState(SWEDEN_ROLEPLAYS[0].id);
  const [roleplayAnswers, setRoleplayAnswers] = useState({});

  const langMeta = getLangMeta(langCode);
  const allStageWords = VOCAB_CARDS.filter((w) => w.stage === activeStage);
  const dueStageWords = allStageWords.filter((w) => (srsLevels[w.id] || 'new') !== 'mastered');
  const stageWords = wordFilter === 'due' && dueStageWords.length > 0 ? dueStageWords : allStageWords;
  const activeTrack = TRACKS.find((tr) => tr.stage === activeStage) || TRACKS[0];

  const safeWordIndex = Math.min(wordIndex, Math.max(0, stageWords.length - 1));
  const currentWord = stageWords[safeWordIndex];
  const currentDrill = GRAMMAR_DRILLS[drillIndex];

  const handleStageSwitch = (stage) => {
    if (stage > 2 && !isPro) {
      onOpenPaywall?.();
      return;
    }
    setActiveStage(stage);
    setWordIndex(0);
  };

  const handleMarkWord = (word, rating = 'mastered') => {
    const key = `vocab-${word.id}`;
    onRateWord?.(word.id, rating);
    if (rating !== 'hard' && !completedIds.includes(key)) {
      markCompleted(key);
      onAwardXp(5);
    }
    if (safeWordIndex < stageWords.length - 1) {
      setWordIndex(safeWordIndex + 1);
    } else if (stageWords.length > 0) {
      setWordIndex(0);
    }
  };

  const handleDrillSelect = (drill, oIdx) => {
    setDrillAnswers((prev) => ({ ...prev, [drill.id]: oIdx }));
    if (oIdx === drill.correctIndex && !completedIds.includes(drill.id)) {
      markCompleted(drill.id);
      onAwardXp(15);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Compact Navigation & Stage Stepper */}
      <div className="card" style={{ padding: '16px' }}>
        {subMode !== 'lessons' && (
          <>
            <div className="stage-pills" role="tablist" aria-label="Course Stages">
              {TRACKS.map((track) => {
                const isActive = activeStage === track.stage;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`stage-pill ${isActive ? 'active' : ''}`}
                    onClick={() => handleStageSwitch(track.stage)}
                  >
                    <span className="stage-pill-tag">
                      {track.stage > 2 && !isPro ? '🔒 Pro • ' : ''}
                      {track.levelTag}
                    </span>
                    <strong>{track.title}</strong>
                  </button>
                );
              })}
            </div>

            <p style={{ margin: '12px 0 0', fontSize: '14px', color: 'var(--text-muted)' }}>
              {activeTrack.subtitle}
            </p>
          </>
        )}

        {/* Clean Sub-mode Switcher */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginTop: subMode === 'lessons' ? 0 : '14px' }}>
          <div className="segmented">
            <button
              type="button"
              className={`seg-btn ${subMode === 'lessons' ? 'active' : ''}`}
              onClick={() => setSubMode('lessons')}
            >
              <BookOpen size={15} />
              <span>Lessons ({GUIDED_LESSONS.length})</span>
            </button>
            <button
              type="button"
              className={`seg-btn ${subMode === 'day1' ? 'active' : ''}`}
              onClick={() => setSubMode('day1')}
            >
              <Sparkles size={15} />
              <span>{t(langCode, 'day1Tab')}</span>
            </button>
            <button
              type="button"
              className={`seg-btn ${subMode === 'words' ? 'active' : ''}`}
              onClick={() => setSubMode('words')}
            >
              <Volume2 size={15} />
              <span>Words ({allStageWords.length})</span>
            </button>
            <button
              type="button"
              className={`seg-btn ${subMode === 'games' ? 'active' : ''}`}
              onClick={() => setSubMode('games')}
            >
              <Puzzle size={15} />
              <span>Fun Practice</span>
            </button>
            <button
              type="button"
              className={`seg-btn ${subMode === 'grammar' ? 'active' : ''}`}
              onClick={() => setSubMode('grammar')}
            >
              <BookOpen size={15} />
              <span>Grammar ({GRAMMAR_DRILLS.length})</span>
            </button>
            <button
              type="button"
              className={`seg-btn ${subMode === 'roleplay' ? 'active' : ''}`}
              onClick={() => setSubMode('roleplay')}
            >
              <MessageSquare size={15} />
              <span>Sweden Life ({SWEDEN_ROLEPLAYS.length})</span>
            </button>
            <button
              type="button"
              className={`seg-btn ${subMode === 'society' ? 'active' : ''}`}
              onClick={() => setSubMode('society')}
            >
              <Globe2 size={15} />
              <span>Sweden Society ({SWEDEN_SOCIETY_MODULES.length})</span>
            </button>
          </div>

          {subMode !== 'lessons' && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowNative((v) => !v)}
            >
              {showNative ? <EyeOff size={15} /> : <Eye size={15} />}
              <span>{showNative ? t(langCode, 'hideTranslation') : t(langCode, 'showTranslation')}</span>
            </button>
          )}
        </div>
      </div>

      {/* 32 STRUCTURED GUIDED LESSONS (KURS A -> D) */}
      {subMode === 'lessons' && (
        <LessonAcademy
          langCode={langCode}
          activeCourseId={activeCourseId}
          onSelectCourse={(course) => {
            setActiveCourseId(course.id);
            setActiveStage(course.stage);
          }}
          onAwardXp={onAwardXp}
          completedIds={completedIds}
          markCompleted={markCompleted}
          isPro={isPro}
          onOpenPaywall={onOpenPaywall}
        />
      )}

      {/* DAY 1 ZERO-START PLAYGROUND */}
      {subMode === 'day1' && (
        <Day1Playground
          langCode={langCode}
          onAwardXp={onAwardXp}
          completedIds={completedIds}
          markCompleted={markCompleted}
        />
      )}

      {/* FUN PRACTICE: REAL MISSIONS & MATCH/BUILD */}
      {subMode === 'games' && (
        <MatchAndBuildGame
          langCode={langCode}
          activeStage={activeStage}
          onAwardXp={onAwardXp}
          completedIds={completedIds}
          markCompleted={markCompleted}
          isPro={isPro}
          onOpenPaywall={onOpenPaywall}
        />
      )}

      {/* WORDS MODE */}
      {subMode === 'words' && currentWord && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="tag">
                Stage {activeStage} • {safeWordIndex + 1} / {stageWords.length}
              </span>
              <button
                type="button"
                className={`btn btn-sm ${wordFilter === 'due' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => {
                  setWordFilter((f) => (f === 'all' ? 'due' : 'all'));
                  setWordIndex(0);
                }}
              >
                {wordFilter === 'due' ? `Due Review (${dueStageWords.length})` : `Due Today: ${dueStageWords.length}`}
              </button>
            </div>

            <div className="segmented">
              <button
                type="button"
                className={`seg-btn ${cardView === 'focus' ? 'active' : ''}`}
                onClick={() => setCardView('focus')}
              >
                <Layers size={14} />
                <span>{t(langCode, 'flashcardMode')}</span>
              </button>
              <button
                type="button"
                className={`seg-btn ${cardView === 'list' ? 'active' : ''}`}
                onClick={() => setCardView('list')}
              >
                <List size={14} />
                <span>{t(langCode, 'listMode')}</span>
              </button>
            </div>
          </div>

          {cardView === 'focus' ? (
            <div className="flashcard">
              {/* Progress Bar */}
              <div className="progress-track progress-track-light" style={{ marginBottom: '18px' }}>
                <div
                  className="progress-fill progress-fill-green"
                  style={{ width: `${Math.round(((safeWordIndex + 1) / stageWords.length) * 100)}%` }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                {getWordArticleTag(currentWord.swedish) && (
                  <span className={`gender-badge gender-${getWordArticleTag(currentWord.swedish)}`}>
                    {getWordArticleTag(currentWord.swedish)}-word
                  </span>
                )}
                <span className="tag" style={{ fontSize: '11.5px' }}>
                  {srsLevels[currentWord.id] === 'mastered'
                    ? 'Mastered ✓'
                    : srsLevels[currentWord.id] === 'hard'
                      ? 'Review Again'
                      : 'Learning'}
                </span>
              </div>

              <div className="flashcard-word">{currentWord.swedish}</div>
              <div className="flashcard-phonetic">/{currentWord.phonetic}/</div>

              <div style={{ display: 'flex', justifyContent: 'center', margin: '16px 0' }}>
                <AudioButton text={`${currentWord.swedish}. ${currentWord.example}`} langCode={langCode} />
              </div>

              {showNative && (
                <div className="flashcard-meaning">
                  {langMeta.flag} {tVocab(currentWord.id, langCode)}
                </div>
              )}

              <div className="flashcard-example">
                <Volume2 size={15} color="var(--navy)" style={{ flexShrink: 0 }} />
                <span>{currentWord.example}</span>
              </div>

              {/* Smart Spaced Review Actions */}
              <div className="srs-row">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleMarkWord(currentWord, 'hard')}
                >
                  <RotateCcw size={14} />
                  <span>Hard (Again)</span>
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleMarkWord(currentWord, 'good')}
                >
                  <span>Good (+5 XP)</span>
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => handleMarkWord(currentWord, 'mastered')}
                >
                  <CheckCircle2 size={14} />
                  <span>Mastered ✓</span>
                </button>
              </div>

              {/* Prev / Next Navigation */}
              <div className="flashcard-actions">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  disabled={safeWordIndex === 0}
                  onClick={() => setWordIndex((i) => Math.max(0, i - 1))}
                >
                  <ChevronLeft size={16} />
                  <span>{t(langCode, 'prev')}</span>
                </button>

                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  disabled={safeWordIndex >= stageWords.length - 1}
                  onClick={() => setWordIndex((i) => Math.min(stageWords.length - 1, i + 1))}
                >
                  <span>{t(langCode, 'nextItem')}</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ) : (
            <div className="grid-2">
              {stageWords.map((word) => {
                const done = completedIds.includes(`vocab-${word.id}`);
                return (
                  <div
                    key={word.id}
                    style={{
                      padding: '16px',
                      borderRadius: '14px',
                      border: `1px solid ${done ? '#b3e3c9' : 'var(--border)'}`,
                      background: done ? '#f5fcf8' : '#fcfbf8',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
                      <div>
                        <div style={{ fontSize: '19px', fontWeight: 800, color: 'var(--navy)' }}>{word.swedish}</div>
                        <div style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>/{word.phonetic}/</div>
                      </div>
                      <button
                        type="button"
                        className={`btn btn-sm ${done ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => handleMarkWord(word)}
                      >
                        <CheckCircle2 size={14} />
                        <span>{done ? t(langCode, 'learned') : '✓'}</span>
                      </button>
                    </div>

                    {showNative && (
                      <div style={{ fontWeight: 700, color: '#1b3650', fontSize: '15px' }}>
                        {langMeta.flag} {tVocab(word.id, langCode)}
                      </div>
                    )}

                    <div style={{ fontSize: '13.5px', color: 'var(--text)' }}>{word.example}</div>
                    <AudioButton text={`${word.swedish}. ${word.example}`} langCode={langCode} compact />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* GRAMMAR MODE */}
      {subMode === 'grammar' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="segmented" style={{ width: 'fit-content' }}>
            <button
              type="button"
              className={`seg-btn ${grammarView === 'drills' ? 'active' : ''}`}
              onClick={() => setGrammarView('drills')}
            >
              <BookOpen size={15} />
              <span>Practice Drills ({GRAMMAR_DRILLS.length})</span>
            </button>
            <button
              type="button"
              className={`seg-btn ${grammarView === 'masterbook' ? 'active' : ''}`}
              onClick={() => setGrammarView('masterbook')}
            >
              <Sparkles size={15} />
              <span>Masterbook &amp; 24 Verbs</span>
            </button>
          </div>

          {grammarView === 'masterbook' ? (
            <GrammarMasterbook
              langCode={langCode}
              isPro={isPro}
              onOpenPaywall={onOpenPaywall}
              completedIds={completedIds}
              markCompleted={markCompleted}
              onAwardXp={onAwardXp}
            />
          ) : (
            <>
          {/* Visual V2 + En/Ett + Tense Cards */}
          <div className="card">
            <h2 style={{ margin: '0 0 12px', fontSize: '19px', color: 'var(--navy)' }}>
              {langMeta.flag} {langMeta.nativeName}
            </h2>

            {/* Visual V2 Example */}
            <div style={{ padding: '14px', borderRadius: '14px', background: 'var(--navy-soft)', marginBottom: '12px' }}>
              <div style={{ fontWeight: 800, color: 'var(--navy)', marginBottom: '6px', fontSize: '15.5px' }}>
                {t(langCode, 'v2Title')}
              </div>
              <p style={{ margin: '0 0 10px', fontSize: '14px' }}>{t(langCode, 'v2Explain')}</p>
              <div className="v2-blocks" dir="ltr">
                <span className="v2-box">1: Idag</span>
                <span className="v2-box v2-verb">2: jobbar (VERB)</span>
                <span className="v2-box">3: jag</span>
              </div>
            </div>

            <div className="grid-2">
              <div style={{ padding: '14px', borderRadius: '12px', background: 'var(--amber-soft)' }}>
                <h3 style={{ margin: '0 0 6px', fontSize: '15px', color: '#7d4805' }}>{t(langCode, 'enEttTitle')}</h3>
                <p style={{ margin: 0, fontSize: '13.5px' }}>{t(langCode, 'enEttExplain')}</p>
              </div>
              <div style={{ padding: '14px', borderRadius: '12px', background: 'var(--green-soft)' }}>
                <h3 style={{ margin: '0 0 6px', fontSize: '15px', color: '#0d5b38' }}>{t(langCode, 'tenseTitle')}</h3>
                <p style={{ margin: 0, fontSize: '13.5px' }}>{t(langCode, 'tenseExplain')}</p>
              </div>
            </div>
          </div>

          {/* One-by-One Grammar Quiz */}
          {currentDrill && (
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span className="tag tag-amber">
                  <Sparkles size={13} /> Quiz {drillIndex + 1} / {GRAMMAR_DRILLS.length}
                </span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={drillIndex === 0}
                    onClick={() => setDrillIndex((i) => Math.max(0, i - 1))}
                    aria-label="Previous question"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={drillIndex >= GRAMMAR_DRILLS.length - 1}
                    onClick={() => {
                      if (!isPro && drillIndex >= 9) {
                        onOpenPaywall?.();
                        return;
                      }
                      setDrillIndex((i) => Math.min(GRAMMAR_DRILLS.length - 1, i + 1));
                    }}
                    aria-label="Next question"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>

              <div style={{ fontWeight: 700, fontSize: '16px', marginBottom: '8px' }}>
                {currentDrill.prompt}
              </div>

              {currentDrill.hint && (
                <div style={{ marginBottom: '12px' }}>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setShowDrillHint((v) => !v)}
                    style={{ marginBottom: showDrillHint ? '6px' : 0 }}
                  >
                    <Lightbulb size={14} />
                    <span>{t(langCode, 'hintInLang')}</span>
                  </button>
                  {showDrillHint && (
                    <div style={{ padding: '8px 12px', borderRadius: '10px', background: 'var(--surface-alt)', fontSize: '13.5px', color: 'var(--text-muted)' }}>
                      {currentDrill.hint}
                    </div>
                  )}
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {currentDrill.options.map((opt, oIdx) => {
                  const picked = drillAnswers[currentDrill.id];
                  const answered = picked !== undefined;
                  let cls = 'option-btn';
                  if (answered) {
                    if (oIdx === currentDrill.correctIndex) cls += ' correct';
                    else if (oIdx === picked) cls += ' wrong';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={cls}
                      onClick={() => handleDrillSelect(currentDrill, oIdx)}
                    >
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {drillAnswers[currentDrill.id] !== undefined && (
                <div
                  style={{
                    marginTop: '12px',
                    padding: '12px',
                    borderRadius: '10px',
                    fontSize: '14px',
                    background:
                      drillAnswers[currentDrill.id] === currentDrill.correctIndex
                        ? 'var(--green-soft)'
                        : 'var(--amber-soft)',
                    color:
                      drillAnswers[currentDrill.id] === currentDrill.correctIndex
                        ? '#0b4f31'
                        : '#7a4405',
                  }}
                >
                  <strong>
                    {drillAnswers[currentDrill.id] === currentDrill.correctIndex
                      ? t(langCode, 'correctMsg')
                      : t(langCode, 'tryAgainMsg')}
                  </strong>
                  <div>{currentDrill.explain}</div>
                </div>
              )}
            </div>
          )}
            </>
          )}
        </div>
      )}

      {/* SWEDEN REAL-LIFE ROLEPLAY MODE */}
      {subMode === 'roleplay' && (() => {
        const rp = SWEDEN_ROLEPLAYS.find((item) => item.id === roleplayId) || SWEDEN_ROLEPLAYS[0];
        const picked = roleplayAnswers[rp.id];
        const answered = picked !== undefined;
        const isCorrect = picked === rp.correctIndex;

        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="card" style={{ padding: '14px' }}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {SWEDEN_ROLEPLAYS.map((item, idx) => {
                  const locked = idx > 1 && !isPro;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`btn btn-sm ${item.id === rp.id ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => (locked ? onOpenPaywall?.() : setRoleplayId(item.id))}
                    >
                      {locked && <Lock size={13} />}
                      <span>{item.place}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                <div>
                  <span className="tag tag-amber" style={{ marginBottom: '6px' }}>{rp.place}</span>
                  <h3 style={{ margin: 0, fontSize: '18px', color: 'var(--navy)' }}>{rp.title}</h3>
                </div>
                <AudioButton
                  text={rp.lines.map((l) => l.sv).join('. ')}
                  langCode={langCode}
                  compact
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
                {rp.lines.map((line) => (
                  <div
                    key={line.sv}
                    dir="ltr"
                    style={{
                      padding: '12px 14px',
                      borderRadius: '12px',
                      background: line.speaker.startsWith('Du') ? 'var(--navy-soft)' : 'var(--surface-alt)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--navy)' }}>{line.speaker}:</div>
                    <div style={{ fontSize: '15px', fontWeight: 600 }}>{line.sv}</div>
                  </div>
                ))}
              </div>

              <div style={{ fontWeight: 700, marginBottom: '10px', fontSize: '15px' }}>{rp.question}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {rp.options.map((opt, oIdx) => {
                  let cls = 'option-btn';
                  if (answered) {
                    if (oIdx === rp.correctIndex) cls += ' correct';
                    else if (oIdx === picked) cls += ' wrong';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      dir="ltr"
                      className={cls}
                      onClick={() => {
                        setRoleplayAnswers((prev) => ({ ...prev, [rp.id]: oIdx }));
                        if (oIdx === rp.correctIndex && !completedIds.includes(rp.id)) {
                          markCompleted(rp.id);
                          onAwardXp(15);
                        }
                      }}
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
                  <strong>{isCorrect ? t(langCode, 'correctMsg') : t(langCode, 'tryAgainMsg')}</strong>
                  <div>{rp.tip}</div>
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {/* SWEDEN SOCIETY & CITIZENSHIP PREP */}
      {subMode === 'society' && (
        <SocietyPack
          langCode={langCode}
          isPro={isPro}
          onOpenPaywall={onOpenPaywall}
          completedIds={completedIds}
          markCompleted={markCompleted}
          onAwardXp={onAwardXp}
        />
      )}
    </div>
  );
}
