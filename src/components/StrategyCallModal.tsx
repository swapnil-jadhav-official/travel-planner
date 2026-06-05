'use client';

import { useState } from 'react';

interface Props {
  open: boolean;
  onClose: () => void;
  defaultService?: string;
}

const services = [
  'Performance Marketing',
  'E-Commerce Platform & Ads',
  'All-in-One Digital Marketing',
  'Website, Sales & Marketing Automation',
  'Not Sure Yet',
];

const budgets = [
  'Under $2K/month',
  '$2K–$5K/month',
  '$5K–$20K/month',
  '$20K–$50K/month',
  '$50K+/month',
  'Prefer not to say',
];

const referrals = ['Google Search', 'LinkedIn', 'Referral', 'Social Media', 'Other'];

export default function StrategyCallModal({ open, onClose, defaultService }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    company: '',
    website: '',
    service: defaultService || '',
    budget: '',
    challenge: '',
    referral: '',
  });

  if (!open) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleClose() {
    setSubmitted(false);
    setForm({ firstName: '', lastName: '', company: '', website: '', service: defaultService || '', budget: '', challenge: '', referral: '' });
    onClose();
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px 12px',
    borderRadius: 6,
    border: '1px solid var(--border)',
    backgroundColor: 'var(--bg-secondary)',
    color: 'var(--text-primary)',
    fontSize: 13,
    outline: 'none',
    transition: 'border-color 0.15s',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: 12,
    fontWeight: 500,
    color: 'var(--text-secondary)',
    marginBottom: 6,
    letterSpacing: '0.02em',
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        backgroundColor: 'rgba(0,0,0,0.7)',
        backdropFilter: 'blur(4px)',
      }}
      onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 560,
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: 12,
          border: '1px solid var(--border)',
          backgroundColor: 'var(--bg-card)',
          padding: 32,
          position: 'relative',
        }}
      >
        <button
          onClick={handleClose}
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-muted)',
            padding: 4,
          }}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <line x1="2" y1="2" x2="14" y2="14" />
            <line x1="14" y1="2" x2="2" y2="14" />
          </svg>
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '24px 0' }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                backgroundColor: 'var(--accent-dim)',
                border: '1px solid rgba(74,222,128,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
              }}
            >
              <svg width="20" height="20" fill="none" stroke="#4ade80" strokeWidth={2}>
                <polyline points="4,10 8,14 16,6" />
              </svg>
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12, color: 'var(--text-primary)' }}>
              You&apos;re booked.
            </h3>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 24 }}>
              We&apos;ll review your details before the call so we come prepared — no generic decks, no wasted time. See you then.
            </p>
            <button
              onClick={handleClose}
              style={{
                padding: '9px 24px',
                borderRadius: 6,
                fontSize: 13,
                fontWeight: 500,
                color: '#080808',
                backgroundColor: '#4ade80',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 6, color: 'var(--text-primary)' }}>
                Schedule a Strategy Call
              </h2>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                30 minutes. No pitch deck. Just a direct conversation about your business.
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={labelStyle}>First Name *</label>
                  <input
                    required
                    style={inputStyle}
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    placeholder="Jane"
                  />
                </div>
                <div>
                  <label style={labelStyle}>Last Name *</label>
                  <input
                    required
                    style={inputStyle}
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    placeholder="Smith"
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Company Name *</label>
                <input
                  required
                  style={inputStyle}
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Acme Inc."
                />
              </div>

              <div>
                <label style={labelStyle}>Company Website</label>
                <input
                  style={inputStyle}
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  placeholder="https://yourcompany.com"
                />
              </div>

              <div>
                <label style={labelStyle}>Which service are you interested in?</label>
                <select
                  style={{ ...inputStyle }}
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  <option value="">Select a service…</option>
                  {services.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={labelStyle}>Monthly marketing budget</label>
                <select
                  style={{ ...inputStyle }}
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                >
                  <option value="">Select a range…</option>
                  {budgets.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={labelStyle}>What&apos;s your biggest marketing challenge right now?</label>
                <textarea
                  style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }}
                  value={form.challenge}
                  onChange={(e) => setForm({ ...form, challenge: e.target.value })}
                  placeholder="Tell us what's not working or what you're trying to achieve…"
                />
              </div>

              <div>
                <label style={labelStyle}>How did you hear about us?</label>
                <select
                  style={{ ...inputStyle }}
                  value={form.referral}
                  onChange={(e) => setForm({ ...form, referral: e.target.value })}
                >
                  <option value="">Select…</option>
                  {referrals.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                style={{
                  marginTop: 4,
                  padding: '11px 24px',
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 500,
                  color: '#080808',
                  backgroundColor: '#4ade80',
                  border: 'none',
                  cursor: 'pointer',
                  width: '100%',
                }}
              >
                Schedule My Strategy Call →
              </button>

              <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center' }}>
                No commitment required. We&apos;ll come prepared.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
