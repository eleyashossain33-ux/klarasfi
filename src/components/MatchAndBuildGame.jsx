import React, { useState, useMemo } from 'react';
import { Sparkles, CheckCircle2, RotateCcw, Volume2, Puzzle, Layers, Keyboard, Flame } from 'lucide-react';
import { VOCAB_CARDS, SENTENCE_PUZZLES } from '../data/curriculum';
import { getWordArticleTag } from '../data/voiceScenarios';
import { t, tVocab, tSentence, getLangMeta } from '../data/languages';
import { speakSwedish } from '../utils/speech';
import RealLifeSprint from './RealLifeSprint';

function getSpellTarget(swedish) {
  return (swedish || '')
    .replace(/^(en|ett|att)\s+/i, '')
    .split('/')[0]
    .replace(/[.!?…]+$/g, '')
    .trim();
}

function shuffleDeterministic(arr, seed) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = (i * 7 + seed * 3 + 1) % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function MatchAndBuildGame({
  langCode,
  activeStage = 1,
  onAwardXp,
  completedIds = [],
  markCompleted,
  isPro = false,
  onOpenPaywall,
}) {
  const [gameMode, setGameMode] = useState('missions'); // 'missions' | 'match' | 'build' | 'spell'
  const [roundSeed, setRoundSeed] = useState(0);
  const [pickedSvId, setPickedSvId] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [wrongPair, setWrongPair] = useState(false);

  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [pickedIndices, setPickedIndices] = useState([]);
  const [puzzleStatus, setPuzzleStatus] = useState(null); // null | 'ok' | 'wrong'

  const [spellIdx, setSpellIdx] = useState(0);
  const [spellInput, setSpellInput] = useState('');
  const [spellStatus, setSpellStatus] = useState(null); // null | 'ok' | 'wrong'

  const langMeta = getLangMeta(langCode);

  // Pick 5 words prioritized from active stage, filling cleanly to 5 if needed
  const matchWords = useMemo(() => {
    const stagePool = VOCAB_CARDS.filter((w) => w.stage === activeStage);
    const pool = stagePool.length >= 5 ? stagePool : VOCAB_CARDS;
    const offset = (roundSeed * 3) % pool.length;
    const rotated = [...pool.slice(offset), ...pool.slice(0, offset)];
    return rotated.slice(0, 5);
  }, [activeStage, roundSeed]);

  const shuffledSwedish = useMemo(
    () => shuffleDeterministic(matchWords, roundSeed + 2),
    [matchWords, roundSeed]
  );
  const shuffledMeanings = useMemo(
    () => shuffleDeterministic(matchWords, roundSeed + 9),
    [matchWords, roundSeed]
  );

  const roundDone = matchedIds.length === matchWords.length && matchWords.length > 0;

  const handlePickSwedish = (word) => {
    if (matchedIds.includes(word.id)) return;
    setWrongPair(false);
    setPickedSvId(word.id);
    speakSwedish(word.swedish);
  };

  const handlePickMeaning = (word) => {
    if (matchedIds.includes(word.id) || !pickedSvId) return;
    if (pickedSvId === word.id) {
      const next = [...matchedIds, word.id];
      setMatchedIds(next);
      setPickedSvId(null);
      setWrongPair(false);
      speakSwedish(word.swedish);
      if (next.length === matchWords.length) {
        const roundKey = `match-s${activeStage}-r${roundSeed}`;
        if (!completedIds.includes(roundKey)) {
          markCompleted?.(roundKey);
          onAwardXp?.(20);
        }
      }
    } else {
      setWrongPair(true);
      setPickedSvId(null);
    }
  };

  const handleNextRound = () => {
    setRoundSeed((r) => r + 1);
    setMatchedIds([]);
    setPickedSvId(null);
    setWrongPair(false);
  };

  const puzzle = SENTENCE_PUZZLES[puzzleIdx] || SENTENCE_PUZZLES[0];
  const shuffledTokens = useMemo(
    () => shuffleDeterministic(puzzle.words.map((word, idx) => ({ word, idx })), puzzleIdx + 4),
    [puzzle, puzzleIdx]
  );
  const builtSentence = pickedIndices.map((idx) => puzzle.words[idx]).join(' ');

  const handleToggleToken = (idx) => {
    setPuzzleStatus(null);
    setPickedIndices((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]));
  };

  const handleCheckPuzzle = () => {
    if (builtSentence === puzzle.words.join(' ')) {
      setPuzzleStatus('ok');
      speakSwedish(puzzle.spoken);
      const idKey = `puzzle-${puzzle.id}`;
      if (!completedIds.includes(idKey)) {
        markCompleted?.(idKey);
        onAwardXp?.(15);
      }
    } else {
      setPuzzleStatus('wrong');
    }
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
        <div className="segmented">
          <button
            type="button"
            className={`seg-btn ${gameMode === 'missions' ? 'active' : ''}`}
            onClick={() => setGameMode('missions')}
          >
            <Flame size={14} />
            <span>Real Missions (6)</span>
          </button>
          <button
            type="button"
            className={`seg-btn ${gameMode === 'match' ? 'active' : ''}`}
            onClick={() => setGameMode('match')}
          >
            <Layers size={14} />
            <span>Word Match (5 Pairs)</span>
          </button>
          <button
            type="button"
            className={`seg-btn ${gameMode === 'build' ? 'active' : ''}`}
            onClick={() => setGameMode('build')}
          >
            <Puzzle size={14} />
            <span>V2 Sentence Builder</span>
          </button>
          <button
            type="button"
            className={`seg-btn ${gameMode === 'spell' ? 'active' : ''}`}
            onClick={() => setGameMode('spell')}
          >
            <Keyboard size={14} />
            <span>Spell (Stava)</span>
          </button>
        </div>

        <span className="tag tag-amber">
          <Sparkles size={13} />{' '}
          {gameMode === 'missions'
            ? 'Fun Practice • Real Sweden'
            : gameMode === 'match'
              ? `${matchedIds.length} / ${matchWords.length} Matched`
              : gameMode === 'build'
                ? `Puzzle ${puzzleIdx + 1} / ${SENTENCE_PUZZLES.length}`
                : `Word ${(spellIdx % VOCAB_CARDS.length) + 1} / ${VOCAB_CARDS.length}`}
        </span>
      </div>

      {gameMode === 'missions' && (
        <RealLifeSprint
          langCode={langCode}
          isPro={isPro}
          onOpenPaywall={onOpenPaywall}
          completedIds={completedIds}
          markCompleted={markCompleted}
          onAwardXp={onAwardXp}
        />
      )}

      {gameMode === 'match' && (
        <div>
          <p style={{ margin: '0 0 12px', fontSize: '14px', color: 'var(--text-muted)' }}>
            Tap a Swedish word on the left, then tap its {langMeta.nativeName} meaning on the right.
          </p>

          <div className="match-grid">
            {/* Left: Swedish */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {shuffledSwedish.map((word) => {
                const matched = matchedIds.includes(word.id);
                const selected = pickedSvId === word.id;
                const article = getWordArticleTag(word.swedish);
                return (
                  <button
                    key={word.id}
                    type="button"
                    dir="ltr"
                    disabled={matched}
                    className={`match-tile ${matched ? 'matched' : ''} ${selected ? 'selected' : ''}`}
                    onClick={() => handlePickSwedish(word)}
                  >
                    <span style={{ fontWeight: 700 }}>{word.swedish}</span>
                    {article && (
                      <span className={`gender-badge gender-${article}`}>{article}</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right: Native Meaning */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {shuffledMeanings.map((word) => {
                const matched = matchedIds.includes(word.id);
                return (
                  <button
                    key={`m-${word.id}`}
                    type="button"
                    disabled={matched}
                    className={`match-tile ${matched ? 'matched' : ''}`}
                    onClick={() => handlePickMeaning(word)}
                  >
                    <span>{langMeta.flag} {tVocab(word.id, langCode)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {wrongPair && (
            <div style={{ marginTop: '10px', fontSize: '13.5px', fontWeight: 700, color: 'var(--amber)' }}>
              Not a match — tap a Swedish word and try its matching meaning!
            </div>
          )}

          {roundDone && (
            <div style={{ marginTop: '14px', padding: '14px', borderRadius: '14px', background: 'var(--green-soft)', border: '1px solid #b8e6cd', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0b4f31', fontWeight: 800 }}>
                <CheckCircle2 size={18} color="var(--green)" />
                <span>5/5 Pairs Matched! +20 XP</span>
              </div>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleNextRound}>
                <RotateCcw size={14} /> Next 5 Words
              </button>
            </div>
          )}
        </div>
      )}

      {gameMode === 'build' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
            <div style={{ fontSize: '14.5px', fontWeight: 700, color: 'var(--navy)' }}>
              {langMeta.flag} {tSentence(puzzle.id, langCode)}
            </div>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => speakSwedish(puzzle.spoken)}>
              <Volume2 size={15} /> Hear Sentence
            </button>
          </div>

          {/* Assembled Sentence Drop Strip */}
          <div className="sentence-tray" dir="ltr">
            {pickedIndices.length === 0 ? (
              <span style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>
                Tap Swedish word chips below in V2 order...
              </span>
            ) : (
              pickedIndices.map((idx, pos) => (
                <button
                  key={`${idx}-${pos}`}
                  type="button"
                  className={`word-chip active ${pos === 1 ? 'v2-slot' : ''}`}
                  onClick={() => handleToggleToken(idx)}
                >
                  {puzzle.words[idx]}
                </button>
              ))
            )}
          </div>

          {/* Available Word Chips */}
          <div className="chip-row" style={{ margin: '12px 0' }} dir="ltr">
            {shuffledTokens.map((item) => {
              const used = pickedIndices.includes(item.idx);
              return (
                <button
                  key={item.idx}
                  type="button"
                  disabled={used}
                  className="word-chip"
                  style={{ opacity: used ? 0.35 : 1 }}
                  onClick={() => handleToggleToken(item.idx)}
                >
                  {item.word}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              disabled={pickedIndices.length === 0}
              onClick={handleCheckPuzzle}
            >
              <CheckCircle2 size={15} /> {t(langCode, 'checkAnswer')}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setPickedIndices([]);
                setPuzzleStatus(null);
              }}
            >
              <RotateCcw size={14} /> Clear
            </button>
            {puzzleIdx + 1 < SENTENCE_PUZZLES.length && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setPuzzleIdx((i) => i + 1);
                  setPickedIndices([]);
                  setPuzzleStatus(null);
                }}
              >
                {t(langCode, 'nextItem')} →
              </button>
            )}
          </div>

          {puzzleStatus === 'ok' && (
            <div style={{ marginTop: '12px', padding: '10px 12px', borderRadius: '10px', background: 'var(--green-soft)', color: '#0b4f31', fontWeight: 700, fontSize: '14px' }}>
              ✓ Perfect Swedish V2 order! +15 XP
            </div>
          )}
          {puzzleStatus === 'wrong' && (
            <div style={{ marginTop: '12px', padding: '10px 12px', borderRadius: '10px', background: 'var(--amber-soft)', color: '#7a4405', fontWeight: 700, fontSize: '14px' }}>
              Almost! Remember V2: the verb always sits in slot #2. Tap chips to adjust!
            </div>
          )}
        </div>
      )}

      {gameMode === 'spell' && (() => {
        const spellPool = VOCAB_CARDS.filter((w) => w.stage === activeStage);
        const activePool = spellPool.length > 0 ? spellPool : VOCAB_CARDS;
        const word = activePool[spellIdx % activePool.length];
        const target = getSpellTarget(word.swedish);
        const normalizedTarget = target.toLowerCase();
        const normalizedFull = word.swedish.replace(/[.!?…]+$/g, '').trim().toLowerCase();

        const checkSpell = () => {
          const typed = spellInput.trim().toLowerCase();
          if (!typed) return;
          if (typed === normalizedTarget || typed === normalizedFull) {
            setSpellStatus('ok');
            speakSwedish(word.swedish);
            const k = `spell-${word.id}`;
            if (!completedIds.includes(k)) {
              markCompleted?.(k);
              onAwardXp?.(15);
            }
          } else {
            setSpellStatus('wrong');
          }
        };

        return (
          <div>
            <p style={{ margin: '0 0 10px', fontSize: '14px', color: 'var(--text-muted)' }}>
              Listen and type the Swedish word (no autocorrect, just like the real SFI exam!):
            </p>

            <div style={{ padding: '14px', borderRadius: '14px', background: '#fcfbf8', border: '1px solid var(--border)', marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                <strong style={{ fontSize: '16px', color: 'var(--navy)' }}>
                  {langMeta.flag} {tVocab(word.id, langCode)}
                </strong>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => speakSwedish(word.swedish)}>
                  <Volume2 size={15} /> Hear Swedish
                </button>
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
                Hint: {target.length} letters • starts with “{target.slice(0, 1)}...”
              </div>
            </div>

            <input
              type="text"
              dir="ltr"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              value={spellInput}
              onChange={(e) => {
                setSpellInput(e.target.value);
                setSpellStatus(null);
              }}
              placeholder="Type Swedish word..."
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '12px',
                border: '1.5px solid var(--border)',
                fontSize: '16px',
                fontWeight: 700,
                marginBottom: '10px',
              }}
            />

            {/* Quick Swedish Letters Bar */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
              {['å', 'ä', 'ö'].map((ch) => (
                <button
                  key={ch}
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setSpellInput((prev) => `${prev}${ch}`);
                    setSpellStatus(null);
                  }}
                >
                  + {ch}
                </button>
              ))}
              <button type="button" className="btn btn-primary btn-sm" onClick={checkSpell}>
                <CheckCircle2 size={15} /> Check Spelling
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setSpellIdx((i) => i + 1);
                  setSpellInput('');
                  setSpellStatus(null);
                }}
              >
                Next Word →
              </button>
            </div>

            {spellStatus === 'ok' && (
              <div style={{ padding: '10px 12px', borderRadius: '10px', background: 'var(--green-soft)', color: '#0b4f31', fontWeight: 700, fontSize: '14px' }}>
                ✓ Exact Swedish spelling: “{word.swedish}”! +15 XP
              </div>
            )}
            {spellStatus === 'wrong' && (
              <div style={{ padding: '10px 12px', borderRadius: '10px', background: 'var(--amber-soft)', color: '#7a4405', fontWeight: 700, fontSize: '14px' }}>
                Close! Correct spelling is <strong>“{target}”</strong> ({word.swedish}). Listen again or try the next word!
              </div>
            )}
          </div>
        );
      })()}
    </div>
  );
}
