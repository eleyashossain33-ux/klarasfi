import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Compass,
  FileText,
  Headphones,
  PenLine,
  Mic,
  Award,
  ShieldCheck,
  Flame,
  Globe,
  Clock,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Crown,
  Zap,
  Trophy,
} from 'lucide-react';
import { getLangMeta, t } from './data/languages';
import { VOCAB_CARDS } from './data/curriculum';
import { getProStatus } from './utils/purchases';
import PlacementModal from './components/PlacementModal';
import LanguageWelcomeModal from './components/LanguageWelcomeModal';
import SubscriptionModal from './components/SubscriptionModal';
import DailyChallengeModal from './components/DailyChallengeModal';
import ZeroToDPath from './components/ZeroToDPath';
import ReadingModule from './components/ReadingModule';
import ListeningModule from './components/ListeningModule';
import WritingModule from './components/WritingModule';
import SpeakingModule from './components/SpeakingModule';
import MockExamModule from './components/MockExamModule';
import LegalPlansModule from './components/LegalPlansModule';
import AudioButton from './components/AudioButton';

const STORAGE_KEY = 'klarasfi_progress_v1';
const DAILY_GOAL_XP = 30;

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

function getYesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export default function App() {
  const [savedState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const todayStr = getTodayStr();
  const [langCode, setLangCode] = useState(savedState.langCode || 'en');
  const [langChosen, setLangChosen] = useState(Boolean(savedState.langChosen));
  const [langModalOpen, setLangModalOpen] = useState(!savedState.langChosen);
  const [activeTab, setActiveTab] = useState('home');
  const [activeStage, setActiveStage] = useState(savedState.activeStage || 1);
  const [showNative, setShowNative] = useState(true);
  const [xp, setXp] = useState(savedState.xp || 0);
  const [dailyXp, setDailyXp] = useState(
    savedState.lastStudyDate === todayStr ? savedState.dailyXp || 0 : 0
  );
  const [streak, setStreak] = useState(savedState.streak || 0);
  const [lastStudyDate, setLastStudyDate] = useState(savedState.lastStudyDate || '');
  const [proTrialUntil, setProTrialUntil] = useState(savedState.proTrialUntil || 0);
  const [completedIds, setCompletedIds] = useState(savedState.completedIds || []);
  const [placementOpen, setPlacementOpen] = useState(false);
  const [dailyChallengeOpen, setDailyChallengeOpen] = useState(false);
  const [isPro, setIsPro] = useState(false);
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [xpToast, setXpToast] = useState('');
  const [mountNow, setMountNow] = useState(() => Date.now());

  const langMeta = getLangMeta(langCode);
  const proTrialActive = proTrialUntil > mountNow;
  const hasProAccess = isPro || proTrialActive;

  useEffect(() => {
    getProStatus().then((pro) => setIsPro(pro));
  }, []);

  useEffect(() => {
    document.documentElement.dir = langMeta.dir;
    document.documentElement.lang = langCode;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          langCode,
          langChosen,
          activeStage,
          xp,
          dailyXp,
          streak,
          lastStudyDate,
          proTrialUntil,
          completedIds,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [langCode, langChosen, langMeta.dir, activeStage, xp, dailyXp, streak, lastStudyDate, proTrialUntil, completedIds]);

  const onAwardXp = (amount) => {
    const nextXp = xp + amount;
    const today = getTodayStr();
    const yesterday = getYesterdayStr();
    const nextDailyXp = (lastStudyDate === today ? dailyXp : 0) + amount;

    setXp(nextXp);
    setDailyXp(nextDailyXp);

    if (lastStudyDate !== today) {
      setStreak((s) => (lastStudyDate === yesterday ? s + 1 : 1));
      setLastStudyDate(today);
    }

    let toastMsg = `+${amount} XP!`;
    if (nextDailyXp >= DAILY_GOAL_XP && dailyXp < DAILY_GOAL_XP) {
      toastMsg = `+${amount} XP • Daily Goal Complete! 🔥`;
    }
    if (!isPro && !proTrialActive && nextXp >= 150) {
      const now = Date.now();
      setMountNow(now);
      setProTrialUntil(now + 24 * 60 * 60 * 1000);
      toastMsg = '🎉 150 XP Milestone! 24h Free Pro Unlocked!';
    }
    setXpToast(toastMsg);
    setTimeout(() => setXpToast(''), 3200);
  };

  const leagueName =
    xp >= 300 ? 'SFI D Gold' : xp >= 150 ? 'Silver League' : xp >= 50 ? 'Bronze League' : 'Starter';

  const markCompleted = (id) => {
    setCompletedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const totalLearnableItems = VOCAB_CARDS.length + 5 + 9 + 6 + 2 + 4;
  const readinessPct = Math.min(100, Math.round((completedIds.length / totalLearnableItems) * 100));

  const navItems = [
    { id: 'home', label: t(langCode, 'navHome'), icon: Compass },
    { id: 'path', label: t(langCode, 'navPath'), icon: BookOpen },
    { id: 'read', label: t(langCode, 'navRead'), icon: FileText },
    { id: 'listen', label: t(langCode, 'navListen'), icon: Headphones },
    { id: 'write', label: t(langCode, 'navWrite'), icon: PenLine },
    { id: 'speak', label: t(langCode, 'navSpeak'), icon: Mic },
    { id: 'mock', label: t(langCode, 'navMock'), icon: Award },
    { id: 'plans', label: t(langCode, 'navPlans'), icon: ShieldCheck },
  ];

  const handleSelectLanguage = (code) => {
    setLangCode(code);
    setLangChosen(true);
  };

  return (
    <div className="app-shell" dir={langMeta.dir} lang={langCode}>
      {/* Sticky Top Header */}
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand" onClick={() => setActiveTab('home')}>
            <div className="brand-mark">K</div>
            <div>
              <div className="brand-name">KlaraSFI</div>
              <div className="brand-sub">{t(langCode, 'brandSub')}</div>
            </div>
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className="lang-btn"
              onClick={() => setLangModalOpen(true)}
              aria-label="Choose your language"
            >
              <Globe size={16} color="var(--navy)" />
              <span>{langMeta.flag} {langMeta.nativeName}</span>
              <ChevronDown size={14} />
            </button>

            <div className="xp-pill" title="Daily streak & XP">
              <Flame size={15} />
              <span>{streak > 0 ? `${streak}d • ` : ''}{xp} XP</span>
            </div>

            <button
              type="button"
              className={`btn btn-sm ${hasProAccess ? 'btn-secondary' : 'btn-gold'}`}
              onClick={() => setPaywallOpen(true)}
            >
              <Crown size={14} />
              <span>{isPro ? 'Pro ✓' : proTrialActive ? 'Trial ✓' : 'Pro'}</span>
            </button>

            <button
              type="button"
              className="btn btn-primary btn-sm desktop-only"
              onClick={() => setPlacementOpen(true)}
            >
              {t(langCode, 'startCheck')}
            </button>
          </div>
        </div>

        {/* Desktop Navigation Strip */}
        <nav className="nav-strip" aria-label="Main Navigation">
          <div className="nav-strip-inner">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-tab ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  <Icon size={15} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="main-container">
        {/* Mobile Pair Switchers for Read/Listen, Write/Speak, Mock/Legal */}
        {(activeTab === 'read' || activeTab === 'listen') && (
          <div className="mobile-pair-bar">
            <button
              type="button"
              className={`btn ${activeTab === 'read' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('read')}
            >
              <FileText size={16} />
              <span>{t(langCode, 'navRead')}</span>
            </button>
            <button
              type="button"
              className={`btn ${activeTab === 'listen' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('listen')}
            >
              <Headphones size={16} />
              <span>{t(langCode, 'navListen')}</span>
            </button>
          </div>
        )}

        {(activeTab === 'write' || activeTab === 'speak') && (
          <div className="mobile-pair-bar">
            <button
              type="button"
              className={`btn ${activeTab === 'write' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('write')}
            >
              <PenLine size={16} />
              <span>{t(langCode, 'navWrite')}</span>
            </button>
            <button
              type="button"
              className={`btn ${activeTab === 'speak' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('speak')}
            >
              <Mic size={16} />
              <span>{t(langCode, 'navSpeak')}</span>
            </button>
          </div>
        )}

        {(activeTab === 'mock' || activeTab === 'plans') && (
          <div className="mobile-pair-bar">
            <button
              type="button"
              className={`btn ${activeTab === 'mock' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('mock')}
            >
              <Award size={16} />
              <span>{t(langCode, 'navMock')}</span>
            </button>
            <button
              type="button"
              className={`btn ${activeTab === 'plans' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('plans')}
            >
              <ShieldCheck size={16} />
              <span>{t(langCode, 'navPlans')}</span>
            </button>
          </div>
        )}

        {activeTab === 'home' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {/* Hero */}
            <section className="hero-card">
              <div>
                <div className="hero-badge">
                  <ShieldCheck size={14} />
                  <span>{t(langCode, 'legalBadge')}</span>
                </div>
                <h1>{t(langCode, 'heroTitle')}</h1>
                <p>{t(langCode, 'heroDesc')}</p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-gold"
                    onClick={() => setActiveTab('path')}
                  >
                    <span>{t(langCode, 'startTrack')}</span>
                    <ArrowRight size={16} />
                  </button>
                  <button
                    type="button"
                    className="btn"
                    style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', borderColor: 'rgba(255,255,255,0.28)' }}
                    onClick={() => setPlacementOpen(true)}
                  >
                    {t(langCode, 'startCheck')}
                  </button>
                </div>
              </div>

              <div className="hero-side">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontWeight: 700, fontSize: '14px' }}>{t(langCode, 'readiness')}</span>
                  <span style={{ fontWeight: 800, color: '#ffe399' }}>{readinessPct}%</span>
                </div>
                <div className="progress-track" style={{ marginBottom: '12px' }}>
                  <div className="progress-fill" style={{ width: `${Math.max(6, readinessPct)}%` }} />
                </div>
                <div style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.9)', marginBottom: '10px' }}>
                  {langMeta.flag} {langMeta.nativeName} • Stage {activeStage}
                </div>
                <div dir="ltr" style={{ background: 'rgba(255,255,255,0.12)', padding: '10px 12px', borderRadius: '10px', fontSize: '13.5px', marginBottom: '10px' }}>
                  <strong>“Hej! Jag heter Nadia och jag lär mig svenska.”</strong>
                </div>
                <AudioButton text="Hej! Jag heter Nadia och jag lär mig svenska." langCode={langCode} compact />
              </div>
            </section>

            {/* Daily Habit & 60s Challenge Strip */}
            <section className="card" style={{ borderColor: '#f1cf95', background: 'linear-gradient(135deg, #fffdf7 0%, #fdf6e6 100%)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <div style={{ flex: '1 1 280px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
                    <span className="tag tag-amber">
                      <Flame size={13} /> {streak} Day Streak
                    </span>
                    <span className="tag">
                      <Trophy size={13} /> {leagueName}
                    </span>
                    {!isPro && !proTrialActive && (
                      <span className="tag tag-green">
                        {Math.max(0, 150 - xp)} XP to 24h Free Pro
                      </span>
                    )}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '16px', color: 'var(--navy)', marginBottom: '6px' }}>
                    Today’s Goal: {Math.min(DAILY_GOAL_XP, dailyXp)} / {DAILY_GOAL_XP} XP
                  </div>
                  <div className="progress-track progress-track-light">
                    <div
                      className="progress-fill progress-fill-green"
                      style={{ width: `${Math.min(100, Math.round((dailyXp / DAILY_GOAL_XP) * 100))}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setDailyChallengeOpen(true)}
                >
                  <Zap size={16} />
                  <span>Play 60s Daily Challenge (+30 XP)</span>
                </button>
              </div>
            </section>

            {/* Reassurance Banner for Placed-in-D Learners */}
            <div className="banner-info">
              <span>{t(langCode, 'placedInDBanner')}</span>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setActiveStage(1);
                  setActiveTab('path');
                }}
              >
                {t(langCode, 'startTrack')}
              </button>
            </div>

            {/* Today's 15-Minute Plan */}
            <section className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Clock size={20} color="var(--navy)" />
                  <h2 style={{ margin: 0, fontSize: '19px' }}>{t(langCode, 'dailyPlanTitle')}</h2>
                </div>
                <span className="tag tag-green">15 min / day</span>
              </div>

              <div className="grid-3">
                <div
                  className="card"
                  onClick={() => setActiveTab('path')}
                  style={{ cursor: 'pointer', background: '#fcfbf8', padding: '16px' }}
                >
                  <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--navy)', marginBottom: '4px' }}>1 • 5 MIN</div>
                  <h3 style={{ margin: '0 0 4px', fontSize: '15.5px' }}>{t(langCode, 'stepWords')}</h3>
                  <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
                    {langMeta.flag} {langMeta.nativeName}
                  </p>
                </div>

                <div
                  className="card"
                  onClick={() => setActiveTab('path')}
                  style={{ cursor: 'pointer', background: '#fcfbf8', padding: '16px' }}
                >
                  <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--amber)', marginBottom: '4px' }}>2 • 4 MIN</div>
                  <h3 style={{ margin: '0 0 4px', fontSize: '15.5px' }}>{t(langCode, 'stepGrammar')}</h3>
                  <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
                    {t(langCode, 'v2Title')}
                  </p>
                </div>

                <div
                  className="card"
                  onClick={() => setActiveTab('read')}
                  style={{ cursor: 'pointer', background: '#fcfbf8', padding: '16px' }}
                >
                  <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--green)', marginBottom: '4px' }}>3 • 6 MIN</div>
                  <h3 style={{ margin: '0 0 4px', fontSize: '15.5px' }}>{t(langCode, 'stepPractice')}</h3>
                  <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
                    {t(langCode, 'navRead')} / {t(langCode, 'navListen')}
                  </p>
                </div>
              </div>
            </section>

            {/* All 4 Exam Parts */}
            <section>
              <h2 style={{ margin: '0 0 12px', fontSize: '19px', color: 'var(--navy)' }}>
                {t(langCode, 'examSkillsTitle')}
              </h2>
              <div className="grid-4">
                <SkillTile
                  icon={FileText}
                  title={t(langCode, 'navRead')}
                  desc={t(langCode, 'readDesc')}
                  tag="SFI B–D"
                  onClick={() => setActiveTab('read')}
                />
                <SkillTile
                  icon={Headphones}
                  title={t(langCode, 'navListen')}
                  desc={t(langCode, 'listenDesc')}
                  tag="0.95x / 0.75x"
                  onClick={() => setActiveTab('listen')}
                />
                <SkillTile
                  icon={PenLine}
                  title={t(langCode, 'navWrite')}
                  desc={t(langCode, 'writeDesc')}
                  tag="C/A Model"
                  onClick={() => setActiveTab('write')}
                />
                <SkillTile
                  icon={Mic}
                  title={t(langCode, 'navSpeak')}
                  desc={t(langCode, 'speakDesc')}
                  tag="Mic Check"
                  onClick={() => setActiveTab('speak')}
                />
              </div>
            </section>
          </div>
        )}

        {activeTab === 'path' && (
          <ZeroToDPath
            langCode={langCode}
            activeStage={activeStage}
            setActiveStage={setActiveStage}
            showNative={showNative}
            setShowNative={setShowNative}
            onAwardXp={onAwardXp}
            completedIds={completedIds}
            markCompleted={markCompleted}
            isPro={hasProAccess}
            onOpenPaywall={() => setPaywallOpen(true)}
          />
        )}

        {activeTab === 'read' && (
          <ReadingModule
            langCode={langCode}
            onAwardXp={onAwardXp}
            completedIds={completedIds}
            markCompleted={markCompleted}
            isPro={hasProAccess}
            onOpenPaywall={() => setPaywallOpen(true)}
          />
        )}

        {activeTab === 'listen' && (
          <ListeningModule
            langCode={langCode}
            onAwardXp={onAwardXp}
            completedIds={completedIds}
            markCompleted={markCompleted}
            isPro={hasProAccess}
            onOpenPaywall={() => setPaywallOpen(true)}
          />
        )}

        {activeTab === 'write' && (
          <WritingModule
            langCode={langCode}
            onAwardXp={onAwardXp}
            completedIds={completedIds}
            markCompleted={markCompleted}
            isPro={hasProAccess}
            onOpenPaywall={() => setPaywallOpen(true)}
          />
        )}

        {activeTab === 'speak' && (
          <SpeakingModule
            langCode={langCode}
            onAwardXp={onAwardXp}
            completedIds={completedIds}
            markCompleted={markCompleted}
            isPro={hasProAccess}
            onOpenPaywall={() => setPaywallOpen(true)}
          />
        )}

        {activeTab === 'mock' && (
          <MockExamModule
            langCode={langCode}
            onAwardXp={onAwardXp}
            onNavigate={setActiveTab}
            isPro={hasProAccess}
            onOpenPaywall={() => setPaywallOpen(true)}
          />
        )}

        {activeTab === 'plans' && (
          <LegalPlansModule
            isPro={hasProAccess}
            onOpenPaywall={() => setPaywallOpen(true)}
            onProChanged={setIsPro}
          />
        )}
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', maxWidth: '760px' }}>
            <CheckCircle2 size={16} color="var(--green)" style={{ flexShrink: 0 }} />
            <span>{t(langCode, 'legalShort')}</span>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setActiveTab('plans')}
          >
            {t(langCode, 'navPlans')}
          </button>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Navigation Bar (5 Thumb-Friendly Tabs) */}
      <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
        <button
          type="button"
          className={`mobile-nav-btn ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => setActiveTab('home')}
        >
          <Compass size={19} />
          <span>{t(langCode, 'navHome')}</span>
        </button>

        <button
          type="button"
          className={`mobile-nav-btn ${activeTab === 'path' ? 'active' : ''}`}
          onClick={() => setActiveTab('path')}
        >
          <BookOpen size={19} />
          <span>{t(langCode, 'navLearn')}</span>
        </button>

        <button
          type="button"
          className={`mobile-nav-btn ${activeTab === 'read' || activeTab === 'listen' ? 'active' : ''}`}
          onClick={() => setActiveTab(activeTab === 'listen' ? 'listen' : 'read')}
        >
          <Headphones size={19} />
          <span>{t(langCode, 'navRead')}</span>
        </button>

        <button
          type="button"
          className={`mobile-nav-btn ${activeTab === 'write' || activeTab === 'speak' ? 'active' : ''}`}
          onClick={() => setActiveTab(activeTab === 'speak' ? 'speak' : 'write')}
        >
          <PenLine size={19} />
          <span>{t(langCode, 'navWrite')}</span>
        </button>

        <button
          type="button"
          className={`mobile-nav-btn ${activeTab === 'mock' || activeTab === 'plans' ? 'active' : ''}`}
          onClick={() => setActiveTab(activeTab === 'plans' ? 'plans' : 'mock')}
        >
          <Award size={19} />
          <span>{t(langCode, 'navExam')}</span>
        </button>
      </nav>

      <LanguageWelcomeModal
        isOpen={langModalOpen}
        onClose={() => {
          setLangChosen(true);
          setLangModalOpen(false);
        }}
        langCode={langCode}
        onSelectLang={handleSelectLanguage}
      />

      <PlacementModal
        isOpen={placementOpen}
        onClose={() => setPlacementOpen(false)}
        langCode={langCode}
        onRecommendTrack={(stage) => {
          if (stage > 2 && !hasProAccess) {
            setPaywallOpen(true);
            return;
          }
          setActiveStage(stage);
          setActiveTab('path');
        }}
      />

      <DailyChallengeModal
        isOpen={dailyChallengeOpen}
        onClose={() => setDailyChallengeOpen(false)}
        langCode={langCode}
        onCompleteChallenge={(pts) => onAwardXp(pts)}
      />

      <SubscriptionModal
        isOpen={paywallOpen}
        onClose={() => setPaywallOpen(false)}
        isPro={isPro}
        onProChanged={setIsPro}
      />

      {xpToast && (
        <div
          role="status"
          style={{
            position: 'fixed',
            top: '72px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 70,
            background: '#0b3b60',
            color: '#ffe399',
            padding: '10px 18px',
            borderRadius: '999px',
            fontWeight: 800,
            fontSize: '14px',
            boxShadow: '0 10px 25px rgba(11, 59, 96, 0.28)',
            whiteSpace: 'nowrap',
          }}
        >
          {xpToast}
        </div>
      )}
    </div>
  );
}

function SkillTile({ icon: Icon, title, desc, tag, onClick }) {
  return (
    <div
      className="card"
      onClick={onClick}
      style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '10px', padding: '16px' }}
    >
      <div>
        <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'var(--navy-soft)', color: 'var(--navy)', display: 'grid', placeItems: 'center', marginBottom: '10px' }}>
          <Icon size={20} />
        </div>
        <h3 style={{ margin: '0 0 4px', fontSize: '16px', color: 'var(--navy)' }}>{title}</h3>
        <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>{desc}</p>
      </div>
      <div>
        <span className="tag">{tag}</span>
      </div>
    </div>
  );
}
