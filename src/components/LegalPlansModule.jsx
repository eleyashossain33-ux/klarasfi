import React from 'react';
import { ShieldCheck, Scale, Globe, CheckCircle2, HelpCircle, Lock, Crown, RotateCcw } from 'lucide-react';
import { LANGUAGES } from '../data/languages';
import { isNativeIos, restorePurchases, resetPreviewPro } from '../utils/purchases';

export default function LegalPlansModule({ isPro = false, onOpenPaywall, onProChanged }) {
  const handleRestore = async () => {
    const unlocked = await restorePurchases();
    onProChanged?.(unlocked);
  };

  const handleResetPreview = () => {
    resetPreviewPro();
    onProChanged?.(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* LättSFI Pro Subscription Card (Apple In-App Purchase) */}
      <div className="card" style={{ borderColor: isPro ? '#b7e2c9' : '#f1cf95', background: isPro ? '#f6fbf8' : '#fffdf8' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <Crown size={21} color={isPro ? 'var(--green)' : 'var(--amber)'} />
              <h2 style={{ margin: 0, fontSize: '20px', color: 'var(--navy)' }}>
                {isPro ? 'LättSFI Pro — Active ✓' : 'LättSFI Pro Subscription'}
              </h2>
            </div>
            <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)' }}>
              {isPro
                ? 'All 32 Guided Lessons, 80 words in 22 languages, 24 Irregular Verbs, Grammar Masterbook, 8 Sweden Society modules, 6 Writing Blueprints, and Kurs B/C/D Mock Exams are unlocked.'
                : 'Start free with Day 1 Basics and sample exams. Subscribe via Apple In-App Purchase (79 SEK/month or 399 SEK/year) to unlock 32 lessons, 80 words in 22 languages, 24 verbs, 8 Society modules, 6 Writing Blueprints & Kurs B/C/D Mock Exams.'}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {!isPro && (
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenPaywall?.()}>
                <Crown size={15} />
                <span>Upgrade to Pro</span>
              </button>
            )}
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleRestore}>
              <RotateCcw size={14} />
              <span>Restore Purchases</span>
            </button>
            {isPro && !isNativeIos() && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={handleResetPreview}>
                Reset Preview
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Original Content & Legal Compliance */}
      <div className="card" style={{ borderColor: '#b7e2c9', background: '#f8fcfa' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
          <ShieldCheck size={24} color="var(--green)" />
          <h2 style={{ margin: 0, fontSize: '20px', color: 'var(--navy)' }}>
            100% Original Content & Legal Compliance
          </h2>
        </div>
        <p style={{ margin: '0 0 14px', fontSize: '14.5px', color: 'var(--text)' }}>
          LättSFI is an independent Swedish learning app built specifically around public SFI syllabus themes so learners can study safely and effectively:
        </p>

        <div className="grid-3">
          <div style={{ padding: '14px', background: '#ffffff', borderRadius: '12px', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, marginBottom: '6px', color: 'var(--navy)' }}>
              <Scale size={17} /> Zero Copied Exam Material
            </div>
            <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-muted)' }}>
              National SFI tests are protected by Swedish secrecy rules (<em>sekretess</em>). Every reading text, audio clip, writing task, and speaking prompt here is 100% originally authored.
            </p>
          </div>

          <div style={{ padding: '14px', background: '#ffffff', borderRadius: '12px', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, marginBottom: '6px', color: 'var(--navy)' }}>
              <CheckCircle2 size={17} color="var(--green)" /> Independent Study Tool
            </div>
            <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-muted)' }}>
              LättSFI is not affiliated with, endorsed by, or connected to Skolverket, Migrationsverket, or any municipality.
            </p>
          </div>

          <div style={{ padding: '14px', background: '#ffffff', borderRadius: '12px', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, marginBottom: '6px', color: 'var(--navy)' }}>
              <Lock size={17} /> Privacy-First Storage
            </div>
            <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-muted)' }}>
              Your XP, drafts, and language choice are stored only on your own device. Voice recordings stay locally in memory and are never uploaded to external servers.
            </p>
          </div>
        </div>
      </div>

      {/* 18-Language Coverage */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <Globe size={19} color="var(--navy)" />
          <h3 style={{ margin: 0, fontSize: '18px', color: 'var(--navy)' }}>
            {LANGUAGES.length} Supported Learner Languages
          </h3>
        </div>
        <p style={{ margin: '0 0 12px', fontSize: '14px', color: 'var(--text-muted)' }}>
          Includes automatic right-to-left (RTL) layout for Arabic, Persian/Dari, Kurdish Sorani, and Urdu:
        </p>
        <div className="chip-row">
          {LANGUAGES.map((l) => (
            <span key={l.code} className="tag" style={{ padding: '6px 12px', fontSize: '13px' }}>
              {l.flag} {l.nativeName} ({l.englishName})
            </span>
          ))}
        </div>
      </div>

      {/* App Version, Privacy Policy, Terms & Support */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <HelpCircle size={19} color="var(--navy)" />
          <h3 style={{ margin: 0, fontSize: '18px', color: 'var(--navy)' }}>
            App Information, Terms & Support (v1.0.0)
          </h3>
        </div>
        <p style={{ margin: '0 0 14px', fontSize: '14px', color: 'var(--text-muted)' }}>
          Subscriptions are billed through your Apple ID via Apple In-App Purchase and renew automatically unless canceled at least 24 hours before renewal.
        </p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <a href="./privacy.html" target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ textDecoration: 'none' }}>
            Privacy Policy
          </a>
          <a href="./terms.html" target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ textDecoration: 'none' }}>
            Terms of Use (EULA)
          </a>
          <a href="./support.html" target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ textDecoration: 'none' }}>
            Help & Support
          </a>
        </div>
      </div>
    </div>
  );
}
