import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Mic,
  Square,
  Volume2,
  Sparkles,
  Lightbulb,
  RotateCcw,
  Lock,
  CheckCircle2,
  ArrowRight,
  Eye,
  EyeOff,
} from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { SpeechRecognition } from '@capacitor-community/speech-recognition';
import { VOICE_SCENARIOS, evaluateVoiceTurn } from '../data/voiceScenarios';
import { speakSwedish, stopSpeaking } from '../utils/speech';

export default function VoiceCoachModal({
  isOpen,
  onClose,
  isPro = false,
  onOpenPaywall,
  onAwardXp,
  completedIds = [],
  markCompleted,
}) {
  const [scenarioId, setScenarioId] = useState(VOICE_SCENARIOS[0].id);
  const [turnIdx, setTurnIdx] = useState(0);
  const [phase, setPhase] = useState('idle'); // 'idle' | 'speaking' | 'listening' | 'feedback' | 'done'
  const [showMeaning, setShowMeaning] = useState(true);
  const [showWhy, setShowWhy] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [micError, setMicError] = useState('');

  const liveTranscriptRef = useRef('');
  const webRecRef = useRef(null);

  const scenario = VOICE_SCENARIOS.find((s) => s.id === scenarioId) || VOICE_SCENARIOS[0];
  const turn = scenario.turns[turnIdx] || scenario.turns[0];

  const playTurnAudio = (text, rate = 0.94) => {
    setPhase('speaking');
    speakSwedish(text, {
      rate,
      onStart: () => setPhase('speaking'),
      onEnd: () => setPhase((p) => (p === 'speaking' ? 'idle' : p)),
      onError: () => setPhase((p) => (p === 'speaking' ? 'idle' : p)),
    });
  };

  useEffect(() => {
    if (!isOpen) {
      stopSpeaking();
      return;
    }
    speakSwedish(turn.aiPrompt, {
      rate: 0.94,
      onStart: () => setPhase('speaking'),
      onEnd: () => setPhase((p) => (p === 'speaking' ? 'idle' : p)),
      onError: () => setPhase((p) => (p === 'speaking' ? 'idle' : p)),
    });
    return () => {
      stopSpeaking();
    };
  }, [isOpen, scenarioId, turnIdx, turn.aiPrompt]);

  useEffect(() => {
    return () => {
      if (Capacitor.isNativePlatform()) {
        SpeechRecognition.removeAllListeners().catch(() => {});
      }
      if (webRecRef.current) {
        try {
          webRecRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  if (!isOpen) return null;

  const submitTranscript = (rawText) => {
    const cleaned = (rawText || '').trim();
    if (!cleaned) {
      setPhase('idle');
      setMicError('Could not hear Swedish clearly. Speak near the mic or tap a quick reply below.');
      return;
    }
    setSpokenText(cleaned);
    setFeedback(evaluateVoiceTurn(cleaned, turn));
    setShowWhy(false);
    setPhase('feedback');
  };

  const stopListening = async () => {
    if (Capacitor.isNativePlatform()) {
      try {
        await SpeechRecognition.stop();
        await SpeechRecognition.removeAllListeners();
      } catch {
        // ignore stop errors
      }
      submitTranscript(liveTranscriptRef.current);
      return;
    }
    if (webRecRef.current) {
      try {
        webRecRef.current.stop();
      } catch {
        // ignore
      }
      setPhase('idle');
    }
  };

  const startListening = async () => {
    if (phase === 'listening') {
      await stopListening();
      return;
    }

    stopSpeaking();
    setMicError('');
    setSpokenText('');
    liveTranscriptRef.current = '';

    if (Capacitor.isNativePlatform()) {
      try {
        const { available } = await SpeechRecognition.available();
        if (!available) {
          setMicError('Speech recognition unavailable on this device. Tap a quick reply below!');
          return;
        }
        const perms = await SpeechRecognition.requestPermissions();
        if (perms.speechRecognition !== 'granted') {
          setMicError('Allow Microphone & Speech Recognition in iPhone Settings -> LättSFI.');
          return;
        }
        await SpeechRecognition.removeAllListeners();
        await SpeechRecognition.addListener('partialResults', (data) => {
          const text = data?.matches?.[0] || '';
          if (text) {
            liveTranscriptRef.current = text;
            setSpokenText(text);
          }
        });
        setPhase('listening');
        const res = await SpeechRecognition.start({
          language: 'sv-SE',
          maxResults: 3,
          partialResults: true,
          popup: false,
        });
        if (res?.matches?.[0]) {
          liveTranscriptRef.current = res.matches[0];
        }
      } catch (err) {
        setPhase('idle');
        setMicError(err?.message || 'Could not start speech recognition. Tap a quick reply below.');
      }
      return;
    }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setMicError('Live voice requires iOS app, Chrome, or Edge. Tap a Swedish reply chip below to hear & practice!');
      return;
    }
    const rec = new SpeechRec();
    rec.lang = 'sv-SE';
    rec.interimResults = false;
    webRecRef.current = rec;
    setPhase('listening');

    rec.onresult = (e) => {
      submitTranscript(e.results?.[0]?.[0]?.transcript || '');
    };
    rec.onerror = () => {
      setPhase('idle');
      setMicError('No Swedish speech caught. Tap a reply chip below or try again!');
    };
    rec.onend = () => {
      setPhase((p) => (p === 'listening' ? 'idle' : p));
    };
    rec.start();
  };

  const handleQuickReply = (svText) => {
    setMicError('');
    speakSwedish(svText, { rate: 0.94 });
    submitTranscript(svText);
  };

  const handleNextTurn = () => {
    setFeedback(null);
    setSpokenText('');
    setShowWhy(false);
    setMicError('');
    if (turnIdx + 1 < scenario.turns.length) {
      setTurnIdx((i) => i + 1);
    } else {
      setPhase('done');
      if (!completedIds.includes(scenario.id)) {
        markCompleted?.(scenario.id);
        onAwardXp?.(30);
      }
    }
  };

  const selectScenario = (item) => {
    if (!item.free && !isPro) {
      onOpenPaywall?.();
      return;
    }
    stopSpeaking();
    setScenarioId(item.id);
    setTurnIdx(0);
    setFeedback(null);
    setSpokenText('');
    setShowWhy(false);
    setMicError('');
    setPhase('idle');
  };

  const resetScenario = () => {
    stopSpeaking();
    setTurnIdx(0);
    setFeedback(null);
    setSpokenText('');
    setShowWhy(false);
    setMicError('');
    playTurnAudio(scenario.turns[0].aiPrompt, 0.94);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Svea Voice AI Coach">
      <div className="modal-card voice-modal-card">
        {/* Top Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="tag tag-amber">
              <Sparkles size={13} /> Svea Voice AI
            </span>
            <span style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--text-muted)' }}>
              Turn {Math.min(turnIdx + 1, scenario.turns.length)} / {scenario.turns.length}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button type="button" className="btn btn-ghost btn-sm" onClick={resetScenario} aria-label="Restart">
              <RotateCcw size={15} />
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                stopSpeaking();
                onClose();
              }}
              aria-label="Close Voice Coach"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Clean Scenario Selector */}
        <div className="chip-row" style={{ marginBottom: '14px' }}>
          {VOICE_SCENARIOS.map((item) => {
            const locked = !item.free && !isPro;
            const active = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => selectScenario(item)}
              >
                {locked && <Lock size={12} />}
                <span>{item.place}</span>
              </button>
            );
          })}
        </div>

        {phase !== 'done' ? (
          <>
            {/* Futuristic Calm Voice Stage */}
            <div className="voice-stage">
              <div className={`voice-orb ${phase}`} onClick={startListening} role="button" tabIndex={0}>
                <div className="voice-orb-core">
                  {phase === 'listening' ? (
                    <Square size={26} color="#ffffff" />
                  ) : phase === 'speaking' ? (
                    <Volume2 size={28} color="#ffffff" />
                  ) : (
                    <Mic size={28} color="#ffffff" />
                  )}
                </div>
              </div>

              <div className="voice-state-label">
                {phase === 'speaking'
                  ? 'Svea is speaking Swedish...'
                  : phase === 'listening'
                    ? 'Listening (sv-SE)... Tap orb to send'
                    : phase === 'feedback'
                      ? 'Review your Swedish reply below'
                      : 'Tap the orb to answer in Swedish'}
              </div>

              <div className="voice-ai-bubble" dir="ltr">
                “{turn.aiPrompt}”
              </div>

              {showMeaning && (
                <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.82)', marginTop: '4px' }}>
                  {turn.aiMeaning}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
                <button
                  type="button"
                  className="btn btn-sm"
                  style={{ background: '#ffffff', color: 'var(--navy)' }}
                  onClick={() => playTurnAudio(turn.aiPrompt, 0.94)}
                >
                  <Volume2 size={14} /> Replay
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  style={{ background: 'rgba(255,255,255,0.16)', color: '#ffffff', borderColor: 'rgba(255,255,255,0.28)' }}
                  onClick={() => playTurnAudio(turn.aiPrompt, 0.75)}
                >
                  Slow 0.75x
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  style={{ background: 'rgba(255,255,255,0.16)', color: '#ffffff', borderColor: 'rgba(255,255,255,0.28)' }}
                  onClick={() => setShowMeaning((v) => !v)}
                >
                  {showMeaning ? <EyeOff size={14} /> : <Eye size={14} />}
                  <span>{showMeaning ? 'Hide Hint' : 'Hint'}</span>
                </button>
              </div>
            </div>

            {/* Live Transcript or Speak Action */}
            {!feedback && (
              <div style={{ marginTop: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
                  <button
                    type="button"
                    className={`btn ${phase === 'listening' ? 'btn-danger' : 'btn-primary'}`}
                    style={{ width: '100%' }}
                    onClick={startListening}
                  >
                    {phase === 'listening' ? <Square size={16} /> : <Mic size={16} />}
                    <span>
                      {phase === 'listening'
                        ? 'Stop & Send Swedish Reply'
                        : 'Speak Your Reply (sv-SE)'}
                    </span>
                  </button>
                </div>

                {spokenText && (
                  <div style={{ padding: '10px 12px', borderRadius: '12px', background: 'var(--navy-soft)', fontSize: '14px', fontWeight: 600, marginBottom: '10px' }} dir="ltr">
                    Hearing: “{spokenText}”
                  </div>
                )}

                {micError && (
                  <div style={{ fontSize: '13px', color: 'var(--amber)', marginBottom: '10px', textAlign: 'center' }}>
                    {micError}
                  </div>
                )}

                <div style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '8px' }}>
                  Or tap to hear & answer:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {turn.quickReplies.map((qr) => (
                    <button
                      key={qr.sv}
                      type="button"
                      className="option-btn"
                      dir="ltr"
                      onClick={() => handleQuickReply(qr.sv)}
                    >
                      <div>
                        <span className="tag" style={{ marginInlineEnd: '8px' }}>{qr.label}</span>
                        <span>“{qr.sv}”</span>
                      </div>
                      <Volume2 size={15} color="var(--navy)" style={{ flexShrink: 0 }} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Instant Feedback & "Say It Like Grade A" */}
            {feedback && (
              <div style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ padding: '12px 14px', borderRadius: '14px', background: 'var(--surface-alt)', border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px', marginBottom: '6px' }}>
                    <span className={`tag ${feedback.ratingKind === 'green' ? 'tag-green' : 'tag-amber'}`}>
                      {feedback.rating}
                    </span>
                  </div>
                  <div style={{ fontSize: '14.5px', fontWeight: 700 }} dir="ltr">
                    You: “{spokenText}”
                  </div>
                  <div style={{ fontSize: '13.5px', color: 'var(--text-muted)', marginTop: '4px' }}>
                    {feedback.coachNote}
                  </div>
                </div>

                {/* Grade A Upgrade + Why? Toggle */}
                <div style={{ padding: '12px 14px', borderRadius: '14px', background: '#f5fbf8', border: '1px solid #b8e6cd' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--green)' }}>
                      SAY IT FOR GODKÄNT (SFI D PASS):
                    </span>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => speakSwedish(feedback.gradeAUpgrade)}
                      >
                        <Volume2 size={14} /> Hear
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setShowWhy((v) => !v)}
                      >
                        <Lightbulb size={14} /> Why?
                      </button>
                    </div>
                  </div>
                  <div style={{ fontSize: '14.5px', fontWeight: 600 }} dir="ltr">
                    “{feedback.gradeAUpgrade}”
                  </div>
                  {showWhy && (
                    <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid #cdebd9', fontSize: '13px', color: '#0d4e31' }}>
                      {feedback.whyRule}
                    </div>
                  )}
                </div>

                <button type="button" className="btn btn-primary" onClick={handleNextTurn}>
                  <span>{turnIdx + 1 < scenario.turns.length ? 'Next Voice Turn' : 'Finish Conversation (+30 XP)'}</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '18px 8px' }}>
            <CheckCircle2 size={44} color="var(--green)" style={{ marginBottom: '10px' }} />
            <h3 style={{ margin: '0 0 6px', fontSize: '20px', color: 'var(--navy)' }}>
              Conversation Complete! +30 XP
            </h3>
            <p style={{ margin: '0 0 16px', fontSize: '14px', color: 'var(--text-muted)' }}>
              You completed “{scenario.title}” in real Swedish. Practice again or try another daily situation!
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-secondary" onClick={resetScenario}>
                <RotateCcw size={15} /> Practice Again
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  stopSpeaking();
                  onClose();
                }}
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
