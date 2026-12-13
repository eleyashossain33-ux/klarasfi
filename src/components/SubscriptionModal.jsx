import React, { useState, useEffect } from 'react';
import { X, Crown, CheckCircle2, RotateCcw, ShieldCheck } from 'lucide-react';
import {
  DEFAULT_PLANS,
  isNativeIos,
  isStoreKitConfigured,
  loadOfferings,
  purchasePlan,
  restorePurchases,
} from '../utils/purchases';

export default function SubscriptionModal({ isOpen, onClose, isPro, onProChanged }) {
  const [plans, setPlans] = useState(DEFAULT_PLANS);
  const [packagesById, setPackagesById] = useState({});
  const [selectedId, setSelectedId] = useState(DEFAULT_PLANS[0].id);
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    loadOfferings().then(({ plans: loadedPlans, packagesById: map }) => {
      if (!active) return;
      setPlans(loadedPlans);
      setPackagesById(map);
      if (loadedPlans.length > 0) setSelectedId(loadedPlans[0].id);
    });
    return () => {
      active = false;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const nativeReady = isStoreKitConfigured();

  const handleSubscribe = async () => {
    setBusy(true);
    setStatusMsg('');
    try {
      const unlocked = await purchasePlan(selectedId, packagesById);
      onProChanged(unlocked);
      if (unlocked) {
        onClose();
      } else {
        setStatusMsg('Purchase did not activate Pro entitlement.');
      }
    } catch (err) {
      if (!err?.userCancelled) {
        setStatusMsg(err?.message || 'Unable to complete purchase right now.');
      }
    } finally {
      setBusy(false);
    }
  };

  const handleRestore = async () => {
    setBusy(true);
    setStatusMsg('');
    try {
      const unlocked = await restorePurchases();
      onProChanged(unlocked);
      setStatusMsg(
        unlocked
          ? 'Your LättSFI Pro subscription has been restored!'
          : 'No active Pro subscription found for this account.'
      );
      if (unlocked) setTimeout(onClose, 900);
    } catch (err) {
      setStatusMsg(err?.message || 'Restore failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="LättSFI Pro Subscription">
      <div className="modal-card" style={{ maxWidth: '580px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--amber-soft)', color: '#8f5306', display: 'grid', placeItems: 'center' }}>
              <Crown size={20} />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '20px', color: 'var(--navy)' }}>LättSFI Pro — SFI D Pass</h2>
              <div style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
                {nativeReady
                  ? 'Apple In-App Purchase'
                  : isNativeIos()
                    ? 'iOS StoreKit Preview (set VITE_REVENUECAT_IOS_KEY for live billing)'
                    : 'Web Preview Mode (Apple In-App Purchase runs on iOS build)'}
              </div>
            </div>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {/* Pro Benefits */}
        <div style={{ padding: '14px', borderRadius: '14px', background: 'var(--navy-soft)', marginBottom: '14px' }}>
          <div style={{ fontWeight: 800, color: 'var(--navy)', marginBottom: '8px', fontSize: '14.5px' }}>
            Everything included in LättSFI Pro:
          </div>
          <div style={{ display: 'grid', gap: '6px', fontSize: '13.5px' }}>
            {[
              'Start 50% Free (Kurs A–B, 3 Real Missions, 4 Society, 12 Verbs & Sample Exams)',
              'Pro unlocks Kurs C & D (Lessons 17–32) + all 80 words in 22 languages',
              'Missions 4–6 (Boss Call, Landlord & SFI D Debate) + Rules 5–8 & Verbs 13–24',
              'All 6 Svea Voice AI scenarios, Reading 5–8, Listening 4–6 & Society 5–8',
              'SFI D Writing Blueprints (Complaints, Opinion Essays) + V2 Auto-Grader',
              'Full 24-Question Kurs B, C & D Mock Exams + 5-Skill Report Card',
            ].map((feat) => (
              <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 size={15} color="var(--green)" style={{ flexShrink: 0 }} />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Selectable Subscription Plans */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '14px' }}>
          {plans.map((plan) => {
            const selected = plan.id === selectedId;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => setSelectedId(plan.id)}
                style={{
                  textAlign: 'start',
                  padding: '14px 16px',
                  borderRadius: '14px',
                  border: selected ? '2px solid var(--navy)' : '1.5px solid var(--border)',
                  background: selected ? '#f5f9fd' : '#ffffff',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <div>
                  <span className="tag tag-amber" style={{ marginBottom: '4px' }}>{plan.badge}</span>
                  <div style={{ fontWeight: 800, fontSize: '16px', color: 'var(--navy)' }}>{plan.title}</div>
                  <div style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>{plan.sub}</div>
                </div>
                <div style={{ textAlign: 'end', flexShrink: 0 }}>
                  <div style={{ fontWeight: 800, fontSize: '19px', color: 'var(--navy)' }}>{plan.priceString}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{plan.period}</div>
                </div>
              </button>
            );
          })}
        </div>

        {statusMsg && (
          <div style={{ padding: '10px 12px', borderRadius: '10px', background: 'var(--amber-soft)', color: '#7a4405', fontSize: '13.5px', fontWeight: 600, marginBottom: '12px' }}>
            {statusMsg}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {!isPro ? (
            <button type="button" className="btn btn-primary" disabled={busy} onClick={handleSubscribe}>
              <Crown size={17} />
              <span>{busy ? 'Processing...' : nativeReady ? 'Subscribe via Apple ID' : 'Start LättSFI Pro (Preview)'}</span>
            </button>
          ) : (
            <div style={{ padding: '12px', borderRadius: '12px', background: 'var(--green-soft)', color: '#0b4f31', fontWeight: 700, textAlign: 'center' }}>
              ✓ LättSFI Pro is Active
            </div>
          )}

          <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={handleRestore}>
            <RotateCcw size={14} />
            <span>Restore Purchases</span>
          </button>
        </div>

        {/* Mandatory Apple Guideline 3.1.2 Subscription Disclosure */}
        <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid var(--border)', fontSize: '11.5px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 700, marginBottom: '4px' }}>
            <ShieldCheck size={13} color="var(--green)" /> Auto-Renewable Subscription Terms
          </div>
          Payment will be charged to your Apple ID account at confirmation of purchase. Subscription automatically renews unless auto-renew is turned off at least 24 hours before the end of the current period. Manage or cancel anytime in iPhone Settings → Apple ID → Subscriptions.
          <div style={{ marginTop: '6px', display: 'flex', gap: '14px' }}>
            <a href="./terms.html" target="_blank" rel="noreferrer" style={{ color: 'var(--navy)', fontWeight: 700 }}>
              Terms of Use (EULA)
            </a>
            <a href="./privacy.html" target="_blank" rel="noreferrer" style={{ color: 'var(--navy)', fontWeight: 700 }}>
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
