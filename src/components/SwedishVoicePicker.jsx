import React, { useState, useEffect } from 'react';
import { Volume2, CheckCircle2 } from 'lucide-react';
import {
  getSwedishVoices,
  getPreferredSwedishVoice,
  setPreferredSwedishVoice,
  subscribeVoicesChanged,
  speakSwedish,
  getStudioAudioCount,
} from '../utils/speech';

export default function SwedishVoicePicker() {
  const [voices, setVoices] = useState(() => getSwedishVoices());
  const [selectedUri, setSelectedUri] = useState(() => getPreferredSwedishVoice()?.voiceURI || '');
  const studioCount = getStudioAudioCount();

  useEffect(() => {
    const refresh = () => {
      const list = getSwedishVoices();
      setVoices(list);
      const pref = getPreferredSwedishVoice();
      if (pref) setSelectedUri(pref.voiceURI);
    };
    refresh();
    return subscribeVoicesChanged(refresh);
  }, []);

  const handleChange = (uri) => {
    setSelectedUri(uri);
    setPreferredSwedishVoice(uri);
    speakSwedish('Hej! Nu lyssnar du på tydlig rikssvenska.');
  };

  return (
    <div className="card" style={{ padding: '16px', background: '#fcfbf8' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, color: 'var(--navy)', fontSize: '15px' }}>
            <CheckCircle2 size={17} color="var(--green)" />
            <span>100% Native Swedish Audio Active ({studioCount} Studio MP3 Clips)</span>
          </div>
          <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--text-muted)' }}>
            Plays built-in Swedish MP3 recordings on every phone and browser — no OS language pack required.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {voices.length > 0 && (
            <select
              aria-label="Choose browser Swedish speaker"
              value={selectedUri}
              onChange={(e) => handleChange(e.target.value)}
              style={{
                minHeight: '40px',
                padding: '6px 12px',
                borderRadius: '10px',
                border: '1.5px solid var(--border)',
                background: '#ffffff',
                fontSize: '14px',
                fontWeight: 600,
                maxWidth: '260px',
              }}
            >
              {voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  🇸🇪 {v.name} ({v.lang})
                </option>
              ))}
            </select>
          )}

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => speakSwedish('Hej! Nu lyssnar du på tydlig rikssvenska.')}
          >
            <Volume2 size={15} />
            <span>Test Swedish Audio</span>
          </button>
        </div>
      </div>
    </div>
  );
}
