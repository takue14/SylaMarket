import type { ReactNode } from 'react';
import Link from 'next/link';
import { LEGAL } from '@/lib/legal';

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: 26 }}>
      <h2 style={{ fontSize: 18, margin: '0 0 8px' }}>{title}</h2>
      {children}
    </section>
  );
}

export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  const link = { color: 'var(--accent)' };
  return (
    <main
      style={{
        maxWidth: 760,
        margin: '0 auto',
        padding: '28px 18px 120px',
        color: 'var(--text-primary)',
        lineHeight: 1.65,
        fontSize: 15,
      }}
    >
      <h1 style={{ fontSize: 28, margin: 0 }}>{title}</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Last updated: {LEGAL.updated}</p>
      {children}
      <nav style={{ marginTop: 40, paddingTop: 16, borderTop: '1px solid var(--border)', display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 13 }}>
        <Link style={link} href="/privacy">Privacy Policy</Link>
        <Link style={link} href="/terms">Terms of Service</Link>
        <Link style={link} href="/delete-account">Delete account</Link>
        <Link style={link} href="/contact">Contact</Link>
      </nav>
    </main>
  );
}