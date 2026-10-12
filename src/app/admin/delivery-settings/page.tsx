'use client';

import { useState, useEffect } from 'react';
import { useNotification } from '@/context/NotificationContext';

type Form = Record<string, string>;
const EMPTY: Form = {
  hubFee: '0.5', instantBaseFee: '2', instantPerItemFee: '0.5', commissionPct: '8',
  baseFee: '1', ratePerKm: '0.5', valuePctDisplay: '3', valueCap: '3',
  rankingMode: 'blended', feeWeight: '0.6', rates: '',
};

export default function DeliverySettingsPage() {
  const { notify } = useNotification();
  const [f, setF] = useState<Form>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/admin/delivery-settings')
      .then((r) => r.json())
      .then((s) =>
        setF({
          hubFee: String(s.customerDeliveryFee),
          instantBaseFee: String(s.instantBaseFee),
          instantPerItemFee: String(s.instantPerItemFee),
          commissionPct: String(Math.round(s.commissionRate * 10000) / 100),
          baseFee: String(s.baseFee),
          ratePerKm: String(s.ratePerKm),
          valuePctDisplay: String(Math.round(s.valuePct * 10000) / 100),
          valueCap: String(s.valueCap),
          rankingMode: s.rankingMode,
          feeWeight: String(s.feeWeight),
          rates: Object.entries(s.currencyRates || {}).map(([k, v]) => `${k}=${v}`).join('\n'),
        })
      )
      .finally(() => setLoading(false));
  }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const currencyRates: Record<string, number> = {};
    f.rates.split(/\n|,/).map((l) => l.trim()).filter(Boolean).forEach((line) => {
      const [code, val] = line.split('=').map((x) => x.trim());
      const n = parseFloat(val);
      if (code && !isNaN(n)) currencyRates[code.toUpperCase()] = n;
    });
    const res = await fetch('/api/admin/delivery-settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerDeliveryFee: parseFloat(f.hubFee),
        instantBaseFee: parseFloat(f.instantBaseFee),
        instantPerItemFee: parseFloat(f.instantPerItemFee),
        commissionRate: parseFloat(f.commissionPct) / 100,
        baseFee: parseFloat(f.baseFee),
        ratePerKm: parseFloat(f.ratePerKm),
        valuePct: parseFloat(f.valuePctDisplay) / 100,
        valueCap: parseFloat(f.valueCap),
        rankingMode: f.rankingMode,
        feeWeight: parseFloat(f.feeWeight),
        currencyRates,
      }),
    });
    const data = await res.json().catch(() => ({}));
    notify(data.message || (res.ok ? 'Saved.' : 'Failed to save.'), res.ok ? 'success' : 'error');
    setSaving(false);
  };

  if (loading) return <p style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>Loading…</p>;

  const field = (label: string, key: string, hint?: string) => (
    <label style={lbl}>
      {label}
      <input style={inp} type="number" step="any" value={f[key]} onChange={(e) => setF({ ...f, [key]: e.target.value })} />
      {hint && <span style={{ fontWeight: 400, color: 'var(--text-muted)', fontSize: 12 }}>{hint}</span>}
    </label>
  );

  return (
    <div style={{ maxWidth: 480, margin: '0 auto', padding: '24px 16px 100px' }}>
      <h1 style={{ color: 'var(--text-primary)' }}>Delivery pricing</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>
        Changes apply to NEW orders only. A driver&apos;s pay is locked when they claim an order. All money values are in USD.
      </p>
      <form onSubmit={save} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <h3 style={h}>Hub delivery</h3>
        {field('Customer delivery fee ($)', 'hubFee', 'Flat fee per hub order. The driver also gets the product delivery contributions.')}
        <h3 style={h}>Instant delivery</h3>
        {field('Base fee ($)', 'instantBaseFee')}
        {field('Extra per unit ($)', 'instantPerItemFee', 'Fee = base + this × units in the order. All of it goes to the driver.')}
        <h3 style={h}>Platform commission</h3>
        {field('Commission on listed price (%)', 'commissionPct')}
        <h3 style={h}>Currency rates</h3>
        <label style={lbl}>
          Units of each currency per 1 USD (one per line)
          <textarea style={{ ...inp, minHeight: 90 }} placeholder={'ZAR=18.5\nEUR=0.92'} value={f.rates} onChange={(e) => setF({ ...f, rates: e.target.value })} />
        </label>
        <h3 style={h}>Older orders (distance formula)</h3>
        {field('Base fee ($)', 'baseFee')}
        {field('Rate per km ($)', 'ratePerKm')}
        {field('Order value share (%)', 'valuePctDisplay')}
        {field('Order value share cap ($)', 'valueCap')}
        <label style={lbl}>
          Pool ranking rule
          <select style={inp} value={f.rankingMode} onChange={(e) => setF({ ...f, rankingMode: e.target.value })}>
            <option value="fee">Highest fee first</option>
            <option value="efficiency">Best fee per km</option>
            <option value="blended">Blended</option>
          </select>
        </label>
        {f.rankingMode === 'blended' && field('Fee weight (0–1)', 'feeWeight')}
        <button type="submit" disabled={saving} style={btn}>{saving ? 'Saving…' : 'Save settings'}</button>
      </form>
    </div>
  );
}

const lbl: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' };
const inp: React.CSSProperties = { padding: '11px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg-input, var(--bg-card))', color: 'var(--text-primary)', fontSize: 14, boxSizing: 'border-box' };
const btn: React.CSSProperties = { padding: 14, borderRadius: 12, border: 'none', background: '#7c3aed', color: 'white', fontWeight: 700, cursor: 'pointer' };
const h: React.CSSProperties = { margin: '10px 0 0', color: 'var(--text-primary)', fontSize: 15 };