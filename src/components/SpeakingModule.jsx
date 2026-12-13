import React, { useState, useRef, useEffect } from 'react';
import { Mic, Square, MessageCircle, CheckCircle2, Play, Users, RotateCcw, Lock, Sparkles, Lightbulb } from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { SpeechRecognition } from '@capacitor-community/speech-recognition';
import { SPEAKING_TASKS } from '../data/curriculum';
import { t } from '../data/languages';
import { speakSwedish } from '../utils/speech';
import AudioButton from './AudioButton';

export default function SpeakingModule({
  langCode,
  onAwardXp,
  completedIds,
  markCompleted,
  isPro = false,
  onOpenPaywall,
  onOpenVoiceCoach,
}) {
  const [selectedId, setSelectedId] = useState(SPEAKING_TASKS[0].id);
  const [recording, setRecording] = useState(false);
  const [audioUrls, setAudioUrls] = useState({});
  const [micError, setMicError] = useState('');
  const [rubricChecks, setRubricChecks] = useState({});
  const [partnerStep, setPartnerStep] = useState(0); // 0 = intro, 2 = partner follow-up
  const [chosenReply, setChosenReply] = useState('');
  const [speechText, setSpeechText] = useState('');
  const [listeningLive, setListeningLive] = useState(false);
  const [showWhyTip, setShowWhyTip] = useState(false);

  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const liveTranscriptRef = useRef('');
  const webRecRef = useRef(null);

  const task = SPEAKING_TASKS.find((s) => s.id === selectedId) || SPEAKING_TASKS[0];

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

  const startRecording = async () => {
    setMicError('');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicError('Microphone recording is unavailable in this browser. Practice speaking aloud using the prompts!');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferredMime =
        typeof MediaRecorder.isTypeSupported === 'function'
          ? ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg'].find((m) =>
              MediaRecorder.isTypeSupported(m)
            )
          : '';
      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const actualMime = recorder.mimeType || preferredMime || 'audio/mp4';
        const blob = new Blob(chunksRef.current, { type: actualMime });
        const url = URL.createObjectURL(blob);
        setAudioUrls((prev) => {
          if (prev[task.id]) URL.revokeObjectURL(prev[task.id]);
          return { ...prev, [task.id]: url };
        });
        stream.getTracks().forEach((tr) => tr.stop());
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch {
      setMicError('Microphone permission was denied or unavailable. Practice speaking aloud and check your rubric below.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  const finishLiveSpeech = (transcript) => {
    setListeningLive(false);
    const cleaned = (transcript || '').trim();
    if (cleaned) {
      setSpeechText(cleaned);
      setChosenReply(cleaned);
      setPartnerStep(2);
      speakSwedish(task.partnerFollowUp);
    } else {
      setMicError('No Swedish words detected. Speak clearly near the mic or tap a reply card below!');
    }
  };

  const stopSwedishRecognition = async () => {
    if (Capacitor.isNativePlatform()) {
      try {
        await SpeechRecognition.stop();
        await SpeechRecognition.removeAllListeners();
      } catch {
        // ignore stop errors
      }
      finishLiveSpeech(liveTranscriptRef.current);
      return;
    }

    if (webRecRef.current) {
      try {
        webRecRef.current.stop();
      } catch {
        // ignore
      }
      setListeningLive(false);
    }
  };

  const startSwedishRecognition = async () => {
    if (listeningLive) {
      await stopSwedishRecognition();
      return;
    }

    setMicError('');
    liveTranscriptRef.current = '';

    // 1. Native iOS / Android path using Apple SFSpeechRecognizer (sv-SE)
    if (Capacitor.isNativePlatform()) {
      try {
        const { available } = await SpeechRecognition.available();
        if (!available) {
          setMicError('Speech recognition is not available on this device. Use the voice recorder or tap a reply below!');
          return;
        }
        const perms = await SpeechRecognition.requestPermissions();
        if (perms.speechRecognition !== 'granted') {
          setMicError('Please allow Microphone & Speech Recognition in iPhone Settings -> LättSFI.');
          return;
        }

        await SpeechRecognition.removeAllListeners();
        await SpeechRecognition.addListener('partialResults', (data) => {
          const text = data?.matches?.[0] || '';
          if (text) {
            liveTranscriptRef.current = text;
            setSpeechText(text);
          }
        });

        setListeningLive(true);
        const result = await SpeechRecognition.start({
          language: 'sv-SE',
          maxResults: 3,
          partialResults: true,
          popup: false,
        });

        if (result?.matches?.[0]) {
          liveTranscriptRef.current = result.matches[0];
        }
      } catch (err) {
        setListeningLive(false);
        setMicError(err?.message || 'Could not start Swedish speech recognition. Try tapping a reply card below!');
      }
      return;
    }

    // 2. Desktop Web Speech API fallback (Chrome / Edge)
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setMicError('Live Swedish speech-to-text requires the iOS app, Chrome, or Edge. Tap a reply card or use Record!');
      return;
    }
    const rec = new SpeechRec();
    rec.lang = 'sv-SE';
    rec.interimResults = false;
    webRecRef.current = rec;
    setListeningLive(true);

    rec.onresult = (e) => {
      const transcript = e.results?.[0]?.[0]?.transcript || '';
      finishLiveSpeech(transcript);
    };
    rec.onerror = () => {
      setListeningLive(false);
      setMicError('Could not hear Swedish speech. Try tapping one of the Swedish reply cards below!');
    };
    rec.onend = () => {
      setListeningLive(false);
    };
    rec.start();
  };

  const handleSelectReply = (reply) => {
    setChosenReply(reply);
    setPartnerStep(2);
    speakSwedish(task.partnerFollowUp);
  };

  const toggleRubric = (key) => {
    const idKey = `${task.id}-${key}`;
    setRubricChecks((prev) => ({ ...prev, [idKey]: !prev[idKey] }));
  };

  const handleFinish = () => {
    if (!completedIds.includes(task.id)) {
      markCompleted(task.id);
      onAwardXp(20);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Futuristic Voice AI Coach Banner */}
      <div className="card" style={{ borderColor: '#bfd4e6', background: 'linear-gradient(135deg, #0b3b60 0%, #145485 100%)', color: '#ffffff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <span className="hero-badge" style={{ marginBottom: '6px' }}>
              <Sparkles size={13} /> New • Interactive AI Voice Partner
            </span>
            <h2 style={{ margin: '0 0 4px', fontSize: '19px', color: '#ffffff' }}>
              Talk Live with Svea Voice AI
            </h2>
            <p style={{ margin: 0, fontSize: '13.5px', color: 'rgba(255,255,255,0.86)' }}>
              Multi-turn Swedish conversations (Café, Doctor, Interview, SFI D) with instant Grade-A tips.
            </p>
          </div>
          <button type="button" className="btn btn-gold" onClick={() => onOpenVoiceCoach?.()}>
            <Mic size={16} />
            <span>Open Voice Coach</span>
          </button>
        </div>
      </div>

      <div className="card" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MessageCircle size={20} color="var(--navy)" />
            <h2 style={{ margin: 0, fontSize: '19px' }}>{t(langCode, 'navSpeak')} — Partner & Mic</h2>
          </div>
          <span className="tag">Official SFI D Themes</span>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {SPEAKING_TASKS.map((item, idx) => {
            const locked = idx > 1 && !isPro;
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
                  if (recording) stopRecording();
                  if (listeningLive) stopSwedishRecognition();
                  setSelectedId(item.id);
                  setMicError('');
                  setPartnerStep(0);
                  setChosenReply('');
                  setSpeechText('');
                }}
              >
                {locked && <Lock size={13} />}
                <span>{item.theme}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Swedish Partner Simulator */}
      <div className="card" style={{ borderColor: '#bfd4e6', background: '#f7fbff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Users size={19} color="var(--navy)" />
            <h3 style={{ margin: 0, fontSize: '17px', color: 'var(--navy)' }}>
              SFI D Partner Conversation Simulator
            </h3>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              if (listeningLive) stopSwedishRecognition();
              setPartnerStep(0);
              setChosenReply('');
              setSpeechText('');
              setMicError('');
            }}
          >
            <RotateCcw size={14} /> Restart Dialogue
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Partner Turn 1 */}
          <div style={{ padding: '14px', borderRadius: '14px', background: '#ffffff', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--navy)', marginBottom: '4px' }}>
              SWEDISH EXAM PARTNER:
            </div>
            <div style={{ fontSize: '15.5px', fontWeight: 600, marginBottom: '10px' }} dir="ltr">
              “{task.partnerTurn1}”
            </div>
            <AudioButton text={task.partnerTurn1} langCode={langCode} compact />
          </div>

          {/* Learner Reply Options or Live Speech */}
          {partnerStep === 0 && (
            <div>
              <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '8px' }}>
                Speak your Swedish answer aloud (or tap a model response to practice):
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {task.partnerReplies.map((reply) => (
                  <button
                    key={reply}
                    type="button"
                    className="option-btn"
                    dir="ltr"
                    onClick={() => handleSelectReply(reply)}
                  >
                    <span>“{reply}”</span>
                  </button>
                ))}
              </div>
              <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`btn btn-sm ${listeningLive ? 'btn-danger' : 'btn-primary'}`}
                  onClick={startSwedishRecognition}
                >
                  {listeningLive ? <Square size={14} /> : <Mic size={15} />}
                  <span>{listeningLive ? 'Stop & Send Swedish' : 'Speak Swedish Live (sv-SE)'}</span>
                </button>
                {listeningLive && speechText && (
                  <span style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--navy)' }} dir="ltr">
                    “{speechText}”
                  </span>
                )}
              </div>
              {micError && (
                <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--amber)' }}>{micError}</p>
              )}
            </div>
          )}

          {partnerStep >= 2 && (
            <>
              <div style={{ padding: '12px 14px', borderRadius: '14px', background: 'var(--green-soft)', border: '1px solid #b8e6cd' }}>
                <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--green)', marginBottom: '4px' }}>
                  YOU SAID {speechText ? '(Recognized sv-SE)' : ''}:
                </div>
                <div style={{ fontSize: '15px', fontWeight: 600 }} dir="ltr">“{chosenReply}”</div>
              </div>

              <div style={{ padding: '14px', borderRadius: '14px', background: '#ffffff', border: '1px solid var(--border)' }}>
                <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--navy)', marginBottom: '4px' }}>
                  PARTNER FOLLOW-UP:
                </div>
                <div style={{ fontSize: '15.5px', fontWeight: 600, marginBottom: '10px' }} dir="ltr">
                  “{task.partnerFollowUp}”
                </div>
                <AudioButton text={task.partnerFollowUp} langCode={langCode} compact />
              </div>

              <div style={{ padding: '12px 14px', borderRadius: '14px', background: '#fffdf7', border: '1px solid #f1cf95' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '12px', fontWeight: 800, color: '#8f5306' }}>
                    SFI D GODKÄNT (G) TIP:
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setShowWhyTip((v) => !v)}
                  >
                    <Lightbulb size={14} /> Why?
                  </button>
                </div>
                <div style={{ fontSize: '14px', fontWeight: 600, marginTop: '4px' }} dir="ltr">
                  {/(eftersom|därför|å ena sidan)/i.test(chosenReply)
                    ? 'Great linking words! Add a closing question ("Vad tycker du?") to earn full discussion points.'
                    : `Try expanding with a reason: "${task.partnerReplies[1] || task.starters[0]}"`}
                </div>
                {showWhyTip && (
                  <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid #f3dfb8', fontSize: '13px', color: '#7a4405' }}>
                    In the SFI D speaking test, examiners look for 2 things: (1) explaining why with <em>eftersom / därför</em>, and (2) interacting with your partner!
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Topic Card + Mic Recorder */}
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card">
          <span className="tag tag-amber" style={{ marginBottom: '8px' }}>{task.theme}</span>
          <h3 style={{ margin: '0 0 10px', fontSize: '18px', color: 'var(--navy)' }}>{task.title}</h3>
          <div className="passage-box" style={{ marginBottom: '14px' }}>{task.promptSv}</div>
          <AudioButton text={task.promptSv} langCode={langCode} />

          <div style={{ marginTop: '14px' }}>
            <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '6px', color: 'var(--navy)' }}>
              Extra Discussion Questions:
            </div>
            <ul style={{ margin: 0, paddingInlineStart: '18px', fontSize: '14px' }}>
              {task.followUps.map((fq) => (
                <li key={fq} style={{ marginBottom: '4px' }}>{fq}</li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div className="card">
            <h3 style={{ margin: '0 0 10px', fontSize: '16px' }}>Helpful Sentence Starters</h3>
            <div className="chip-row" style={{ marginBottom: '14px' }}>
              {task.starters.map((st) => (
                <span
                  key={st}
                  dir="ltr"
                  style={{
                    padding: '7px 12px',
                    borderRadius: '10px',
                    background: 'var(--navy-soft)',
                    color: 'var(--navy)',
                    fontSize: '13.5px',
                    fontWeight: 600,
                  }}
                >
                  “{st}”
                </span>
              ))}
            </div>

            <div style={{ padding: '14px', borderRadius: '14px', background: 'var(--surface-alt)', border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ fontWeight: 700, fontSize: '14.5px' }}>Record & Listen Back</div>
                {!recording ? (
                  <button type="button" className="btn btn-primary btn-sm" onClick={startRecording}>
                    <Mic size={15} />
                    <span>{t(langCode, 'recordVoice')}</span>
                  </button>
                ) : (
                  <button type="button" className="btn btn-danger btn-sm" onClick={stopRecording}>
                    <Square size={15} />
                    <span>{t(langCode, 'stopRecord')}</span>
                  </button>
                )}
              </div>

              {micError && (
                <p style={{ margin: '10px 0 0', fontSize: '13px', color: 'var(--amber)' }}>{micError}</p>
              )}

              {audioUrls[task.id] && (
                <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <Play size={16} color="var(--green)" />
                  <audio controls src={audioUrls[task.id]} style={{ height: '36px', maxWidth: '100%' }} />
                </div>
              )}
            </div>
          </div>

          <div className="card">
            <h3 style={{ margin: '0 0 10px', fontSize: '16px' }}>SFI D Oral Exam Self-Check</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px' }}>
              {[
                { key: 'opinion', label: 'I explained my opinion clearly with "eftersom" or "därför".' },
                { key: 'time', label: 'I spoke for 60–90 seconds without stopping.' },
                { key: 'partner', label: 'I asked my partner a follow-up question ("Vad tycker du?").' },
              ].map((item) => {
                const checked = !!rubricChecks[`${task.id}-${item.key}`];
                return (
                  <button
                    key={item.key}
                    type="button"
                    className={`option-btn ${checked ? 'correct' : ''}`}
                    onClick={() => toggleRubric(item.key)}
                  >
                    <span>{item.label}</span>
                    {checked && <CheckCircle2 size={16} color="var(--green)" />}
                  </button>
                );
              })}
            </div>

            <button type="button" className="btn btn-primary" onClick={handleFinish}>
              <CheckCircle2 size={16} />
              <span>{completedIds.includes(task.id) ? 'Speaking Practised (+20 XP)' : 'Complete Speaking (+20 XP)'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
