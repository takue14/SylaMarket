'use client';

import { useState } from 'react';

export default function DeleteAccountForm() {
  const [contact, setContact] = useState('');
  const [role, setRole] = useState('buyer');
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg('');
    try {
      const res = await fetch('/api/account-deletion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contact, role, reason }),
      });
      const data = await res.json().catch(() => ({}));
      setMsg(data.message || (res.ok ? 'Request received.' : 'Something went wrong.'));
      if (res.ok) setDone(true);
    } catch {
      setMsg('Network error. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const field: React.CSSProperties = {
    padding: '11px 14px',
    borderRadius: 10,
    border: '1px solid var(--border)',
    background: 'var(--bg-input, var(--bg-card))',
    color: 'var(--text-primary)',
    fontSize: 14,
    width: '100%',
    boxSizing: 'border-box',
  };

  if (done) return <p style={{ fontWeight: 700 }}>{msg}</p>;

  return (
    <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 420 }}>
      <input style={field} required placeholder="Email or phone number on your account" value={contact} onChange={(e) => setContact(e.target.value)} />
      <select style={field} value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="buyer">Buyer account</option>
        <option value="seller">Seller account</option>
        <option value="delivery">Delivery account</option>
      </select>
      <textarea style={{ ...field, minHeight: 80 }} placeholder="Reason (optional)" value={reason} onChange={(e) => setReason(e.target.value)} />
      <button
        type="submit"
        disabled={busy}
        style={{ padding: 14, borderRadius: 12, border: 'none', background: '#ef4444', color: 'white', fontWeight: 700, cursor: 'pointer' }}
      >
        {busy ? 'Sending…' : 'Request account deletion'}
      </button>
      {msg && <p style={{ fontSize: 13, margin: 0 }}>{msg}</p>}
    </form>
  );
}