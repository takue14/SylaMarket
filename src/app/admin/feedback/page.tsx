'use client';

import { useState, useEffect } from 'react';

interface Item { _id: string; label: string; rating: number; note: string; userRole: string | null; createdAt: string }

export default function AdminFeedbackPage() {
  const [items, setItems] = useState<Item[]>([]);
  useEffect(() => {
    fetch('/api/feedback').then((r) => (r.ok ? r.json() : [])).then(setItems);
  }, []);
  const color = (l: string) => (l === 'GOOD' ? '#10b981' : l === 'BAD' ? '#ef4444' : '#f59e0b');

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: '24px 16px 100px' }}>
      <h1 style={{ color: 'var(--text-primary)' }}>User feedback</h1>
      {items.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No feedback yet.</p>}
      {items.map((i) => (
        <div key={i._id} style={{ background: 'var(--bg-card)', borderRadius: 14, padding: 14, marginTop: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
            <strong style={{ color: color(i.label) }}>{i.label} ({i.rating})</strong>
            <span style={{ color: 'var(--text-muted)' }}>{i.userRole ?? 'guest'} · {new Date(i.createdAt).toLocaleString()}</span>
          </div>
          <p style={{ color: 'var(--text-primary)', fontSize: 14, margin: '8px 0 0' }}>{i.note}</p>
        </div>
      ))}
    </div>
  );
}