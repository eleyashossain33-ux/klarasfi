import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Flame,
  Heart,
  Lock,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
} from 'lucide-react';
import { REAL_LIFE_MISSIONS } from '../data/realLifeMissions';
import AudioButton from './AudioButton';
import { speakSwedish } from '../utils/speech';

function shuffleDeterministic(arr, seed) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = (i * 5 + seed * 7 + 3) % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Duolingo-style interactive Real Sweden Mission player (Listen & Pick, Fill the Blank,
 * Word Tile Builder) with live combo streak, hearts, Swedish audio, and Sweden tips.
 */
export default function RealLifeSprint({
  langCode = 'en',
  isPro = false,
  onOpenPaywall,
  completedIds = [],
  markCompleted,
  onAwardXp,
}) {
  const [missionId, setMissionId] = useState(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [hearts, setHearts] = useState(5);
  const [correctCount, setCorrectCount] = useState(0);
  const [pickedOption, setPickedOption] = useState(null);
  const [pickedTileIndices, setPickedTileIndices] = useState([]);
  const [checkedStatus, setCheckedStatus] = useState(null); // null | 'correct' | 'wrong'
  const [missionDone, setMissionDone] = useState(false);

  const activeMission = REAL_LIFE_MISSIONS.find((m) => m.id === missionId) || null;
  const step = activeMission ? activeMission.steps[stepIdx] : null;

  const tileBank = useMemo(() => {
    if (!step || step.type !== 'tiles') return [];
    const all = [...step.targetWords, ...(step.distractorWords || [])];
    return shuffleDeterministic(all, stepIdx + activeMission.id.length);
  }, [step, stepIdx, activeMission]);

  const startMission = (mission) => {
    if (!mission.free && !isPro) {
      onOpenPaywall?.();
      return;
    }
    setMissionId(mission.id);
    setStepIdx(0);
    setCombo(0);
    setMaxCombo(0);
    setHearts(5);
    setCorrectCount(0);
    setPickedOption(null);
    setPickedTileIndices([]);
    setCheckedStatus(null);
    setMissionDone(false);
    if (mission.steps[0]?.type === 'listen-pick') {
      speakSwedish(mission.steps[0].audioText);
    }
  };

  const recordOutcome = (isRight) => {
    if (isRight) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setMaxCombo((prev) => Math.max(prev, nextCombo));
      setCorrectCount((prev) => prev + 1);
      setCheckedStatus('correct');
      onAwardXp?.(10);
    } else {
      setCombo(0);
      setHearts((h) => Math.max(1, h - 1));
      setCheckedStatus('wrong');
    }
  };

  const handleOptionPick = (optIdx) => {
    if (checkedStatus || !step) return;
    setPickedOption(optIdx);
    const isRight = optIdx === step.correctIndex;
    if (step.type === 'blank' || isRight) {
      speakSwedish(step.audioText);
    }
    recordOutcome(isRight);
  };

  const handleCheckTiles = () => {
    if (checkedStatus || !step) return;
    const built = pickedTileIndices.map((idx) => tileBank[idx]).join(' ');
    const expected = step.targetWords.join(' ');
    const isRight = built === expected;
    speakSwedish(step.audioText);
    recordOutcome(isRight);
  };

  const handleContinue = () => {
    if (!activeMission) return;
    if (stepIdx < activeMission.steps.length - 1) {
      const nextIdx = stepIdx + 1;
      setStepIdx(nextIdx);
      setPickedOption(null);
      setPickedTileIndices([]);
      setCheckedStatus(null);
      if (activeMission.steps[nextIdx]?.type === 'listen-pick') {
        speakSwedish(activeMission.steps[nextIdx].audioText);
      }
      return;
    }

    setMissionDone(true);
    if (!completedIds.includes(activeMission.id)) {
      markCompleted?.(activeMission.id);
      onAwardXp?.(20);
    }
  };

  const freeDoneCount = REAL_LIFE_MISSIONS.filter((m) => m.free && completedIds.includes(m.id)).length;
  const totalDoneCount = REAL_LIFE_MISSIONS.filter((m) => completedIds.includes(m.id)).length;

  // 1. Mission Selector Screen
  if (!activeMission) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div className="card" style={{ padding: '16px', background: 'linear-gradient(135deg, #f8fbff 0%, #eef5fc 100%)', borderColor: '#c9dcf0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '18px', color: 'var(--navy)' }}>
              <Sparkles size={19} color="var(--amber)" />
              <span>Real-Life Sweden Missions</span>
            </div>
            <span className="tag tag-green">{totalDoneCount} / {REAL_LIFE_MISSIONS.length} Completed</span>
          </div>
          <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-muted)' }}>
            Fun 2-minute interactive stories from everyday Sweden. <strong>3 Free Missions (50%)</strong> open right away — unlock Workplace, Landlord &amp; SFI D Missions with Pro!
          </p>
        </div>

        <div className="grid-2">
          {REAL_LIFE_MISSIONS.map((mission) => {
            const locked = !mission.free && !isPro;
            const done = completedIds.includes(mission.id);
            return (
              <div
                key={mission.id}
                className="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '12px',
                  borderColor: done ? '#a9dfc0' : locked ? '#edd29e' : 'var(--border)',
                  background: done ? '#f6fbf8' : locked ? '#fffdf8' : '#ffffff',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span className={`tag ${locked ? 'tag-amber' : done ? 'tag-green' : 'tag-navy'}`}>
                      {locked ? <Lock size={12} /> : done ? <CheckCircle2 size={12} /> : null}
                      <span>{mission.badge}</span>
                    </span>
                    <span style={{ fontSize: '24px' }} aria-hidden="true">{mission.emoji}</span>
                  </div>
                  <h3 style={{ margin: '0 0 4px', fontSize: '17px', color: 'var(--navy)' }}>
                    {mission.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-muted)' }}>
                    {mission.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  className={`btn btn-sm ${locked ? 'btn-amber' : 'btn-primary'}`}
                  onClick={() => startMission(mission)}
                >
                  {locked ? (
                    <>
                      <Lock size={14} /> Unlock Pro Mission
                    </>
                  ) : (
                    <>
                      <span>{done ? 'Replay Mission' : 'Start Mission'}</span>
                      <ArrowRight size={14} />
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. Mission Complete Celebration + Free-to-Pro Conversion Bridge
  if (missionDone) {
    const accuracy = Math.round((correctCount / activeMission.steps.length) * 100);
    const currentIdx = REAL_LIFE_MISSIONS.findIndex((m) => m.id === activeMission.id);
    const nextMission = REAL_LIFE_MISSIONS[currentIdx + 1] || null;
    const nextLocked = nextMission && !nextMission.free && !isPro;

    return (
      <div className="card" style={{ textAlign: 'center', padding: '26px 20px', maxWidth: '620px', margin: '0 auto' }}>
        <div style={{ fontSize: '42px', marginBottom: '8px' }} aria-hidden="true">🎉</div>
        <span className="tag tag-green" style={{ marginBottom: '10px' }}>
          <Trophy size={13} /> Mission Complete!
        </span>
        <h2 style={{ margin: '0 0 6px', fontSize: '23px', color: 'var(--navy)' }}>
          {activeMission.emoji} {activeMission.title}
        </h2>
        <p style={{ margin: '0 0 16px', fontSize: '14.5px', color: 'var(--text-muted)' }}>
          Accuracy: <strong>{accuracy}%</strong> • Best Combo: <strong>{maxCombo}x 🔥</strong> • Earned up to <strong>+{correctCount * 10 + 20} XP</strong>
        </p>

        {!isPro && (freeDoneCount >= 3 || nextLocked) && (
          <div
            style={{
              padding: '16px',
              borderRadius: '14px',
              background: 'var(--amber-soft)',
              border: '1px solid #f1cf95',
              marginBottom: '16px',
              textAlign: 'left',
            }}
          >
            <div style={{ fontWeight: 800, fontSize: '15px', color: '#7a4405', marginBottom: '4px' }}>
              You mastered our Free Real-Life Sweden Practice (50% Free)!
            </div>
            <p style={{ margin: '0 0 12px', fontSize: '13.5px', color: '#7a4405' }}>
              Ready for real Workplace Boss Calls, Landlord &amp; Tvättstugan Swedish, SFI D Debates, plus all 32 lessons and Mock Exams?
            </p>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenPaywall?.()}>
              <Lock size={14} /> Unlock LättSFI Pro (All 6 Missions &amp; Kurs C–D)
            </button>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-secondary" onClick={() => setMissionId(null)}>
            <ArrowLeft size={15} /> All Missions
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => startMission(activeMission)}>
            <RotateCcw size={15} /> Replay
          </button>
          {nextMission && !nextLocked && (
            <button type="button" className="btn btn-primary" onClick={() => startMission(nextMission)}>
              <span>Next: {nextMission.title}</span>
              <ArrowRight size={15} />
            </button>
          )}
        </div>
      </div>
    );
  }

  // 3. Active Challenge Step
  const progressPct = Math.round(((stepIdx + (checkedStatus ? 1 : 0)) / activeMission.steps.length) * 100);
  const builtPreview = pickedTileIndices.map((idx) => tileBank[idx]).join(' ');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '680px', margin: '0 auto' }}>
      {/* Duolingo-style Top HUD */}
      <div className="card" style={{ padding: '14px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setMissionId(null)}
          >
            <ArrowLeft size={14} /> Missions
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="tag tag-amber">
              <Flame size={13} /> {combo}x Combo
            </span>
            <span className="tag" style={{ color: '#b42318', background: '#fef3f2' }}>
              <Heart size={13} fill="#b42318" /> {hearts}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ flex: 1, height: '10px', borderRadius: '999px', background: '#e7eef7', overflow: 'hidden' }}>
            <div
              style={{
                width: `${Math.max(12, progressPct)}%`,
                height: '100%',
                background: 'var(--green)',
                borderRadius: '999px',
                transition: 'width 0.25s ease',
              }}
            />
          </div>
          <span style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--text-muted)' }}>
            {stepIdx + 1} / {activeMission.steps.length}
          </span>
        </div>
      </div>

      {/* Interactive Challenge Card */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
          <span className="tag tag-navy">
            {activeMission.emoji} {step.speaker}
          </span>
          <span className="tag">
            {step.type === 'listen-pick' ? 'Listen & Understand' : step.type === 'blank' ? 'Fill the Gap' : 'Build Reply'}
          </span>
        </div>

        {step.type === 'listen-pick' && (
          <>
            <div
              style={{
                padding: '14px',
                borderRadius: '14px',
                background: 'var(--navy-soft)',
                marginBottom: '14px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '10px',
              }}
            >
              <div>
                <div style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--navy)', marginBottom: '4px' }}>
                  Native Swedish Audio
                </div>
                <div style={{ fontWeight: 700, fontSize: '15.5px', color: 'var(--navy)' }} lang="sv">
                  “{step.audioText}”
                </div>
              </div>
              <AudioButton text={step.audioText} langCode={langCode} showSlow compact />
            </div>

            <div style={{ fontWeight: 700, fontSize: '16px', marginBottom: '12px' }}>
              {step.question}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {step.options.map((opt, oIdx) => {
                let cls = 'option-btn';
                if (checkedStatus) {
                  if (oIdx === step.correctIndex) cls += ' correct';
                  else if (oIdx === pickedOption) cls += ' wrong';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    className={cls}
                    disabled={Boolean(checkedStatus)}
                    onClick={() => handleOptionPick(oIdx)}
                  >
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {step.type === 'blank' && (
          <>
            <div style={{ fontWeight: 700, fontSize: '15.5px', marginBottom: '12px' }}>
              {step.promptEn}
            </div>

            <div
              style={{
                padding: '16px',
                borderRadius: '14px',
                background: 'var(--surface-alt)',
                border: '1px solid var(--border)',
                fontSize: '18px',
                fontWeight: 700,
                color: 'var(--navy)',
                marginBottom: '14px',
              }}
              lang="sv"
            >
              {step.before}
              <span
                style={{
                  display: 'inline-block',
                  minWidth: '72px',
                  padding: '2px 10px',
                  margin: '0 4px',
                  borderRadius: '8px',
                  textAlign: 'center',
                  background: checkedStatus === 'correct' ? 'var(--green-soft)' : 'var(--amber-soft)',
                  borderBottom: '2px solid var(--navy)',
                }}
              >
                {pickedOption !== null ? step.options[pickedOption] : '___'}
              </span>
              {step.after}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {step.options.map((opt, oIdx) => {
                let cls = 'btn btn-secondary';
                if (checkedStatus) {
                  if (oIdx === step.correctIndex) cls = 'btn btn-primary';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    className={cls}
                    disabled={Boolean(checkedStatus)}
                    onClick={() => handleOptionPick(oIdx)}
                    lang="sv"
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {step.type === 'tiles' && (
          <>
            <div style={{ fontWeight: 700, fontSize: '16px', marginBottom: '10px' }}>
              {step.promptEn}
            </div>

            <div
              style={{
                minHeight: '58px',
                padding: '12px',
                borderRadius: '14px',
                border: '1.5px dashed #b9cde2',
                background: '#f8fbff',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                alignItems: 'center',
                marginBottom: '12px',
              }}
              dir="ltr"
            >
              {pickedTileIndices.length === 0 ? (
                <span style={{ color: 'var(--text-muted)', fontSize: '13.5px' }}>
                  Tap Swedish words below in order...
                </span>
              ) : (
                pickedTileIndices.map((bankIdx, pos) => (
                  <button
                    key={`${bankIdx}-${pos}`}
                    type="button"
                    className="btn btn-primary btn-sm"
                    disabled={Boolean(checkedStatus)}
                    onClick={() => setPickedTileIndices((prev) => prev.filter((_, p) => p !== pos))}
                    lang="sv"
                  >
                    {tileBank[bankIdx]}
                  </button>
                ))
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }} dir="ltr">
              {tileBank.map((word, idx) => {
                const used = pickedTileIndices.includes(idx);
                return (
                  <button
                    key={`${word}-${idx}`}
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={used || Boolean(checkedStatus)}
                    style={{ opacity: used ? 0.35 : 1 }}
                    onClick={() => setPickedTileIndices((prev) => [...prev, idx])}
                    lang="sv"
                  >
                    {word}
                  </button>
                );
              })}
            </div>

            {!checkedStatus && (
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!builtPreview}
                  onClick={handleCheckTiles}
                >
                  Check Swedish Reply
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setPickedTileIndices([])}
                >
                  <RotateCcw size={14} /> Clear
                </button>
              </div>
            )}
          </>
        )}

        {/* Instant Duolingo-style Feedback & Continue Footer */}
        {checkedStatus && (
          <div
            style={{
              marginTop: '16px',
              padding: '14px',
              borderRadius: '14px',
              background: checkedStatus === 'correct' ? 'var(--green-soft)' : 'var(--amber-soft)',
              border: `1px solid ${checkedStatus === 'correct' ? '#a5dec0' : '#f1cf95'}`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '6px' }}>
              <strong style={{ color: checkedStatus === 'correct' ? '#0b4f31' : '#7a4405', fontSize: '15.5px' }}>
                {checkedStatus === 'correct' ? 'Helt rätt! ✨ +10 XP' : `Correct Swedish: "${step.audioText}"`}
              </strong>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => speakSwedish(step.audioText)}
              >
                <Volume2 size={14} /> Hear Answer
              </button>
            </div>
            <p style={{ margin: '0 0 12px', fontSize: '13.5px', color: checkedStatus === 'correct' ? '#0b4f31' : '#7a4405' }}>
              {step.tip}
            </p>
            <button type="button" className="btn btn-primary" style={{ width: '100%' }} onClick={handleContinue}>
              <span>{stepIdx < activeMission.steps.length - 1 ? 'Continue' : 'Finish Mission (+20 XP)'}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
