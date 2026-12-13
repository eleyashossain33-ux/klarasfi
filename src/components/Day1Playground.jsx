import React, { useState, useMemo } from 'react';
import { Volume2, CheckCircle2, RotateCcw, Sparkles, Headphones } from 'lucide-react';
import {
  DAY1_SOUNDS,
  DAY1_NUMBERS,
  DAY1_DAYS,
  SWEDISH_ALPHABET,
  PHONICS_RULES,
  SENTENCE_PUZZLES,
  VOCAB_CARDS,
} from '../data/curriculum';
import { t, tVocab, tSentence, getLangMeta } from '../data/languages';
import { speakSwedish } from '../utils/speech';
import AudioButton from './AudioButton';

function shuffleDeterministic(arr, seed) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = (i * 7 + seed * 3) % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function Day1Playground({ langCode, onAwardXp, completedIds, markCompleted }) {
  const [tab, setTab] = useState('sounds'); // 'sounds' | 'build' | 'listenTap'
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [pickedIndices, setPickedIndices] = useState([]);
  const [puzzleStatus, setPuzzleStatus] = useState(null); // null | 'ok' | 'wrong'

  const [quizIdx, setQuizIdx] = useState(0);
  const [quizChoice, setQuizChoice] = useState(null);

  const langMeta = getLangMeta(langCode);
  const puzzle = SENTENCE_PUZZLES[puzzleIdx];

  const shuffledTokens = useMemo(
    () => shuffleDeterministic(puzzle.words.map((word, idx) => ({ word, idx })), puzzleIdx + 2),
    [puzzle, puzzleIdx]
  );

  const builtSentence = pickedIndices.map((idx) => puzzle.words[idx]).join(' ');

  const handleToggleToken = (idx) => {
    setPuzzleStatus(null);
    setPickedIndices((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]));
  };

  const handleCheckPuzzle = () => {
    const target = puzzle.words.join(' ');
    if (builtSentence === target) {
      setPuzzleStatus('ok');
      speakSwedish(puzzle.spoken);
      const idKey = `puzzle-${puzzle.id}`;
      if (!completedIds.includes(idKey)) {
        markCompleted(idKey);
        onAwardXp(15);
      }
    } else {
      setPuzzleStatus('wrong');
    }
  };

  const listenCards = VOCAB_CARDS.slice(0, 8);
  const currentTarget = listenCards[quizIdx];
  const quizOptions = useMemo(() => {
    const others = listenCards.filter((c) => c.id !== currentTarget.id).slice(0, 3);
    return shuffleDeterministic([currentTarget, ...others], quizIdx + 5);
  }, [listenCards, currentTarget, quizIdx]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Sub-navigation for Day 1 Zero-Start */}
      <div className="card" style={{ padding: '14px' }}>
        <div className="segmented">
          <button
            type="button"
            className={`seg-btn ${tab === 'sounds' ? 'active' : ''}`}
            onClick={() => setTab('sounds')}
          >
            <Volume2 size={14} />
            <span>Å, Ä, Ö • 1–100</span>
          </button>
          <button
            type="button"
            className={`seg-btn ${tab === 'build' ? 'active' : ''}`}
            onClick={() => setTab('build')}
          >
            <Sparkles size={14} />
            <span>{t(langCode, 'buildSentencesTab')}</span>
          </button>
          <button
            type="button"
            className={`seg-btn ${tab === 'listenTap' ? 'active' : ''}`}
            onClick={() => setTab('listenTap')}
          >
            <Headphones size={14} />
            <span>{t(langCode, 'listenQuizTab')}</span>
          </button>
        </div>
      </div>

      {/* TAB 1: SOUNDS, NUMBERS & DAYS */}
      {tab === 'sounds' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="card">
            <h3 style={{ margin: '0 0 10px', fontSize: '18px', color: 'var(--navy)' }}>
              1. Swedish Special Sounds (Tap to Listen)
            </h3>
            <div className="grid-2">
              {DAY1_SOUNDS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => speakSwedish(item.sample)}
                  style={{
                    textAlign: 'start',
                    padding: '14px',
                    borderRadius: '14px',
                    border: '1.5px solid var(--border)',
                    background: '#fcfbf8',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                    <span style={{ fontSize: '20px', fontWeight: 800, color: 'var(--navy)' }}>{item.letter}</span>
                    <Volume2 size={17} color="var(--navy)" />
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: 700 }} dir="ltr">{item.sample}</div>
                  <div style={{ fontSize: '12.5px', color: 'var(--amber)', fontWeight: 700 }}>{item.phonetic}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{item.tip}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
              <h3 style={{ margin: 0, fontSize: '18px', color: 'var(--navy)' }}>
                Swedish Alphabet A–Ö (29 Letters • Tap to Hear)
              </h3>
              <span className="tag">Zero-Start Phonics</span>
            </div>
            <div className="alpha-grid" dir="ltr">
              {SWEDISH_ALPHABET.map((item) => (
                <button
                  key={item.letter}
                  type="button"
                  className="alpha-tile"
                  onClick={() => speakSwedish(`${item.letter}. ${item.sample}`)}
                >
                  <strong>{item.letter}</strong>
                  <span>{item.sample}</span>
                </button>
              ))}
            </div>

            <div className="grid-2" style={{ marginTop: '14px' }}>
              {PHONICS_RULES.map((rule) => (
                <button
                  key={rule.id}
                  type="button"
                  onClick={() => speakSwedish(rule.sample)}
                  style={{
                    textAlign: 'start',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid var(--border)',
                    background: 'var(--navy-soft)',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <strong style={{ fontSize: '14px', color: 'var(--navy)' }}>{rule.title}</strong>
                    <Volume2 size={15} color="var(--navy)" />
                  </div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--amber)', marginBottom: '4px' }} dir="ltr">
                    {rule.sample}
                  </div>
                  <div style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>{rule.tip}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid-2">
            <div className="card">
              <h3 style={{ margin: '0 0 10px', fontSize: '17px', color: 'var(--navy)' }}>
                2. Numbers (Siffror)
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {DAY1_NUMBERS.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    className="option-btn"
                    onClick={() => speakSwedish(n.swedish)}
                  >
                    <div>
                      <span className="tag" style={{ marginInlineEnd: '8px' }}>{n.digit}</span>
                      <strong dir="ltr">{n.swedish}</strong>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>/{n.phonetic}/</div>
                    </div>
                    <Volume2 size={17} color="var(--navy)" />
                  </button>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 style={{ margin: '0 0 10px', fontSize: '17px', color: 'var(--navy)' }}>
                3. Days of the Week (Veckodagar)
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {DAY1_DAYS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    className="option-btn"
                    onClick={() => speakSwedish(d.swedish)}
                  >
                    <div>
                      <strong dir="ltr">{d.swedish}</strong>{' '}
                      <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>— {d.en}</span>
                    </div>
                    <Volume2 size={17} color="var(--navy)" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TAP-TO-BUILD SENTENCES */}
      {tab === 'build' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span className="tag">
              {puzzleIdx + 1} / {SENTENCE_PUZZLES.length}
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setPickedIndices([]);
                setPuzzleStatus(null);
              }}
            >
              <RotateCcw size={14} /> {t(langCode, 'clearWords')}
            </button>
          </div>

          <div
            style={{
              padding: '14px',
              borderRadius: '14px',
              background: 'var(--navy-soft)',
              marginBottom: '16px',
              fontWeight: 800,
              fontSize: '16.5px',
              color: 'var(--navy)',
            }}
          >
            {langMeta.flag} {tSentence(puzzle.id, langCode)}
          </div>

          {/* Answer Slot */}
          <div
            dir="ltr"
            style={{
              minHeight: '64px',
              padding: '12px',
              borderRadius: '14px',
              border: '2px dashed var(--border)',
              background: '#fcfbf8',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              alignItems: 'center',
              marginBottom: '16px',
            }}
          >
            {pickedIndices.length === 0 ? (
              <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                Tap the Swedish words below in order...
              </span>
            ) : (
              pickedIndices.map((idx) => (
                <button
                  key={`picked-${idx}`}
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => handleToggleToken(idx)}
                >
                  {puzzle.words[idx]}
                </button>
              ))
            )}
          </div>

          {/* Shuffled Word Pool */}
          <div className="chip-row" dir="ltr" style={{ marginBottom: '16px' }}>
            {shuffledTokens.map((tok) => {
              const used = pickedIndices.includes(tok.idx);
              return (
                <button
                  key={`pool-${tok.idx}`}
                  type="button"
                  disabled={used}
                  className="starter-chip"
                  style={{ opacity: used ? 0.35 : 1, fontSize: '15px', padding: '8px 14px' }}
                  onClick={() => handleToggleToken(tok.idx)}
                >
                  {tok.word}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <AudioButton text={puzzle.spoken} langCode={langCode} compact />
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="btn btn-primary"
                disabled={pickedIndices.length !== puzzle.words.length}
                onClick={handleCheckPuzzle}
              >
                {t(langCode, 'checkAnswer')}
              </button>
              {puzzleStatus === 'ok' && (
                <button
                  type="button"
                  className="btn btn-gold"
                  onClick={() => {
                    setPuzzleIdx((i) => (i + 1) % SENTENCE_PUZZLES.length);
                    setPickedIndices([]);
                    setPuzzleStatus(null);
                  }}
                >
                  {t(langCode, 'nextItem')}
                </button>
              )}
            </div>
          </div>

          {puzzleStatus && (
            <div
              style={{
                marginTop: '12px',
                padding: '12px',
                borderRadius: '10px',
                fontWeight: 700,
                background: puzzleStatus === 'ok' ? 'var(--green-soft)' : 'var(--amber-soft)',
                color: puzzleStatus === 'ok' ? '#0b4f31' : '#7a4405',
              }}
            >
              {puzzleStatus === 'ok' ? t(langCode, 'correctMsg') : `${t(langCode, 'tryAgainMsg')} (${puzzle.words.join(' ')})`}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: LISTEN & TAP MEANING */}
      {tab === 'listenTap' && currentTarget && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span className="tag">
              {quizIdx + 1} / {listenCards.length}
            </span>
            <span className="tag tag-green">{langMeta.flag} {langMeta.nativeName}</span>
          </div>

          <div style={{ textAlign: 'center', padding: '14px', background: 'var(--navy-soft)', borderRadius: '14px', marginBottom: '16px' }}>
            <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--navy)', marginBottom: '10px' }}>
              Listen to Swedish and tap what it means:
            </div>
            <AudioButton text={currentTarget.swedish} langCode={langCode} />
          </div>

          <div className="grid-2" style={{ gap: '10px' }}>
            {quizOptions.map((opt) => {
              const answered = quizChoice !== null;
              const isCorrect = opt.id === currentTarget.id;
              let cls = 'option-btn';
              if (answered) {
                if (isCorrect) cls += ' correct';
                else if (quizChoice === opt.id) cls += ' wrong';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={cls}
                  onClick={() => {
                    setQuizChoice(opt.id);
                    if (isCorrect && !completedIds.includes(`lt-${currentTarget.id}`)) {
                      markCompleted(`lt-${currentTarget.id}`);
                      onAwardXp(10);
                    }
                  }}
                >
                  <span>{tVocab(opt.id, langCode)}</span>
                  {answered && isCorrect && <CheckCircle2 size={17} color="var(--green)" />}
                </button>
              );
            })}
          </div>

          {quizChoice !== null && (
            <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <strong style={{ color: quizChoice === currentTarget.id ? 'var(--green)' : 'var(--amber)' }}>
                {quizChoice === currentTarget.id ? t(langCode, 'correctMsg') : `${currentTarget.swedish} = ${tVocab(currentTarget.id, langCode)}`}
              </strong>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setQuizIdx((i) => (i + 1) % listenCards.length);
                  setQuizChoice(null);
                }}
              >
                {t(langCode, 'nextItem')}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
