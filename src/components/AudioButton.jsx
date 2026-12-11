import React, { useState, useEffect } from 'react';
import { Volume2, Square, Gauge, AlertCircle } from 'lucide-react';
import {
  speakSwedish,
  stopSpeaking,
  isSpeechSupported,
  hasStudioAudio,
  getPreferredSwedishVoice,
  subscribeVoicesChanged,
} from '../utils/speech';
import { t } from '../data/languages';

export default function AudioButton({ text, langCode = 'en', showSlow = true, compact = false }) {
  const [playingMode, setPlayingMode] = useState(null); // 'normal' | 'slow' | null
  const [audioHint, setAudioHint] = useState('');
  const [svVoice, setSvVoice] = useState(() => getPreferredSwedishVoice());
  const isStudio = hasStudioAudio(text);

  useEffect(() => {
    const refresh = () => setSvVoice(getPreferredSwedishVoice());
    refresh();
    return subscribeVoicesChanged(refresh);
  }, []);

  const handlePlay = (rate, mode) => {
    if (playingMode === mode) {
      stopSpeaking();
      setPlayingMode(null);
      return;
    }

    setAudioHint('');
    if (!isSpeechSupported()) {
      setAudioHint('Audio playback is unavailable in this browser.');
      return;
    }

    const ok = speakSwedish(text, {
      rate,
      onStart: () => setPlayingMode(mode),
      onEnd: () => setPlayingMode(null),
      onError: (msg) => {
        setPlayingMode(null);
        if (msg && msg !== 'interrupted' && msg !== 'canceled') {
          setAudioHint(msg);
        }
      },
    });

    if (ok) {
      setPlayingMode(mode);
    }
  };

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', gap: '5px', alignItems: 'center' }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
        <button
          type="button"
          className={`btn ${playingMode === 'normal' ? 'btn-gold' : 'btn-secondary'} ${compact ? 'btn-sm' : ''}`}
          onClick={() => handlePlay(0.96, 'normal')}
          aria-label="Play Swedish audio"
        >
          {playingMode === 'normal' ? <Square size={14} /> : <Volume2 size={15} />}
          <span>{playingMode === 'normal' ? 'Stop' : t(langCode, 'playAudio')}</span>
        </button>

        {showSlow && (
          <button
            type="button"
            className={`btn ${playingMode === 'slow' ? 'btn-gold' : 'btn-ghost'} ${compact ? 'btn-sm' : ''}`}
            onClick={() => handlePlay(0.75, 'slow')}
            aria-label="Play slow Swedish audio"
          >
            <Gauge size={14} />
            <span>{t(langCode, 'slowAudio')}</span>
          </button>
        )}
      </div>

      {!compact && (isStudio || svVoice) && (
        <span style={{ fontSize: '11.5px', opacity: 0.85 }}>
          {isStudio ? '🇸🇪 Native Swedish Audio (sv-SE)' : `🇸🇪 ${svVoice.name} (${svVoice.lang})`}
        </span>
      )}

      {audioHint && (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '12px',
            color: 'var(--amber)',
            maxWidth: '340px',
            textAlign: 'center',
          }}
        >
          <AlertCircle size={13} style={{ flexShrink: 0 }} />
          <span>{audioHint}</span>
        </span>
      )}
    </div>
  );
}
