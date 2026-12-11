import React, { useState, useRef } from 'react';
import { Mic, Square, MessageCircle, CheckCircle2, Play, Users, RotateCcw } from 'lucide-react';
import { SPEAKING_TASKS } from '../data/curriculum';
import { t } from '../data/languages';
import { speakSwedish } from '../utils/speech';
import AudioButton from './AudioButton';

export default function SpeakingModule({ langCode, onAwardXp, completedIds, markCompleted }) {
  const [selectedId, setSelectedId] = useState(SPEAKING_TASKS[0].id);
  const [recording, setRecording] = useState(false);
  const [audioUrls, setAudioUrls] = useState({});
  const [micError, setMicError] = useState('');
  const [rubricChecks, setRubricChecks] = useState({});
  const [partnerStep, setPartnerStep] = useState(0); // 0 = intro, 1 = user replied, 2 = partner follow-up
  const [chosenReply, setChosenReply] = useState('');
  const [speechText, setSpeechText] = useState('');

  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const task = SPEAKING_TASKS.find((s) => s.id === selectedId) || SPEAKING_TASKS[0];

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

  const startSwedishRecognition = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setMicError('Live Swedish speech-to-text requires Chrome/Edge. Use the voice recorder or tap a reply below!');
      return;
    }
    setMicError('');
    const rec = new SpeechRec();
    rec.lang = 'sv-SE';
    rec.interimResults = false;
    rec.onresult = (e) => {
      const transcript = e.results?.[0]?.[0]?.transcript || '';
      setSpeechText(transcript);
      if (transcript) {
        setChosenReply(transcript);
        setPartnerStep(2);
        speakSwedish(task.partnerFollowUp);
      }
    };
    rec.onerror = () => {
      setMicError('Could not hear Swedish speech. Try tapping one of the Swedish reply cards below!');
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
      <div className="card" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MessageCircle size={20} color="var(--navy)" />
            <h2 style={{ margin: 0, fontSize: '19px' }}>{t(langCode, 'navSpeak')} — Partner & Mic</h2>
          </div>
          <span className="tag">Official SFI D Themes</span>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {SPEAKING_TASKS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`btn ${item.id === task.id ? 'btn-primary' : 'btn-secondary'} btn-sm`}
              onClick={() => {
                if (recording) stopRecording();
                setSelectedId(item.id);
                setMicError('');
                setPartnerStep(0);
                setChosenReply('');
                setSpeechText('');
              }}
            >
              <span>{item.theme}</span>
            </button>
          ))}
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
              setPartnerStep(0);
              setChosenReply('');
              setSpeechText('');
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
              <div style={{ marginTop: '10px' }}>
                <button type="button" className="btn btn-secondary btn-sm" onClick={startSwedishRecognition}>
                  <Mic size={15} />
                  <span>Speak Swedish Live (sv-SE)</span>
                </button>
              </div>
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
