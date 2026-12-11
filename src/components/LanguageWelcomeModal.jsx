import React from 'react';
import { Globe, X, Check } from 'lucide-react';
import { LANGUAGES, t } from '../data/languages';

export default function LanguageWelcomeModal({ isOpen, onClose, langCode, onSelectLang }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Choose Your Language">
      <div className="modal-card" style={{ maxWidth: '700px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Globe size={22} color="var(--navy)" />
            <h2 style={{ margin: 0, fontSize: '20px' }}>{t(langCode, 'chooseLangTitle')}</h2>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onClose}
            aria-label="Close language selector"
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ margin: '0 0 16px', fontSize: '14.5px', color: 'var(--text-muted)' }}>
          {t(langCode, 'chooseLangSub')}
        </p>

        <div className="lang-grid">
          {LANGUAGES.map((l) => {
            const active = l.code === langCode;
            return (
              <button
                key={l.code}
                type="button"
                className={`lang-tile ${active ? 'active' : ''}`}
                onClick={() => {
                  onSelectLang(l.code);
                  onClose();
                }}
              >
                <span className="lang-tile-flag">{l.flag}</span>
                <span className="lang-tile-text">
                  <strong>{l.nativeName}</strong>
                  <small>{l.englishName}</small>
                </span>
                {active && <Check size={16} color="var(--navy)" style={{ marginInlineStart: 'auto' }} />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
