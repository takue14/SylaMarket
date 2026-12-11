import LegalPage, { Section } from '@/components/LegalPage';
import { LEGAL } from '@/lib/legal';

export const metadata = { title: 'Contact & Support – Dealo' };

export default function ContactPage() {
  return (
    <LegalPage title="Contact & Support">
      <Section title="Get in touch">
        <p>
          {LEGAL.companyName}<br />
          Email: <a style={{ color: 'var(--accent)' }} href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a><br />
          Phone: {LEGAL.phone}<br />
          Address: {LEGAL.address}
        </p>
      </Section>
      <Section title="Common requests">
        <ul style={{ paddingLeft: 20 }}>
          <li>Order problems: include your order number (shown in your dashboard).</li>
          <li>Delete your account: <a style={{ color: 'var(--accent)' }} href="/delete-account">use the deletion page</a>.</li>
          <li>Feedback: you can rate the app from the Credits page.</li>
        </ul>
      </Section>
    </LegalPage>
  );
}